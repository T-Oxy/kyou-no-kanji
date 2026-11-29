// 今日の漢字 — 日次データ
// 1日分 = { date, sample?, slots: { world, japan, mine, physical } }
// world/japan: { char, reason, sources: [{label, url}] }  ※reasonは詳細でのみ表示
// mine: { char }  ※理由は載せない
// physical: { image } 画像ファイル名（images/ 配下）。未登録は null（デフォルト空白）
// sample: true の日は「サンプル」として実記録と区別する
window.KANJI_DATA = [
  {
    date: "2026-11-28",
    slots: {
      world: { char: "Д", reason: "Дは、ウクライナ語で「子どもたち」を意味する «діти» の頭文字であり、キリル文字の字母である。この日、ロシアや占領地域からウクライナの子ども9人が帰還し、4年以上ぶりに母親と再会した子もいたと伝えられた。一方、アフガニスタンでは学校近くの爆発で子どもたちが命を落とし、ミャンマーでは結婚式場への空爆で子どもを含む多くの犠牲者が出た。帰還と喪失、子どもをめぐる報せが世界の中心に重なった一日を、この一字に象徴する。", sources: [{ label: "Morning Briefing: Nov. 28, 2026 — Anadolu Agency", url: "https://www.aa.com.tr/en/world/morning-briefing-nov-28-2026/4141123" }, { label: "Yesterday's World Events, Nov 28 2026 (AP/Reuters等のまとめ)", url: "https://www.instagram.com/p/DgTVHESgsEF/" }] },
      japan: { char: "防", reason: "政府が、安全保障関連3文書の改定で示す今後5年間の防衛費の総額を、60兆円弱とする調整に入ったと伝えられた。また前日には、政府として初の防災国家戦略が策定され、今後10年の防災強化が掲げられた。災害から暮らしを守る備えと、国を守る力の議論。規模も性質も異なる二つの「防」が重なった一日を、この一字に象徴する。", sources: [{ label: "防衛費5年「60兆円弱」で調整 安保3文書（エキサイトニュース／共同）", url: "http://www.excite.co.jp/news/article/Kyodo_1499362313079735021/" }, { label: "英語で国内ニュース 2026年11月27〜28日（防災国家戦略の策定ほか）", url: "https://www.podcastjapannews.com/" }] },
      mine: { char: "字" },
      physical: { image: null }
    }
  },
  {
    date: "2026-12-01", sample: true,
    slots: {
      world: { char: "和", reason: "「和」は、中国語では平和や調和を、日本語では穏やかさや協調を表す文字である。各地で対立の報せが続く中、年の終わりに向け、歩み寄りを模索する動きが各地で伝えられた一日に、この一字を置く。", sources: [{ label: "サンプル出典（実在の記事ではありません）", url: "" }] },
      japan: { char: "始", reason: "師走の声を聞き、各地で新しい年への備えが始まった。年の瀬の慌ただしさの中にも、物事の「始まり」が静かに重なった一日を象徴する。", sources: [{ label: "サンプル出典（実在の記事ではありません）", url: "" }] },
      mine: { char: "整" },
      physical: { image: null }
    }
  },
  {
    date: "2026-12-02", sample: true,
    slots: {
      world: { char: "雪", reason: "北半球の広い地域で初雪の便りが届いた。季節の境界が世界各地で同時に引かれた一日を、この一字に象徴する。", sources: [{ label: "サンプル出典（実在の記事ではありません）", url: "" }] },
      japan: { char: "寒", reason: "列島に寒気が流れ込み、各地で今季一番の冷え込みとなった。冬の訪れを肌で感じた一日を象徴する。", sources: [{ label: "サンプル出典（実在の記事ではありません）", url: "" }] },
      mine: { char: "歩" },
      physical: { image: null }
    }
  },
  {
    date: "2026-12-03", sample: true,
    slots: {
      world: { char: "光", reason: "各地で冬の灯りの催しが始まり、闇の長い季節に光を置く人々の営みが伝えられた。暗さの中の灯りを象徴する一字である。", sources: [{ label: "サンプル出典（実在の記事ではありません）", url: "" }] },
      japan: { char: "結", reason: "一年の結びに向けて、各地で締めくくりの行事や発表が重なった。物事を結ぶ動きが目立った一日を象徴する。", sources: [{ label: "サンプル出典（実在の記事ではありません）", url: "" }] },
      mine: { char: "書" },
      physical: { image: null }
    }
  },
  {
    date: "2026-12-04", sample: true,
    slots: {
      world: { char: "橋", reason: "「橋」は隔たりを越えて両岸を結ぶものの象徴である。海を隔てた地域同士の往来や協力の報せが重なった一日に、この一字を選ぶ。", sources: [{ label: "サンプル出典（実在の記事ではありません）", url: "" }] },
      japan: { char: "賑", reason: "各地の商店街や催しに賑わいが戻り、年の瀬の活気が伝えられた。人々の集う様子を象徴する一字である。", sources: [{ label: "サンプル出典（実在の記事ではありません）", url: "" }] },
      mine: { char: "笑" },
      physical: { image: null }
    }
  },
  {
    date: "2026-12-05", sample: true,
    slots: {
      world: { char: "種", reason: "来る年への種まきのように、各地で将来に向けた計画や合意の報せがあった。まだ見ぬ実りへの準備を象徴する一字である。", sources: [{ label: "サンプル出典（実在の記事ではありません）", url: "" }] },
      japan: { char: "備", reason: "防災や年末の備えを呼びかける動きが各地で見られた。日常を守る備えの大切さが改めて意識された一日を象徴する。", sources: [{ label: "サンプル出典（実在の記事ではありません）", url: "" }] },
      mine: { char: "湯" },
      physical: { image: null }
    }
  }
];
