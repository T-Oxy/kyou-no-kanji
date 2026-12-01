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
  },
  {
    date: "2026-11-30",
    slots: {
      world: { char: "震", reason: "「震」は「ふるえる」「ゆれる」を意味する漢字である。この日、アラスカのアリューシャン列島沖でマグニチュード7.4の地震が発生し、沿岸部に津波警報が出された。警報はその後、注意報へと引き下げられ、やがて解除された。津波は観測されず、大きな被害の報せもなかった。大地が大きく揺れ、海が身構えたのち、静けさが戻った一日を、この一字に象徴する。", sources: [{ label: "Strong 7.4-magnitude earthquake near Alaska prompts brief tsunami advisory — CNN", url: "https://www.cnn.com/2026/11/30/us/alaska-earthquake-california-aftershocks-cnn-hnk?cid=external-feeds_iluminar_meta" }, { label: "A magnitude 7.4 earthquake shakes southwestern Alaskan islands but doesn't cause a tsunami — Arab News", url: "https://www.arabnews.com/world/a-magnitude-74-earthquake-shakes-southwestern-alaskan-islands-but-doesnt-cause-a-tsunami-3014577" }] },
      japan: { char: "越", reason: "「越」は「こえる」を意味する漢字である。この日、日経平均株価は前週末比1359円64銭高の6万0070円75銭で取引を終え、終値で6万円の大台を約2週間ぶりに回復した。米国の半導体株高の流れを受け、AI関連株を中心に買い戻しが広がった。節目を越えた先に、なお慎重な見方も残る。市場が一つの壁を「越えた」一日を、この一字に象徴する。", sources: [{ label: "日経平均は3日続伸、2週間ぶり6万円回復 — ロイター", url: "https://www.reuters.com/jp/markets/japan/FVNE5I33XFO3LPQQAJD2M7NCPA-2026-11-30/" }, { label: "東証続伸1359円高、終値は2週間ぶりに6万円回復 — 産経ニュース", url: "https://www.sankei.com/article/20261130-U3LRSPF5FZP7RCOO2U5LTDKGA4/" }] },
      mine: { char: "始" },
      physical: { image: null }
    }
  },
  {
    date: "2026-12-01",
    slots: {
      world: { char: "訪", reason: "「訪」は「おとずれる」「たずねる」を意味する漢字である。この日、北朝鮮の金正恩総書記が中国を公式訪問し、北京で習近平国家主席と会談した。北朝鮮の指導者による中国への公式訪問は44年ぶりで、装甲列車で到着した金総書記は人民大会堂で歓迎を受けた。核保有国としての地位を高める北朝鮮と、米朝対話の行方も絡むなか、隣国への「訪れ」が世界の注目を集めた一日を、この一字に象徴する。", sources: [{ label: "Kim Visits Beijing; Estonia Seals Border: world news, December 1, 2026 — One Turn", url: "https://oneturn.news/day/2026-12-01/" }, { label: "Kyodo News Digest: Dec. 1", url: "https://english.kyodonews.net/articles/-/93074" }] },
      japan: { char: "書", reason: "「書」は「かく」「文字を記す」を意味する漢字である。この日、中国・厦門で開かれたユネスコ政府間委員会で、日本の「書道」が無形文化遺産に登録されることが決まった。筆・墨・硯・紙を用い、伝統的な筆遣いで文字を表現する営みが、国内24件目の無形文化遺産として世界に認められた。文字を「書く」ことそのものが文化として称えられた一日を、この一字に象徴する。", sources: [{ label: "Kyodo News Digest: Dec. 1", url: "https://english.kyodonews.net/articles/-/93074" }, { label: "日本の「書道」が無形文化遺産に登録決定 国内24件目 — 産経ニュース", url: "https://www.sankei.com/article/20261201-P2XWKNY4JVPDXF2D7G75XNGRZM/?outputType=asynd" }] },
      mine: { char: "決" },
      physical: { image: "2026-12-01.png" }
    }
  }
];
