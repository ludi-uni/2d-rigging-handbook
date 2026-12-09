(function () {
  "use strict";

  const canvas = document.querySelector("#rig-canvas");
  const context = canvas.getContext("2d");
  const headCanvas = document.createElement("canvas");
  const headContext = headCanvas.getContext("2d");
  const turnCanvas = document.createElement("canvas");
  const turnContext = turnCanvas.getContext("2d");
  const atlasCanvas = document.createElement("canvas");
  const atlasContext = atlasCanvas.getContext("2d");
  const yawControl = document.querySelector("#yaw");
  const blinkControl = document.querySelector("#blink");
  const yawOutput = document.querySelector("#yaw-value");
  const blinkOutput = document.querySelector("#blink-value");
  const playbackButton = document.querySelector("#playback");
  const status = document.querySelector("#status");
  const model = window.girlModel;

  const motionDuration = 5;
  let images = null;
  let turnRows = [];
  let turnColumns = [];
  let animationFrame = null;
  let playbackStartedAt = 0;

  function smoothstep(value) {
    const clamped = Math.max(0, Math.min(1, value));
    return clamped * clamped * (3 - 2 * clamped);
  }

  function easeTurn(value) {
    const t = Math.max(0, Math.min(1, value));
    return t * t * t * (t * (6 * t - 15) + 10);
  }

  function sampleMotion(seconds) {
    const time = Math.max(0, Math.min(motionDuration, seconds));
    let yaw = 0;
    if (time >= 0.6 && time < 2.15) {
      yaw = easeTurn((time - 0.6) / 1.55);
    } else if (time >= 2.15 && time < 3.05) {
      yaw = 1;
    } else if (time >= 3.05 && time < 4.7) {
      yaw = 1 - easeTurn((time - 3.05) / 1.65);
    }

    let blink = 0;
    if (time >= 2.45 && time < 2.62) {
      blink = smoothstep((time - 2.45) / 0.17);
    } else if (time >= 2.62 && time < 2.78) {
      blink = 1;
    } else if (time >= 2.78 && time < 3.0) {
      blink = 1 - smoothstep((time - 2.78) / 0.22);
    }

    return { yaw, blink };
  }

  function sampleOffsets(samples, axis, position) {
    const next = samples.findIndex(sample => sample[axis] > position);
    if (next === -1) return samples[samples.length - 1].offsets;
    if (next === 0) return samples[0].offsets;
    const start = samples[next - 1];
    const end = samples[next];
    const amount = smoothstep((position - start[axis]) / (end[axis] - start[axis]));
    return start.offsets.map((offset, index) => offset + (end.offsets[index] - offset) * amount);
  }

  function sampleTurnRow(y) {
    return sampleOffsets(model.turn.rows, "y", y);
  }

  function sampleTurnColumn(x) {
    return sampleOffsets(model.turn.vertical.columns, "x", x);
  }

  function prepareTurnRows() {
    const rows = model.turn.rows;
    const last = rows[rows.length - 1].y;
    const result = [];
    for (let y = 0; y < last; y += 5) {
      const height = Math.min(5, last - y);
      result.push({ y, height, offsets: sampleTurnRow(y + height / 2) });
    }
    return result;
  }

  function prepareTurnColumns() {
    const result = [];
    for (let x = 0; x < model.width; x += 8) {
      const width = Math.min(8, model.width - x);
      result.push({ x, width, offsets: sampleTurnColumn(x + width / 2) });
    }
    return result;
  }

  function drawTurnedHead(yaw) {
    if (yaw === 0) {
      context.drawImage(headCanvas, 0, 0);
      return;
    }

    turnContext.clearRect(0, 0, turnCanvas.width, turnCanvas.height);
    const columns = model.turn.columns;
    // Apply the row-dependent widths first, then move the eye, mouth and jaw
    // heights in the already-turned face. Both passes leave the neck alone.
    for (const { y, height, offsets } of turnRows) {
      let start = Math.round(columns[0] + yaw * offsets[0]);
      for (let column = 1; column < columns.length; column++) {
        const left = columns[column - 1];
        const right = columns[column];
        const end = Math.round(right + yaw * offsets[column]);
        turnContext.drawImage(headCanvas, left, y, right - left, height, start, y, end - start, height);
        start = end;
      }
    }

    const rows = model.turn.vertical.rows;
    for (const { x, width, offsets } of turnColumns) {
      let start = Math.round(rows[0] + yaw * offsets[0]);
      for (let row = 1; row < rows.length; row++) {
        const top = rows[row - 1];
        const bottom = rows[row];
        const end = Math.round(bottom + yaw * offsets[row]);
        context.drawImage(turnCanvas, x, top, width, bottom - top, x, start, width, end - start);
        start = end;
      }
    }
  }

  function drawEye(openEye, closedLid, pivot, yaw, blink) {
    const [eyeX, eyeY] = pivot;
    const horizontalParallax = yaw * (eyeX < model.width / 2 ? -3 : 1.4);
    const openOpacity = 1 - smoothstep((blink - 0.52) / 0.39);
    const lidOpacity = smoothstep((blink - 0.62) / 0.34);

    headContext.save();
    headContext.translate(horizontalParallax, 0);
    if (openOpacity > 0) {
      headContext.save();
      // The open eye narrows downward into the position of the closed lid.
      headContext.translate(0, eyeY + 10 * blink);
      headContext.scale(1, 1 - 0.97 * blink);
      headContext.translate(0, -eyeY);
      headContext.globalAlpha = openOpacity;
      headContext.drawImage(openEye, 0, 0);
      headContext.restore();
    }
    if (lidOpacity > 0) {
      headContext.globalAlpha = lidOpacity;
      headContext.drawImage(closedLid, 0, 0);
    }
    headContext.restore();
  }

  function getAtlasFrame(index) {
    const atlas = model.headAtlas;
    const strideWidth = atlas.tileWidth + 2 * atlas.bleed;
    const strideHeight = atlas.tileHeight + 2 * atlas.bleed;
    const column = index % atlas.columns;
    const row = Math.floor(index / atlas.columns);
    return {
      x: column * strideWidth + atlas.bleed,
      y: row * strideHeight + atlas.bleed,
      width: atlas.tileWidth,
      height: atlas.tileHeight,
    };
  }

  function drawAtlasPose(sheet, index, weight) {
    if (weight <= 0) return;
    const source = getAtlasFrame(index);
    atlasContext.globalAlpha = weight;
    atlasContext.drawImage(
      sheet,
      source.x, source.y, source.width, source.height,
      0, 0, source.width, source.height,
    );
  }

  function drawTurnAtlas(yaw, blink) {
    const atlas = model.headAtlas;
    const count = atlas.poses;
    const position = Math.max(0, Math.min(count - 1, yaw * (count - 1)));
    // Closely spaced drawings keep ink sharp: only blink blends, using one yaw.
    const pose = Math.round(position);
    const states = [
      { sheet: images.turnOpen, weight: 1 - blink },
      { sheet: images.turnClosed, weight: blink },
    ];

    atlasContext.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
    atlasContext.save();
    atlasContext.globalCompositeOperation = "lighter";
    for (const state of states) {
      drawAtlasPose(state.sheet, pose, state.weight);
    }
    atlasContext.restore();
    context.drawImage(atlasCanvas, ...atlas.bounds);
  }

  function paint(yaw, blink) {
    if (!images) return;
    const value = Math.max(0, Math.min(1, yaw));
    const eyeClosure = Math.max(0, Math.min(1, blink));
    const [width, height] = [model.width, model.height];

    context.clearRect(0, 0, canvas.width, canvas.height);
    const scale = Math.min(canvas.width / width, canvas.height / height) * 0.93;
    const drawnWidth = width * scale;
    const drawnHeight = height * scale;
    const left = (canvas.width - drawnWidth) / 2;
    const top = canvas.height - drawnHeight;
    context.save();
    context.translate(left, top);
    context.scale(scale, scale);

    context.drawImage(images.body, 0, 0);
    context.drawImage(images.neck, 0, 0);
    if (images.turnOpen && images.turnClosed) {
      drawTurnAtlas(value, eyeClosure);
      context.restore();
      return;
    }

    headContext.clearRect(0, 0, width, height);
    headContext.drawImage(images.backHair, 0, 0);
    drawTurnedHead(value);
    headContext.clearRect(0, 0, width, height);
    headContext.drawImage(images.face, 0, 0);
    drawEye(images.eyeLeft, images.lidLeft, model.eyePivots.left, value, eyeClosure);
    drawEye(images.eyeRight, images.lidRight, model.eyePivots.right, value, eyeClosure);
    headContext.save();
    headContext.translate(value * width * 0.0035, -value * height * 0.002);
    headContext.drawImage(images.frontHair, 0, 0);
    headContext.restore();
    drawTurnedHead(value);
    context.restore();
  }

  function setControls(yaw, blink) {
    const yawPercent = Math.round(yaw * 100);
    const blinkPercent = Math.round(blink * 100);
    yawControl.value = String(yawPercent);
    blinkControl.value = String(blinkPercent);
    yawOutput.value = yawPercent < 8 ? "正面" : yawPercent > 92 ? "斜め" : "途中";
    blinkOutput.value = blinkPercent > 92 ? "閉眼" : blinkPercent < 8 ? "開眼" : "途中";
    paint(yaw, blink);
  }

  function pausePlayback() {
    if (animationFrame !== null) cancelAnimationFrame(animationFrame);
    animationFrame = null;
    playbackButton.textContent = "正面から再生";
  }

  function animate(now) {
    const elapsed = (now - playbackStartedAt) / 1000;
    const pose = sampleMotion(elapsed);
    setControls(pose.yaw, pose.blink);
    if (elapsed >= motionDuration) {
      setControls(0, 0);
      pausePlayback();
      return;
    }
    animationFrame = requestAnimationFrame(animate);
  }

  async function loadImage(url) {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  }

  async function loadModel() {
    if (!model || !model.layers) {
      throw new Error("model-data.js がありません。生成したレイヤー素材を追加してください。");
    }
    const required = ["body", "backHair", "neck", "face", "eyeLeft", "eyeRight", "lidLeft", "lidRight", "frontHair"];
    const missing = required.filter(name => !model.layers[name]);
    if (missing.length) {
      throw new Error(`不足しているレイヤー: ${missing.join(", ")}`);
    }
    const entries = await Promise.all(required.map(async name => [name, await loadImage(model.layers[name])]));
    if (model.headAtlas) {
      const atlas = model.headAtlas;
      const sheets = await Promise.all([
        loadImage(atlas.open).then(image => ["turnOpen", image]),
        loadImage(atlas.closed).then(image => ["turnClosed", image]),
      ]);
      const columns = atlas.columns;
      const rows = Math.ceil(atlas.poses / columns);
      const expectedWidth = columns * (atlas.tileWidth + 2 * atlas.bleed);
      const expectedHeight = rows * (atlas.tileHeight + 2 * atlas.bleed);
      for (const [name, image] of sheets) {
        if (image.naturalWidth !== expectedWidth || image.naturalHeight !== expectedHeight) {
          throw new Error(`${name} atlas sheet must be ${expectedWidth} by ${expectedHeight} pixels.`);
        }
      }
      entries.push(...sheets);
    }
    return Object.fromEntries(entries);
  }

  async function initialize() {
    try {
      if (model && model.width && model.height && model.turn && model.eyePivots) {
        headCanvas.width = model.width;
        headCanvas.height = model.height;
        turnCanvas.width = model.width;
        turnCanvas.height = model.turn.vertical.rows.at(-1);
        turnRows = prepareTurnRows();
        turnColumns = prepareTurnColumns();
        if (model.headAtlas) {
          atlasCanvas.width = model.headAtlas.tileWidth;
          atlasCanvas.height = model.headAtlas.tileHeight;
        }
        context.imageSmoothingQuality = "high";
        images = await loadModel();
        setControls(0, 0);
        status.textContent = "生成した素材を読み込みました。スライダーか再生で確認できます。";
      } else {
        status.textContent = "生成したレイヤー素材を model-data.js に追加してください。";
      }
    } catch (error) {
      status.textContent = error.message;
    }
  }

  window.girlRig = {
    ready: initialize(),
    paint,
    sampleMotion,
    motionDuration,
  };

  yawControl.addEventListener("input", () => {
    pausePlayback();
    setControls(yawControl.valueAsNumber / 100, blinkControl.valueAsNumber / 100);
  });
  blinkControl.addEventListener("input", () => {
    pausePlayback();
    setControls(yawControl.valueAsNumber / 100, blinkControl.valueAsNumber / 100);
  });
  playbackButton.addEventListener("click", () => {
    if (!images) return;
    if (animationFrame !== null) {
      pausePlayback();
      return;
    }
    setControls(0, 0);
    playbackStartedAt = performance.now();
    playbackButton.textContent = "一時停止";
    animationFrame = requestAnimationFrame(animate);
  });
}());
