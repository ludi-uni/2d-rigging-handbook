# 2Dリギング制作ハンドブック

2Dキャラクターの立ち絵を動かす制作者向けの日本語ハンドブックです。エディタのボタン操作よりも、どこで絵を分け、何を固定し、どの姿勢で破綻を見つけるかに重点を置いています。

![生成原画から作ったオリジナルの2Dモデルが、正面から片側の斜めへ向き、まばたきして正面へ戻る。](assets/generated-girl-turn-blink.gif)

**正面と斜めの原画から作った2Dモデル。** 顔の対応点に沿って鼻の側面と頬の見え方をつなぎ、正面から斜めへの往復とまばたきを描画しています。カメラ・首・胴体は固定です。 [モデルを開く](examples/generated-girl/index.html) · [原画・パーツと制作手順](examples/generated-girl/README.md)

## はじめ方

取得したフォルダでHTMLをブラウザから開きます。[生成原画のモデル](examples/generated-girl/index.html)では向きとまばたきを別々に操作できます。[前髪と額の診断教材](examples/fringe-forehead/index.html)では「前髪のみ」と「額のみ」を切り替え、同じ姿勢の正常・二重線・隙間を比較できます。 [静止画で比較](assets/fringe-comparison.png) · [図形モデルの比較GIF](assets/original-fringe-motion.gif) · [前髪と額の演習](rigging-handbook.md#fringe-forehead-exercise)

## 制作順に読む

| 工程 | 読めること |
| --- | --- |
| [1. 動きと参照](rigging-handbook.md#step-1) · [2. 素材分け](rigging-handbook.md#step-2) | 向き、独立させる部位、動いたときに露出する塗り |
| [3. 対応点と境界](rigging-handbook.md#step-3) · [4. 最初の動き](rigging-handbook.md#step-4) | 接続と遮蔽、メッシュ、キーと中間姿勢 |
| [5. 破綻の診断](rigging-handbook.md#step-5) · [6. 書き出し先](rigging-handbook.md#step-6) | 二重線や穴の原因、複合操作と実際の表示 |

[用語集](docs/glossary.md) · [制作・品質チェックリスト](docs/checklist.md) · [実験の条件・測定値・適用範囲](docs/evidence.md)

## 検証範囲

図には、教材の再現、説明用の模式図、保存済みの測定値を使ったグラフがあります。実験の要約は対象の素材・姿勢・環境に限って読み、別のモデルへの適用は実画面で確認してください。原画像と連続動画の掲載範囲や、証拠の区分は[出典と事例の確認範囲](SOURCES.md)にまとめています。

## ライセンス

© 2026 るでぃ。文書は **CC BY 4.0**、サンプルHTMLは **MIT** です。 [ライセンスの適用範囲とクレジット](LICENSE.md)
