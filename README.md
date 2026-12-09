# 2Dリギング制作ハンドブック

2Dキャラクターの立ち絵を分け、頭の向きや表情を動かすための日本語ハンドブックです。参照選びから素材分け、変形、途中姿勢の診断、書き出し先での確認までを扱います。

## はじめ方

1. [ハンドブック](rigging-handbook.md)で制作の流れを読む。すぐ試す場合は[前髪と額の演習](rigging-handbook.md#fringe-forehead-exercise)から始められます。
2. 配布ZIPを展開し、[サンプルの `index.html`](examples/fringe-forehead/index.html)をブラウザで直接開く。JavaScriptが有効なら、追加インストールやサーバー起動なしで動きます。
3. 初期状態の「中間」で正常・二重線・隙間を見比べる。「前髪のみ」「額のみ」で原因を切り分け、往復再生でどの姿勢に差が出るかを見る。 [サンプルの手順](examples/fringe-forehead/README.md)

## 収録内容

| ファイル | 内容 |
| --- | --- |
| [rigging-handbook.md](rigging-handbook.md) | 6工程の制作手順、最小確認表、8件の実験事例 |
| [examples/fringe-forehead/README.md](examples/fringe-forehead/README.md) | 3例を比較し、境界の問題を切り分ける手順 |
| [examples/fringe-forehead/index.html](examples/fringe-forehead/index.html) | 図形で描いた前髪と額を、同じ姿勢・背景で比較するサンプル |
| [SOURCES.md](SOURCES.md) | 公式仕様の参照先と、各事例・サンプルで確認できる範囲 |
| [LICENSE.md](LICENSE.md) | ライセンスの適用範囲とクレジット |

## ライセンス

© 2026 るでぃ。文書は **CC BY 4.0**、サンプルHTMLは **MIT** です。 [ライセンスの適用範囲とクレジット](LICENSE.md)
