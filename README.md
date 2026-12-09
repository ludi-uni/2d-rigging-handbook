# 2Dリギング制作ハンドブック

2Dキャラクターの立ち絵を動かす制作者向けの日本語ハンドブックです。エディタのボタン操作よりも、どこで絵を分け、何を固定し、どの姿勢で破綻を見つけるかに重点を置いています。

![同じ中間姿勢で正常・二重線・隙間を比較。正常は輪郭が一本。二重線は輪郭が重なり、隙間は市松模様が額と前髪の間に現れる。](assets/fringe-comparison.png)

**教材での再現。** 3例とも姿勢値50・同じ倍率と背景。二重線は前髪側の輪郭をずらして重ねた例、隙間は額の塗りが届かない例です。レイヤーを一枚ずつ表示すると原因を切り分けられます。この条件での見分け方を示す図です。 [原寸で見る](assets/fringe-comparison.png) · [教材の手順](examples/fringe-forehead/README.md) · [図の出典と条件](SOURCES.md#figure-sources)

## はじめ方

リポジトリのZIPを展開し、[サンプルの index.html](examples/fringe-forehead/index.html)をブラウザで直接開きます。「前髪のみ」と「額のみ」を切り替え、往復再生で端点と中間を比べてください。 [前髪と額の演習](rigging-handbook.md#fringe-forehead-exercise)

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
