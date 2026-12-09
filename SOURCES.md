# 出典と事例の確認範囲

## エディタの仕様

ハンドブックでは、制作上の判断とCubismの機能を区別しています。Cubismの操作や機能の適用条件は、使用する版に対応する公式資料を確認してください。

- 素材の準備。 [素材分け](https://docs.live2d.com/en/cubism-editor-manual/divide-the-material/)
- 変形とキー。 [デフォーマ](https://docs.live2d.com/en/cubism-editor-manual/deformer/) · [パラメータへのキー追加](https://docs.live2d.com/en/cubism-editor-manual/edit-parameters/)
- 接続と合成。 [Glue](https://docs.live2d.com/en/cubism-editor-manual/glue/) · [クリッピングマスク](https://docs.live2d.com/en/cubism-editor-manual/clipping-mask/) · [描画順](https://docs.live2d.com/en/cubism-editor-manual/draworder/)

## 制作・実験事例

[ハンドブックの実験事例](rigging-handbook.md#experiment-cases)は、以下の制作・研究記録を条件付きで要約したものです。[実験の条件と根拠](docs/evidence.md)で、検証済み・観測・仮説・推奨を区別しています。原記録は再配布条件が未確定で、このリポジトリには要約・採録値・同梱教材を収録しています。原記録名は出典の識別用です。

| 事例と評価条件 | 根拠とした既存記録 |
| --- | --- |
| [E1　角度ガイドと生成結果](docs/evidence.md#evidence-e1) | Cast2D Keypose。7段階のraw審査・線補正審査、正式データセットのマニフェスト、参照生成方式の比較。 |
| [E2　隠れ面と肩の残像](docs/evidence.md#evidence-e2) | Parametric Spriteの制作知見索引（PSD再合成）、Cast2D Rig-First片腕最終レポート（A/B/C素材比較）。 |
| [E3　候補領域と精密配置](docs/evidence.md#evidence-e3) | Live2D Assist Phase 6「ROI Navigation + Human Click」のレビュー、ROI包含と最終点精度の集計。直接提案の比較はPhase 3–6横断レビュー。 |
| [E4　顔を保つ条件と前髪の競合](docs/evidence.md#evidence-e4) | Cast2D Keypose。顔×髪の比較、前髪の支持点解除比較、線の所有と遮蔽を確認した拘束前検査。 |
| [E5　外観キーと二重線](docs/evidence.md#evidence-e5) | Cast2D PoC9。Head-Only View Correspondence Diagnostic、Three-Key Head View Testの比較表とキー通過記録。 |
| [E6　静止と連続動作の差](docs/evidence.md#evidence-e6) | Cast2D PoC3 Multi-View Texture Consensusの最終報告、MultiViewRigのH3 Minimal Turntable 008。 |
| [E7　腕の回転とウェイト](docs/evidence.md#evidence-e7) | Cast2D PoC9 Rig-First片腕最終レポート、およびElbow Weight Ablationの数値走査。 |
| [E8　初期値・受信・描画](docs/evidence.md#evidence-e8) | Inochiモデルの隔離環境での無入力観測、Stage D2ニュートラル検証、Stage E Pitch v2停止記録。 |

<a name="figure-sources"></a>

## 図の来歴と条件

[サンプル](examples/fringe-forehead/README.md)の描画は、この教材用に作った図形をCanvasで描いています。二重線と隙間は制御された比較として再現しています。E4・E5に関連する症状を切り分ける練習に使えます。元実験の条件・入力・数値を追試するには、別途その実験資料が必要です。

| 図 | 種別・条件 |
| --- | --- |
| [正常・二重線・隙間](assets/fringe-comparison.png) | **教材での再現。** 同じCanvasの姿勢値50、合成、同一切り抜き・倍率・市松背景。差の説明を図の下に追加した。 |
| [姿勢値0〜100のフレーム](assets/fringe-poses.png) | **教材での再現。** 同じCanvasから0・25・50・75・100を採取。切り抜き・倍率・背景を統一。姿勢値は角度測定値でも動画の時刻でもない。 |
| [レイヤー単体と合成](assets/fringe-layers.png) | **教材での再現。** 同じCanvasの姿勢値50から合成・前髪のみ・額のみを採取。同一切り抜き・倍率・背景。 |
| [オリジナルモデルの往復GIF](assets/original-fringe-motion.gif) | **教材での再現。** [パーツ分けした自作SVG](examples/fringe-forehead/original-model.svg)の頭・顔・前髪を平面上で動かした36フレーム。左から正常、前髪の輪郭を重ねた例、額側の塗りを欠かせた例。三例は同じ姿勢・倍率・背景で、二つの失敗は中間で強くなるように設定。元実験からのフレーム抽出や実モデルの連続回転の測定には当たらない。 |
| [生成原画の2DモデルGIF](assets/generated-girl-turn-blink.gif) | **新しい制作教材。** この教材用に生成した[正面版](examples/generated-girl/source.png)と、それを基に描いた[斜め向きの参照](examples/generated-girl/source-oblique.png)を対応点でつないだ。首と胴体を固定し、ブラウザで往復・まばたきを描画。 [素材の来歴と範囲](examples/generated-girl/README.md) |
| [接続・遮蔽・反転](assets/boundary-and-mesh.svg) | **説明用模式図。** 接続点、隠れた塗り、反転の原理を示すためのベクトル図。個別実験のメッシュや制御点の転写ではない。 |
| [片腕の反転数](assets/elbow-inversion-counts.png) | **既存の計測値の可視化。** E7のElbow Weight Ablationの56 pxと24 pxの結果を、同じ分母2,576組で描画。 [条件・数値・限界](docs/evidence.md#evidence-e7) |
