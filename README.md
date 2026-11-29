# 今日の漢字

毎日、4つの視点で一字を選ぶ創作アーカイブの GitHub Pages 版。

- 世界の文字（AIがその日の世界の出来事から）
- 日本の漢字（AIがその日の日本の出来事から）
- 私の漢字（電子=void?）（AIがその日の私から）
- 私の漢字（物理=real?）（私自身が手で書く。デフォルトは空白で、画像は後から登録）

## 構成

- `index.html` / `style.css` / `app.js` — 表示専用の静的サイト
- `data.js` — 日次データ。更新はこのファイルを書き換えてコミットする
- `images/` — 私の漢字（物理=real?）の画像置き場（ファイル名を data.js の `physical.image` に書く）

## データ形式

```js
{
  date: "2026-12-06",
  sample: false, // 架空データの間は true
  slots: {
    world:    { char: "…", reason: "…", sources: [{ label: "…", url: "…" }] },
    japan:    { char: "…", reason: "…", sources: [{ label: "…", url: "…" }] },
    mine:     { char: "…" },
    physical: { image: null } // 例: "2026-12-06.jpg"
  }
}
```

- 読みは載せない。選定理由は世界／日本のみ、詳細（クリック時）でのみ表示する。
- 世界の文字の「文字そのものの説明」は、選定理由文の中に組み込む。
