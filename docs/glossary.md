# 用語集

この資料で使う、部位分け・変形・評価の用語です。判断や検査方法は、リンク先の工程を参照してください。

| 用語 | このハンドブックでの意味 | 関連する工程 |
| --- | --- | --- |
| **部品（part）** | 独立して変形・表示・遮蔽させる素材のまとまり。分ける単位は色境界だけでなく、動きと前後関係で決めます。 | [素材を分ける](../rigging-handbook.md#step-2) |
| **隠れ面・支持素材（hidden support）** | 手前の部品が動いたときに見える、背後の塗りや形状。静止姿勢で隠れているだけでは、素材が揃っているとは判断できません。 | [隠れる部分を描く](../rigging-handbook.md#step-2) |
| **遮蔽・前後関係（occlusion）** | ある部品が別の部品を覆う関係。どちらが見えるかという表示の責任と、部品同士が接続して動く責任を区別します。 | [対応点と境界](../rigging-handbook.md#step-3) |
| **描画順（draw order）** | 部品を重ねて表示する順番。動作中に前後が切り替わる場合は、境界と切り替わる姿勢を確認します。 | [対応点と境界](../rigging-handbook.md#step-3)、[破綻診断](../rigging-handbook.md#step-5) |
| **ランドマーク（landmark）** | 原画間で同じ意味を持つとして追跡する点。点を置く前に、何を指し、どの部品が所有するかを定義します。 | [対応点の確認](../rigging-handbook.md#step-3) |
| **対応（correspondence）** | 複数の姿勢で、同じ部品・特徴・線を対応づけること。近い座標や同じ点名だけでは、同じ箇所とは確定しません。 | [対応点と境界](../rigging-handbook.md#step-3) |
| **キー姿勢（key pose）** | 動きの端点や特徴を示す作画状態。キーに姿勢値が付いていても、測定角度とは限りません。 | [動きと参照](../rigging-handbook.md#step-1)、[最初の動き](../rigging-handbook.md#step-4) |
| **中間姿勢（intermediate pose）** | キー姿勢の間の状態。キーの見た目だけでは見つからない線のずれ、穴、切り替わりを調べます。 | [最初の動き](../rigging-handbook.md#step-4)、[破綻診断](../rigging-handbook.md#step-5) |
| **メッシュ（mesh）** | 画像上の形を扱う頂点と面の構造。頂点数や折返しの確認だけでは、塗り不足や二重線の有無は判断できません。 | [最初の動き](../rigging-handbook.md#step-4)、[破綻診断](../rigging-handbook.md#step-5) |
| **クリッピングマスク（clipping mask）** | ある素材の表示範囲を別素材の形状で制限する仕組み。マスクと背後の塗りは別に確認します。 | [対応点と境界](../rigging-handbook.md#step-3)、[破綻診断](../rigging-handbook.md#step-5) |
| **補間（interpolation）** | キー姿勢間の形や表示をつなぐ計算。補間が連続しても、素材の線や見え方まで自然とは限りません。 | [最初の動き](../rigging-handbook.md#step-4)、[破綻診断](../rigging-handbook.md#step-5) |
| **折返し（fold）** | 変形中にメッシュ面の向きが反転する状態。数値検査で検出できても、描画品質の受け入れは別に行います。 | [破綻診断](../rigging-handbook.md#step-5)、[書き出し先での確認](../rigging-handbook.md#step-6) |

## 根拠の種類

Verified・Observed・Hypothesis・Recommendationの定義は、事例の条件・結果と合わせて[実験の条件と根拠](evidence.md)を参照してください。
