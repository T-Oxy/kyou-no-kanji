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
  },
  {
    date: "2026-11-29",
    slots: {
      world: { char: "選", reason: "「選」は「えらぶ」を意味する漢字である。この日、スペインでは総選挙の投開票が行われ、8年続いたサンチェス左派政権の去就と、極右政党ヴォックスが初めて政権入りするかどうかが注目された。台湾でも統一地方選挙が行われ、台北市長選では現職が勝利した。世界のあちこちで人々が一票を投じ、未来を「選んだ」一日を、この一字に象徴する。", sources: [{ label: "Spain Votes; Israel Unity Talks Begin: world news, November 29, 2026 — One Turn", url: "https://oneturn.news/day/2026-11-29/" }, { label: "Spain heads to polls with far right in sight of power — Rappler", url: "https://www.rappler.com/world/europe/spain-elections-updates-november-29-2026/" }] },
      japan: { char: "復", reason: "7月の熊本地震から4カ月を迎えた。商工業の被害は1559億円に上り、その8割超を中小企業が占めた。大きな被害を受けた日本製紙八代工場が紙・パルプ生産の再開を断念し、地震の影響で職を失った人も約590人に上る。一方、県議会では復旧・復興費を盛り込んだ補正予算案が提出された。被災地の暮らしと産業を再び立ち上がらせる「復」への歩みが続く一日を、この一字に象徴する。", sources: [{ label: "11月29日 ニュースの要点 — 朝日新聞", url: "https://www.asahi.com/pickup-news-summary/20261129/" }, { label: "熊本県議会11月定例会が開会 地震からの復旧・復興に向け約372億円の補正予算案など提出 — FNNプライムオンライン", url: "https://www.fnn.jp/articles/-/1160956" }] },
      mine: { char: "整" },
      physical: { image: null }
    }
  }
];
