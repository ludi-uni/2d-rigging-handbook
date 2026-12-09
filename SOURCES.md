# 出典と事例の確認範囲

## エディタの仕様

ハンドブックでは、制作上の判断とCubismの機能を区別しています。Cubismの操作や機能の適用条件は、使用する版に対応する公式資料を確認してください。

- 素材の準備。 [素材分け](https://docs.live2d.com/en/cubism-editor-manual/divide-the-material/)
- 変形とキー。 [デフォーマ](https://docs.live2d.com/en/cubism-editor-manual/deformer/) · [パラメータへのキー追加](https://docs.live2d.com/en/cubism-editor-manual/edit-parameters/)
- 接続と合成。 [Glue](https://docs.live2d.com/en/cubism-editor-manual/glue/) · [クリッピングマスク](https://docs.live2d.com/en/cubism-editor-manual/clipping-mask/) · [描画順](https://docs.live2d.com/en/cubism-editor-manual/draworder/)

## 制作・実験事例

[ハンドブックの実験事例](rigging-handbook.md#experiment-cases)は制作・研究記録の要約です。初版にはE1〜E8の要約と、下記の図形サンプルを収録しています。

| 事例 | 読める結果と比較条件 |
| --- | --- |
| [E1　角度ガイドと生成結果](rigging-handbook.md#e1) | 生成画像の研究審査と正式な作者承認。角度ラベルは名目値。 |
| [E2　隠れ面と肩の残像](rigging-handbook.md#e2) | 制作時の素材確認と、別の片腕実験での肩補完の採否。 |
| [E3　候補領域と精密配置](rigging-handbook.md#e3) | 1人・1キャラクター・3姿勢でのランドマーク試行。 |
| [E4　顔を保つ条件と前髪の競合](rigging-handbook.md#e4) | 特定の前髪境界で既存拘束と前景の位置が競合した事例。 |
| [E5　外観キーと二重線](rigging-handbook.md#e5) | 頭部の位置合わせ後に残る描画差と、中間キーの前後で観測した変化。 |
| [E6　静止と連続動作の差](rigging-handbook.md#e6) | 投影元の切替試行と、別の生成動画で観測した滞留。 |
| [E7　腕の回転とウェイト](rigging-handbook.md#e7) | 1体の正面絵・片腕で関節位置やウェイトを比較した結果。 |
| [E8　初期値・受信・描画](rigging-handbook.md#e8) | 隔離ランタイムでの初期値とニュートラル受信の確認、および角度指令前に停止した試行。 |

## 同梱サンプルの来歴

[サンプル](examples/fringe-forehead/README.md)の描画は、この教材用に作った図形をCanvasで描いています。二重線と隙間は制御された比較として再現しています。E4・E5に関連する症状を切り分ける練習に使えます。元実験の条件・入力・数値を追試するには、別途その実験資料が必要です。
