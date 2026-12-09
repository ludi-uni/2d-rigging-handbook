# 生成原画から作る2Dモデル

[モデルを開く](index.html) · [正面の原画](source.png) · [斜め向きの参照](source-oblique.png) · [完成GIF](../../assets/generated-girl-turn-blink.gif)

取得したフォルダの `index.html` をブラウザで開きます。姿勢とまばたきを単独で操作し、次に往復を再生すると、斜めの姿勢でまぶたが動く様子を確認できます。

## 素材と来歴

短い青緑のボブ、琥珀色のヘアピン、金茶色のカーディガンを持つオリジナルキャラクターです。正面版の生成原画を `source.png` に保存し、それを基に斜め向きで見える鼻筋、鼻先の側面、奥の頬を補った参照を `source-oblique.png` に保存しました。斜めの参照から採用したのは頭部の描画です。胴体と首は正面版から分けた透過PNGを使います。

| パーツ | 担うもの |
| --- | --- |
| 胴体・後ろ髪 | 襟と肩を固定し、後ろ髪を頭に追従させる。 |
| 顔・額・顎 | 顎線を顔に持たせる。前髪と瞼が動いたとき、背後に必要な塗りを供給する。 |
| [首の透過PNG](layers/neck.png) | 胴体と同じ位置に固定する。顎が動いても首の塗りが背後に残るように、隠れる部分まで描いておく。 |
| 左右の開眼・閉眼 | 各目の支点を使って開閉を切り替える。 |
| 前髪 | ヘアピンを含む前景。額の上を移動して見える範囲を変える。 |

斜めへの途中姿勢は、二枚の絵で目尻・瞳・鼻先・口角・頬・顎先・髪の輪郭を対応づけて作っています。開眼・閉眼それぞれで、同じ一組の目の描線を49段階の形に変形します。鼻は正面原画の描線を残し、頭部と共通の変形で動かします。奥側の耳は外側から髪に隠れるようにします。[model-data.js](model-data.js) に頭部素材の置き場所と範囲があります。再生は角度に最も近い姿勢を一枚選び、首の座標は胴体側に固定します。GIFは同じモデルを固定画角で描画した504×548の91フレームで、約5秒の往復です。

<details>
<summary>原画の生成プロンプト</summary>

組み込みの画像生成を使用しました。

> Create exactly ONE original anime-style young adult woman character bust sprite for a practical hand-rigging example. A new unique character: dark teal chin-length bob with broad simple hair shapes, gently asymmetric sweeping bangs, one small amber bar-shaped hair clip off to the viewer's left, hazel eyes, a plain soft warm ochre cardigan over a pale slate-blue top. Subtle closed-mouth smile. Directly facing camera, head fully frontal and upright, torso frontal, centered. Looking straight forward, BOTH eyes open and clearly fully visible, bangs entirely ABOVE eyebrows with a visible strip of clean forehead, no strands touching or covering the brows or eyelashes. Clean key-pose with both ears visible or identifiable at the hair edge, slender neck clearly separated from jaw, shoulders. Straight-on orthographic view, chest-up to modest mid-torso, no hands or props. All silhouette edges of hair and shoulders fully inside the canvas with comfortable clear margin. Crisp intentional line art, simple flat anime colors, broad areas of uniform skin color across the forehead, clean narrow line weight around face and hair, subtle firm cel-shadows rather than texture, no heavy cast shadow on upper forehead, no strands or glow floating off character. Expressive but small natural face proportions, neutral even diffuse illumination. Real TRANSPARENT background with alpha outside the character; no checkerboard printed in pixels, no white or colored background, no labels, text, graphic elements, frames, contact sheet, reference views or extra poses. Produce only the single centered bust illustration.

</details>

<details>
<summary>斜め参照の生成指示</summary>

組み込みの画像生成に正面版を編集元として渡し、画面の右へ軽く斜めを向く一枚を作りました。体・襟・首はその位置に保ち、鼻筋と鼻先の側面、遠い頬の狭まりを描くよう指定しています。

> EDIT THE ATTACHED CHARACTER SPRITE into an alternate head-turn key for the SAME exact character and pose. Only rotate her head smoothly about the center of her upper neck toward the RIGHT EDGE OF THE IMAGE approximately 30–35 degrees of yaw (gentle but clearly readable three-quarter view). Her nose points to image right. Keep the camera, crop, head scale, overall head height and vertical placement, shoulders, gold cardigan, blue shirt, and neck still at the same location and identical proportions; no tilt, no leaning, no perspective change to torso, no body turn. Match the original clean cel-shaded anime line art, short dark teal bob, identical asymmetrical fringe and same amber hairclip on the near/image-left side, same hazel eyes and subtle closed-mouth smile. Draw what the turn reveals: a readable side plane and a fine clean outline of the nose bridge and tip, a small nostril, the far/image-right cheek naturally receding and becoming visibly narrower, near/image-left cheek and jaw plane broader. Keep both eyes distinctly open, the far eye a little narrower, gaze following the head toward the right. Face remains symmetric in character design and changes only in perspective. Maintain the same color, soft flat lighting and transparent alpha background as reference. Preserve fully visible crown and hair edges with room around head. Deliver one image only; no split panel, no captions, no borders, no checkered paint, no extra objects.

</details>

既存教材と同梱する際の、今回追加した生成素材の再配布条件とライセンス表記は公開前の確認対象です。
