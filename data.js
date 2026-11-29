// 今日の漢字 — 日次データ
// 1日分 = { date, sample?, slots: { world, japan, mine, physical } }
// world/japan: { char, reason, sources: [{label, url}] }  ※reasonは詳細でのみ表示
// mine: { char }  ※理由は載せない
// physical: { image } 画像ファイル名（images/ 配下）。未登録は null（サイトでは「？」と表示）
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
  }
];
