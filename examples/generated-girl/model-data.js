window.girlModel = {
  width: 1200,
  height: 1312,
  headAtlas: {
    open: "layers/turn-open.webp",
    closed: "layers/turn-closed.webp",
    poses: 49,
    columns: 7,
    tileWidth: 408,
    tileHeight: 372,
    bleed: 2,
    bounds: [160, 0, 880, 800],
  },
  turn: {
    // Positions use pixels on the original layer canvas. Rows follow the crown,
    // brow, eyes, nose, mouth, and chin rather than a shared sideways shift.
    columns: [0, 260, 370, 480, 600, 720, 820, 950, 1200],
    rows: [
      { y: 0, offsets: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { y: 125, offsets: [0, 3, 6, 12, 15, 12, 8, 4, 0] },
      { y: 270, offsets: [0, 0, 3, 17, 30, 28, 15, 6, 0] },
      { y: 385, offsets: [0, -3, -5, 31, 48, 32, 6, 0, 0] },
      { y: 465, offsets: [0, -4, -8, 40, 59, 26, -11, -4, 0] },
      { y: 555, offsets: [0, -6, -10, 33, 84, 28, -18, -8, 0] },
      { y: 625, offsets: [0, -5, -4, 27, 54, 23, -19, -8, 0] },
      { y: 690, offsets: [0, -3, 3, 17, 43, 19, -14, -5, 0] },
      { y: 732, offsets: [0, 0, 5, 11, 32, 12, -3, 0, 0] },
      { y: 820, offsets: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
    ],
    vertical: {
      rows: [0, 250, 385, 465, 555, 625, 692, 732, 820],
      // Sample after the horizontal pass. Small height changes let the eyes
      // and mouth follow the cheek planes without tilting the whole head.
      columns: [
        { x: 0, offsets: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
        { x: 390, offsets: [0, 0, 1, 3, 4, 3, 2, 1, 0] },
        { x: 535, offsets: [0, 0, 2, 6, 6, 5, 3, 1, 0] },
        { x: 645, offsets: [0, 0, 0, 2, 4, 2, 1, 0, 0] },
        { x: 735, offsets: [0, 0, -2, -5, -3, -4, -4, -3, 0] },
        { x: 825, offsets: [0, 0, -2, -5, -7, -6, -6, -3, 0] },
        { x: 950, offsets: [0, 0, 0, -1, -2, -2, -1, 0, 0] },
        { x: 1200, offsets: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
      ],
    },
  },
  eyePivots: { left: [483, 464], right: [720, 464] },
  layers: {
    body: "layers/body.png",
    backHair: "layers/back-hair.png",
    neck: "layers/neck.png",
    face: "layers/face.png",
    eyeLeft: "layers/eye-left.png",
    eyeRight: "layers/eye-right.png",
    lidLeft: "layers/lid-left.png",
    lidRight: "layers/lid-right.png",
    frontHair: "layers/front-hair.png"
  }
};
