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
  },
  {
    date: "2026-12-02",
    slots: {
      world: { char: "投", reason: "「投」は「なげる」「投資する」を意味する漢字である。この日、米バークシャー・ハサウェイは、ウォーレン・バフェット氏が96歳で死去したと発表した。2025年末に最高経営責任者を退き、2026年9月には会長職も譲っていた「投資の神様」。半世紀以上にわたり市場と向き合い、多くの人々の投資の手本となった男の時代が幕を閉じた一日を、この一字に象徴する。", sources: [{ label: "Berkshire Hathaway says Warren Buffett has passed away at 96 — Reuters", url: "https://www.reuters.com/business/retail-consumer/berkshire-hathaway-says-warren-buffett-has-passed-away-2026-12-01/" }, { label: "Warren Buffett, legendary investor, dies at 96 — CNN", url: "https://www.cnn.com/2026/12/01/economy/warren-buffett-obituary?cid=external-feeds_iluminar_meta" }] },
      japan: { char: "減", reason: "「減」は「へらす」を意味する漢字である。衆院比例代表の定数を31削減し、総定数を465から434とする選挙制度改革法案が衆院を通過し、成立すれば戦後最大の削減幅となる。一方、消費税減税関連法案も参院に送られ、この日、高市首相は12日の会期末までの成立を指示した。議席を「減らす」ことと、税を「減らす」こと。二つの「減」が国会の中心にあった一日を、この一字に象徴する。", sources: [{ label: "議員定数削減法案が衆院通過 比例31議席減（TBS NEWS DIG）", url: "https://news.infoseek.co.jp/article/tbs_3126610/" }, { label: "高市首相、会期内の法案成立を指示（毎日新聞）", url: "https://home.kingsoft.jp/news/news/mainichi/20261202k0000m010261000c.html" }] },
      mine: { char: "定" },
      physical: { image: "2026-12-02.png" }
    }
  },
  {
    date: "2026-12-03",
    slots: {
      world: { char: "開", reason: "「開」は「ひらく」「あける」を意味する漢字である。この日、米上院はエプスタイン元被告をめぐる司法省の記録の追加公開を迫る法案「エプスタイン・ファイル透明性法2」を全会一致で可決し、法案はトランプ大統領のもとへ送られた。下院では前日に419対4の大差で可決されており、被害者や州司法長官、議員が、公開されなかった記録の開示を裁判所に求められる仕組みも盛り込まれた。長く閉ざされてきた記録が、なお開かれるかどうか。扉の前に立った一日を、この一字に象徴する。", sources: [{ label: "Senate unanimously passes new Epstein files bill, sending it to Trump to sign — CNN", url: "https://www.cnn.com/2026/12/02/politics/senate-epstein-files-bill-trump?cid=external-feeds_iluminar_meta" }, { label: "US Congress passes bill to compel release of Epstein files — NHK World", url: "https://www3.nhk.or.jp/nhkworld/news/20261203de85756/" }] },
      japan: { char: "警", reason: "「警」は「いましめる」「用心する」を意味する漢字である。この日、中国軍が東シナ海で戦闘即応パトロールを実施したと発表したことを受け、政府は「日本が挑発行為をした」との中国側の主張を受け入れられないと反論した。木原官房長官は記者会見で、自衛隊の活動は国内法と国際法に基づく正当なものだと強調し、日本は引き続き警戒に当たる姿勢を示した。海の向こうの動きに、身構えて目を凝らした一日を、この一字に象徴する。", sources: [{ label: "【速報】政府、中国側主張に反論 「日本が挑発」受け入れず — 47NEWS", url: "https://www.47news.jp/15324085.html" }, { label: "Japan remains on alert after Chinese air patrols — Rappler", url: "https://www.rappler.com/world/asia-pacific/japan-alert-chinese-air-patrols/" }] },
      mine: { char: "公" },
      physical: { image: "2026-12-03.png" }
    }
  },
  {
    date: "2026-12-04",
    slots: {
      world: { char: "封", reason: "「封」は「とざす」「ふうじる」を意味する漢字である。この日、イラン革命防衛隊は、ホルムズ海峡で木曜夜以降、タンカー3隻が機雷に触れて爆発・炎上したと発表した。米軍によるイランへの海上封鎖が続くなか、米中央軍はこれまでに商業船163隻を追い返したと明らかにした。フーシ派がサウジアラビアの首都リヤドへ向けたミサイルは、防空網に迎撃された。世界の動脈である海峡が、少しずつ封じられていった一日を、この一字に象徴する。", sources: [{ label: "Middle East Escalates: Iran Reports Tanker Blasts, Saudi Arabia Intercepts Houthi Missile — Gulf News", url: "https://gulfnews.com/amp/story/world%2Fmena%2Fmiddle-east-tensions-iran-reports-more-tanker-blasts-in-hormuz-saudi-arabia-intercepts-houthi-missile-1.500770828" }, { label: "Latest India & World News Today LIVE updates: December 4, 2026 — WION", url: "https://www.wionews.com/world/live-blog-latest-india-world-news-today-live-updates-december-4-jensen-huang-nvidia-ceo-trump-delimitation-democrats-1796357620095/amp" }] },
      japan: { char: "認", reason: "「認」は「みとめる」を意味する漢字である。この日、フランスで結婚した日本人女性とフランス人女性の同性カップルについて、神戸家庭裁判所尼崎支部が「婚姻は日本でも有効に成立している」と判断したことが報じられた。審判は12月1日付で、尼崎市に婚姻証書の受理を命じた。海外で成立した同性婚を日本の戸籍法上も有効と認めた司法判断は初めてとみられる。政府はこの日、憲法は同性間の婚姻成立を想定していないとの認識を示した。裁判所が一組の婚姻を「認めた」一日を、この一字に象徴する。", sources: [{ label: "海外での同性婚、日本でも「有効」 初の司法判断か 神戸家裁支部（朝日新聞）", url: "https://news.yahoo.co.jp/articles/8febeb2bf1fd469115ed2fda3392d3692f2d3d94" }, { label: "Japan court recognises overseas same-sex marriage in first-of-its-kind ruling, lawyers say — Reuters", url: "https://www.reuters.com/world/japan-court-recognises-overseas-same-sex-marriage-first-of-its-kind-ruling-2026-12-04/" }] },
      mine: { char: "送" },
      physical: { image: "2026-12-04.png" }
    }
  },
  {
    date: "2026-12-05",
    slots: {
      world: { char: "墜", reason: "「墜」は「おちる」を意味する漢字である。この日、米軍のF-16戦闘機がホルムズ海峡付近で墜落し、パイロットはオマーン沖で米軍の無人艇に救助された。イラン側は米軍機同士の誤射だと主張し、米側は原因は不明だとした。付近ではタンカーへの攻撃も続き、海峡周辺の緊張が高まった。戦闘機が空から「墜ち」、その行方が世界の注目を集めた一日を、この一字に象徴する。", sources: [{ label: "Pakistan mine hostages, Hormuz tanker attacks: world news, December 5, 2026 — One Turn", url: "https://oneturn.news/day/2026-12-05/" }, { label: "Latest India & World News Today LIVE updates: December 5, 2026 — WION", url: "https://www.wionews.com/world/live-blog-latest-india-world-news-today-live-updates-december-5-jensen-huang-trump-f-16-mike-waltz-pakistan-balochistan-hostage-bla-iran-russia-ukraine-china-1796448761728" }] },
      japan: { char: "尖", reason: "「尖」は「とがる」「先がとがっている」を意味する漢字である。この日、尖閣諸島周辺の接続水域にロシア海軍の艦船が航行したと防衛省が明らかにし、付近を飛行したロシア軍のヘリコプターに対して航空自衛隊の戦闘機が緊急発進した。尖閣諸島の周辺で緊張が高まった一日を、この一字に象徴する。", sources: [{ label: "Kyodo News Digest: Dec. 5", url: "https://english.kyodonews.net/articles/-/93596" }, { label: "Japan scrambles fighter jets after Russian military helicopter flight near Senkakus — The Japan Times", url: "https://www.japantimes.co.jp/latest-news/" }] },
      mine: { char: "結" },
      physical: { image: "2026-12-05.png" }
    }
  },
  {
    date: "2026-12-06",
    slots: {
      world: { char: "刑", reason: "「刑」は「罰する」「さばく」を意味する漢字である。この日、2009年に米テキサス州フォートフッドで13人を殺害した元陸軍少佐ニダル・ハサンが、米軍による65年ぶりの死刑執行として銃殺刑に処された。銃殺による米軍の死刑執行は第二次世界大戦以来初めてで、遺族や生存者ら55人が立ち会った。17年の時を経て下された「刑」が執行された一日を、この一字に象徴する。", sources: [{ label: "Fort Hood gunman Nidal Hasan is dead in first US military execution in 65 years — CNN", url: "https://www.cnn.com/2026/12/06/us/fort-hood-gunman-nidal-hasan-timeline?cid=external-feeds_iluminar_meta" }, { label: "US Army executes Fort Hood gunman Nidal Hasan by firing squad — Al Jazeera", url: "https://www.aljazeera.com/news/2026/12/5/us-executes-fort-hood-gunman-nidal-hasan-by-firing-squad" }] },
      japan: { char: "雨", reason: "「雨」は「あめ」を意味する漢字である。この日、九州北部では12月として記録的な大雨となり、大分県日田市では24時間で242ミリ、福岡県添田町では1時間に71.5ミリを観測し、いずれも12月の観測史上最大を更新した。佐賀県小城市では住宅への浸水被害が出て、福岡国際マラソンは1947年の前身大会創設以来、79年の歴史で初めて中止となった。師走の空から降り注いだ「雨」が、一日のすべてを塗り替えた一日を、この一字に象徴する。", sources: [{ label: "九州北部で記録的な大雨、各地で浸水被害…福岡国際マラソンが道路冠水などで初の中止 — 読売新聞", url: "https://news.infoseek.co.jp/article/yomiuri_20261206_gyt1t00082/" }, { label: "福岡・添田町で12月の観測史上最大の非常に激しい雨 — FBS福岡放送", url: "https://news.jp/i/1502150662139101581" }] },
      mine: { char: "実" },
      physical: { image: "2026-12-06.png" }
    }
  },
  {
    date: "2026-12-07",
    slots: {
      world: { char: "替", reason: "「替」は「かわる」「かえる」を意味する漢字である。この日、イスラエルの野党指導者ガディ・アイゼンコット氏が新政権を樹立したと発表した。1週間以内の信任投票を経て、通算19年に及ぶネタニヤフ首相の時代に幕が下りようとしている。10月27日の総選挙でどの陣営も過半数を得られなかった末の、過半数に届かない少数与党による緊急政権である。国の舵取りが「替わる」転換点に立った一日を、この一字に象徴する。", sources: [{ label: "Eisenkot succeeds in forming new Israeli government to succeed Netanyahu — Le Monde", url: "https://www.lemonde.fr/en/international/article/2026/12/07/eisenkot-succeeds-in-forming-new-israeli-government-to-succeed-netanyahu_6797122_4.html" }, { label: "Ex-general Eisenkot forms Israeli government. What's next? — Al Jazeera", url: "https://www.aljazeera.com/news/2026/12/7/israeli-opposition-leader-eisenkot-forms-a-government-whats-next" }] },
      japan: { char: "漏", reason: "「漏」は「もれる」を意味する漢字である。この日、西武ホールディングスは傘下の会員サイトが不正アクセスを受け、ポイントプログラム「SEIBU PRINCE CLUB」の会員約286万人分の氏名や住所などが流出したと発表した。交通系ICカード「PASMO」の識別ID約36万件も含まれ、不正利用の恐れも指摘された。同じ日、厚生労働省も臨床研究の審査に関する情報が漏えいした恐れがあると発表し、二つの「漏えい」が一日に重なった。守られるはずの情報が「漏れた」一日を、この一字に象徴する。", sources: [{ label: "西武HD、個人情報286万件漏洩 パスモが不正利用される恐れも — 朝日新聞", url: "https://www.asahi.com/articles/ASVD73RWPVD7ULFA025M.html?iref=ogimage_rek" }, { label: "西武HD、ホテル事業で個人情報漏洩 氏名や住所など約286万人分 — 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUC079MQ0X01C26A2000000/" }] },
      mine: { char: "発" },
      physical: { image: "2026-12-07.png" }
    }
  },
  {
    date: "2026-12-08",
    slots: {
      world: { char: "撤", reason: "「撤」は「ひく」「しりぞく」を意味する漢字である。この日、トランプ米大統領は、政府機関が閉鎖となれば米軍をアジア・ヨーロッパ・アフリカから引き揚げ、対外援助を停止すると警告した。国防総省は閉鎖に備え、ウクライナへの軍事支援を止め、欧州から一部の部隊を撤収させる命令案を用意していると伝えられた。予算成立の期限は12月11日。駐留する米軍の「撤収」が、予算をめぐる駆け引きの材料にされた一日を、この一字に象徴する。", sources: [{ label: "Morning Briefing: Dec. 8, 2026 — Anadolu Agency", url: "https://www.aa.com.tr/en/world/morning-briefing-dec-8-2026/4151315" }, { label: "AfD Vote Falls Short; Hormuz Tensions: world news, December 8, 2026 — One Turn", url: "https://oneturn.news/day/2026-12-08/" }] },
      japan: { char: "流", reason: "「流」は「ながれる」「外へ流れ出る」を意味する漢字である。この日、雑貨店「3COINS」などを展開するパルグループは、公式通販サイト「PAL CLOSET」への不正アクセスにより、会員情報約960万件が外部へ流出したと発表した。氏名や住所、メールアドレスのほか、約408万件の注文情報も含まれ、退会した会員の情報も対象だった。クレジットカード情報は含まれていないという。前日には西武ホールディングスが約286万人分の個人情報の漏えいを発表したばかりで、大規模な情報の「流出」が二日続けて明らかになった一日を、この一字に象徴する。", sources: [{ label: "「3COINS」のパル、会員情報960万件漏洩　不正アクセスで - 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUF085WQ0Y6A201C2000000/" }, { label: "「3COINS」などのECサイト　会員情報約960万件が流出（2026年12月8日掲載）｜日テレNEWS NNN", url: "https://news.ntv.co.jp/category/economy/15ead16f66104fb29f76546764906e12" }] },
      mine: { char: "見" },
      physical: { image: "2026-12-08.png" }
    }
  },
  {
    date: "2026-12-09",
    slots: {
      world: { char: "塔", reason: "「塔」は「高くそびえる建物」を意味する漢字である。この日未明、イエメンのフーシ派が発射した飛翔体が、サウジアラビアの首都リヤドのランドマーク、キングダム・タワーに命中し、サウジ人7人と外国人居住者6人の計13人が負傷した。99階建て・高さ約302メートル、逆アーチのスカイブリッジで知られるこの塔は、サウジの繁栄の象徴ともいえる建物で、フーシ派は事前に避難を呼びかけ「正当な標的」としていた。首都の空にそびえる「塔」が狙われ、傷ついた一日を、この一字に象徴する。", sources: [{ label: "Houthi Attack on Riyadh's Kingdom Tower Leaves 13 Injured, Sparks Regional Tensions — Gulf News", url: "https://gulfnews.com/amp/story/world%2Fgulf%2Fsaudi%2Fsaudi-arabia-houthi-attack-damages-riyadhs-kingdom-tower-13-injured-1.500776422" }, { label: "Houthi missile attack on Riyadh's Kingdom Tower in Saudi Arabia injures 13 — Al Jazeera", url: "https://www.aljazeera.com/news/2026/12/9/houthi-strike-on-riyadhs-kingdom-tower-injures-13-damages-site" }] },
      japan: { char: "障", reason: "「障」は「さまたげる」「つかえる」を意味する漢字である。この日昼すぎ、日本航空と全日本空輸が利用するスペイン・アマデウス社のシステムに不具合が生じ、羽田など国内の空港で保安検査場や搭乗口の端末が使えなくなった。職員が手作業で対応にあたったが、日本航空では国内線116便が欠航し、約1万4000人に影響が出た。システムは夕方までに復旧したが、夜の便まで欠航が続いた。原因はシステムの設定変更に伴う不具合で、サイバー攻撃ではないとされた。一つの仕組みの不具合が、空の足を広く「障」げた一日を、この一字に象徴する。", sources: [{ label: "世界で空港システム障害、サイバー攻撃は否定 JAL国内線100便超欠航 — 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUC0959M0Z01C26A2000000/" }, { label: "JAL・ANAシステム障害から復旧 国内の複数空港で発生 原因は“サイバー攻撃ではない” — 日テレNEWS NNN", url: "https://news.ntv.co.jp/category/society/26edd47c82104dfab824c12a0cf06d75" }] },
      mine: { char: "改" },
      physical: { image: "2026-12-09.png" }
    }
  },
  {
    date: "2026-12-10",
    slots: {
      world: { char: "法", reason: "「法」は、決まりや規範、物事の筋道を意味する漢字である。この日、ノルウェーの首都オスロでノーベル平和賞授賞式が開かれ、国際刑事裁判所の元裁判官で元国連人権高等弁務官のナバネセム・ピレイ氏が受賞した。ピレイ氏は演説で、国際法が露骨に無視され、戦争犯罪や集団殺害が処罰されることなく横行している現状に危機感を示した。選考側は同氏を「国際法の偉大な守護者」と評価し、法の支配を紛争を非暴力的に解決する体制の基盤と位置づけた。力による現状変更が問われる世界で、「法」を守ることの重みが改めて示された一日を、この一字に象徴する。", sources: [{ label: "ピレイ氏にノーベル平和賞授与　「国際法無視」を危惧 — 山形新聞", url: "https://www.yamagata-np.jp/news_core/index_pr.php?kate=Main&no=2026121001003169" }, { label: "Nobel Peace Prize laureate Pillay says living through apartheid taught her change is possible — Reuters", url: "https://www.reuters.com/world/nobel-peace-prize-laureate-pillay-says-living-through-apartheid-taught-her-2026-12-10/" }] },
      japan: { char: "凍", reason: "「凍」は、水が冷えて固まり、動きが止まることを意味する漢字である。この日、中部電力は浜岡原発の耐震データ不正を巡り、原子力規制委員会の暫定評価に意見陳述をしないと回答し、不正の深刻度を最悪とする評価が確定した。同社は再稼働審査で、想定する地震の揺れを小さく見せようとデータを操作していたとされ、規制委は体制改善が認められるまで追加検査を行い、その間は再稼働審査を凍結する方針を示した。安全の土台である数字への信頼が凍りつき、再稼働への道筋も止まった一日を、この一字に象徴する。", sources: [{ label: "中部電、規制委に意見せず　浜岡原発の耐震データ不正「最悪」評価が確定 — 産経ニュース", url: "https://www.sankei.com/article/20261210-BI4J5GXH6RMABAAQLOFRWTN2FQ/" }, { label: "浜岡審査凍結へ　再稼働の「時間」あるか — 中日新聞Web", url: "https://www.chunichi.co.jp/article/1351391" }] },
      mine: { char: "拙" },
      physical: { image: "2026-12-10.png" }
    }
  },
  {
    date: "2026-12-11",
    slots: {
      world: { char: "幕", reason: "「幕」は、舞台と客席を隔て、開閉によって場面の始まりと終わりを示す布を意味する漢字である。この日未明（日本時間）、イスラエル国会はアイゼンコット元軍参謀総長を首相とする新連立政権を賛成58、反対50で承認し、通算19年を超えて首相を務めたネタニヤフ氏が退陣した。政権交代は2022年12月以来4年ぶりで、新政権は過半数に届かない少数与党として発足した。中東情勢を長く動かしてきた一つの時代に「幕」が下り、新たな場面が始まった一日を、この一字に象徴する。", sources: [{ label: "イスラエル議会、アイゼンコット新政権を承認 ネタニヤフ長期政権に幕 — ロイター", url: "https://www.reuters.com/jp/world/security/7GCT4NUJRBIWRCKSARY7P6GXR4-2026-12-10/" }, { label: "イスラエル新政権承認でネタニヤフ氏退陣 4年ぶりに政権交代（毎日新聞）", url: "https://news.yahoo.co.jp/articles/09fc4eb0572388af2772278c6948e87b5fd17e2f" }] },
      japan: { char: "賠", reason: "「賠」は、損害を償うことを意味する漢字である。この日、名古屋地裁は、2021年に名古屋出入国在留管理局の施設で収容中に死亡したスリランカ人女性ウィシュマ・サンダマリさんの遺族が国に損害賠償を求めた訴訟で、入管側が必要な医療措置を怠り、死亡との因果関係が認められるとして、国に約2635万円の賠償を命じた。適切な医療対応があれば生存していた可能性が高いとされた。失われた命は戻らないなか、国の責任が「賠償」という形で示された一日を、この一字に象徴する。", sources: [{ label: "ウィシュマさんめぐり国に賠償命令 医師対応と死亡に因果関係 地裁 — 朝日新聞", url: "https://www.asahi.com/articles/ASVD94FDPVD9OIPE003M.html?iref=comtop_7_01" }, { label: "ウィシュマさん入管死、国に責任＝必要な医療措置怠り死亡―2600万円賠償命令・名古屋地裁 — nippon.com", url: "https://www.nippon.com/ja/articles/print/58784" }] },
      mine: { char: "試" },
      physical: { image: "2026-12-11.png" }
    }
  },
  {
    date: "2026-12-12",
    slots: {
      world: { char: "休", reason: "「休」は、動きを止めて休むことを意味する漢字である。この日、トランプ米大統領は、プーチン露大統領が年末年始（12月31日〜1月2日）と正教会のクリスマス（1月6日〜8日）の二つの期間、ウクライナでの戦闘を休止することに同意したと発表した。12月24日〜26日の休止も両国で検討されているという。あわせて、ロシアとウクライナ双方から1702人ずつ、計3404人の捕虜交換の手続きが整ったことも明らかにされた。同じ頃、ウクライナ南東部ではバスへの攻撃で少なくとも25人が亡くなったと伝えられ、戦闘そのものは続いていた。年末年始にだけ訪れるはずの短い「休み」が、なお遠い和平の手前で約束された一日を、この一字に象徴する。", sources: [{ label: "Trump says Putin agreed to Ukraine holiday ceasefires, prisoner swap — CNA", url: "https://www.channelnewsasia.com/world/trump-putin-russia-ukraine-ceasefire-holiday-prisoner-swap-6711246" }, { label: "Russian bus strikes kill 25 in Ukraine, as holiday truce takes shape — Gulf News", url: "https://gulfnews.com/world/europe/russian-bus-strikes-kill-25-in-ukraine-as-holiday-truce-takes-shape-1.500780444" }] },
      japan: { char: "延", reason: "「延」は、期限をのばし、先へ延ばすことを意味する漢字である。この日は臨時国会の当初の会期末だったが、会期は23日まで11日間延長された。前日の11日、飲食料品の消費税率を2年間1％に引き下げる消費税減税関連法案が参院特別委員会で反対多数により否決され、与党は14日の参院本会議で「逆転可決」を目指すことになった。衆院比例代表の定数削減法案の成立も、延長された会期に委ねられた。決着の期限が先へ「延び」、会期末のはずの日が新たな攻防の始まりとなった一日を、この一字に象徴する。", sources: [{ label: "国会、23日まで延長＝消費減税、参院委で否決 — nippon.com", url: "http://www.nippon.com/ja/articles/print/58771" }, { label: "消費税減税 参院委で否決 与党本会議で「逆転可決」狙う — FNNプライムオンライン", url: "https://www.fnn.jp/articles/-/1170169" }] },
      mine: { char: "合" },
      physical: { image: "2026-12-12.png" }
    }
  },
  {
    date: "2026-12-13",
    slots: {
      world: { char: "爆", reason: "「爆」は、火薬などが急激に破裂し、大きな音と衝撃を放つことを意味する漢字である。セルビアの首都ベオグラード近郊バリッチにある防衛産業工場で前日未明に連続爆発が起き、この日、死者は13人に増え、負傷者は1772人に上ったと伝えられた。セルビアではこの日から3日間の服喪が始まり、組織犯罪担当の検察が警察や軍などとともに原因を調べている。住宅をなぎ倒した「爆」の衝撃が、哀悼の一日へと続いたことを、この一字に象徴する。", sources: [{ label: "‘As if an atomic bomb had hit’: Serbian explosives factory blasts — CNN", url: "https://www.cnn.com/2026/12/12/europe/serbia-explosives-factory-intl?cid=external-feeds_iluminar_meta" }, { label: "Serbia mourns 11 killed in explosives factory blasts — Kuwait Times", url: "https://kuwaittimes.com/article/55444/world/serbia-mourns-11-killed-in-explosives-factory-blasts/amp/" }] },
      japan: { char: "停", reason: "「停」は、動きを止める、とどまることを意味する漢字である。この日、全日本空輸は一部システムで不正アクセスの試みを検知したとして、約4700万人の会員を抱えるANAマイレージクラブの会員向けサービスを予防的に一時停止していると発表した。特典航空券の予約やマイルの積算などに影響が出たほか、ANAカーゴも国内の全空港で貨物の受け付けを停止し、宅配便の遅れも見込まれた。現時点で情報漏えいは確認されていないという。空の便そのものは飛び続けながら、その周りの仕組みが「停」まった一日を、この一字に象徴する。", sources: [{ label: "ANAマイレージクラブサービスが停止　不正アクセス検知で予防措置　会員4700万人 — 産経ニュース", url: "https://www.sankei.com/article/20261213-ECMTMTMA4NOPVOTVV7X45KE4XE/?obOrigUrl=true" }, { label: "ANA、不正アクセス試み検知で一部サービス停止　情報漏洩の有無調査 — 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUC1302U0T11C26A2000000/" }] },
      mine: { char: "転" },
      physical: { image: "2026-12-13.png" }
    }
  },
  {
    date: "2026-12-14",
    slots: {
      world: { char: "震", reason: "「震」は、大地がふるえ、ゆれることを意味する漢字である。この日未明、中国北西部の甘粛省白銀市会寧県でマグニチュード5.8（中国側発表）の地震が発生し、震源の深さは約10キロと浅かった。甘粛省で59人、隣接する寧夏回族自治区で2人の計61人が亡くなり、負傷者は121人に上った。甘粛省では6300棟を超える住宅が損壊・倒壊し、雪の残る寒さのなかで救助活動が続いた。規模だけでは測れない揺れが、農村の暮らしを大きく崩した一日を、この一字に象徴する。", sources: [{ label: "Earthquake in northwest China kills at least 61 people — Al Jazeera", url: "https://www.aljazeera.com/news/2026/12/14/earthquake-in-northwest-china-kills-at-least-39?traffic_source=rss" }, { label: "Magnitude 5.8 quake in northwest China kills at least 61 — NHK WORLD-JAPAN", url: "https://www3.nhk.or.jp/nhkworld/news/20261214de91386/" }] },
      japan: { char: "逆", reason: "「逆」は、流れにさからい、反対向きになることを意味する漢字である。この日、飲食料品の消費税率を2027年4月から2年間、8％から1％に引き下げる消費税減税関連法が参院本会議で賛成126票、反対117票で可決、成立した。法案は11日の参院特別委員会で否決されており、委員会で否決された政府提出法案が本会議で可決される「逆転可決」は1979年以来47年ぶりとなった。1989年の消費税導入後、税率の引き下げも初めてである。否決から一転して成立へ「逆」転した一日を、この一字に象徴する。", sources: [{ label: "消費税減税法が成立、2年限定で食品1%に — 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUA141E60U6A211C2000000/" }, { label: "消費税減税法が成立＝初の引き下げ、来年４月に食品１％―参院４７年ぶり「逆転可決」 — nippon.com", url: "https://www.nippon.com/ja/articles/-/58876" }] },
      mine: { char: "縮" },
      physical: { image: "2026-12-14.png" }
    }
  },
  {
    date: "2026-12-15",
    slots: {
      world: { char: "分", reason: "「分」は、わけること、分かれることを意味する漢字である。米フロリダ州で開かれているG20首脳会議では、ビデオ参加したロシアのプーチン大統領がウクライナへの侵攻を否定し、欧州の首脳らが戦争を終わらせる責任はプーチン氏にあると反発した。ウクライナのゼレンスキー大統領は招かれず、貿易や人工知能の規制をめぐっても首脳間の隔たりが目立った。一方、トランプ米大統領はクリスマス期間の停戦追加やインド、ベトナムとの貿易合意を発表した。同じ会議に集いながら立場が「分」かれた一日を、この一字に象徴する。", sources: [{ label: "Western leaders denounce Putin over Ukraine at Trump's G20 — BusinessWorld Online", url: "https://bworldonline.com/world/2026/12/15/801076/western-leaders-denounce-putin-over-ukraine-at-trumps-g20/" }, { label: "G20 updates: Russia-Ukraine war dominates first day; US, India sign deal — Al Jazeera", url: "https://www.aljazeera.com/news/liveblog/2026/12/14/live-trump-hosts-world-leaders-near-miami-for-g20-summit?update=5245062" }] },
      japan: { char: "核", reason: "「核」は、物事の中心にあるもの、また原子核を意味する漢字である。この日、自民党と日本維新の会は安全保障関連3文書の改定に向けた実務者協議を開いたが、非核三原則の「堅持」を明記した政府案と、原子力潜水艦の導入をめぐる記述で折り合わなかった。政府は原潜の導入について検討し、速やかに結論を得るとする修正案を示し、維新側は「持ち込ませず」の見直しに関する現実的検討や導入期限の明示を求めた。政府が目指す18日の閣議決定がずれ込む可能性も出てきた。戦後日本の歩みを支えた「核」をめぐる原則と、新たな動力としての核が、同じ協議の卓で問われた一日を、この一字に象徴する。", sources: [{ label: "非核三原則「堅持」に維新異論＝与党、原潜導入でも温度差 — nippon.com", url: "https://www.nippon.com/ja/articles/-/58975" }, { label: "政府、与党に原潜巡り修正案提示　安保3文書「導入速やかに結論」 — 山陽新聞デジタル", url: "https://www.sanyonews.jp/article/2038572" }] },
      mine: { char: "任" },
      physical: { image: "2026-12-15.png" }
    }
  },
  {
    date: "2026-12-16",
    slots: {
      world: { char: "帰", reason: "「帰」は、もとの場所へ戻ること、家へ帰ることを意味する漢字である。ロシアとウクライナは前日、ベラルーシとウクライナの国境地帯で500人ずつの捕虜交換を実施し、この日も交換が続いた。米国のウィットコフ特使とクシュナー氏がベラルーシに到着して立ち会い、双方1702人ずつ、計3404人の交換は、2022年2月の侵攻開始以降で最大規模となる見通しである。解放されたウクライナ兵のなかには、侵攻直後から拘束されていた人もいた。一方、首都キーウへのミサイル攻撃では少なくとも7人が亡くなったと伝えられた。戦争が続くなかで、長く離れていた人々が家族のもとへ「帰る」一日を、この一字に象徴する。", sources: [{ label: "Witkoff and Kushner arrive in Belarus amid major prisoner swap between Russia and Ukraine — CNN", url: "https://www.cnn.com/2026/12/15/europe/russia-ukraine-prisoner-swap-intl?cid=external-feeds_iluminar_meta" }, { label: "ロシアとウクライナが捕虜交換 ベラルーシ国境で各500人、継続なら過去最大規模に — 産経ニュース", url: "https://www.sankei.com/article/20261216-WIKXCDFZ35ON5A3SV4JTHJG2UQ/" }] },
      japan: { char: "希", reason: "「希」は、まれであること、また望むことを意味する漢字である。この日、高市早苗首相は、南鳥島沖の海底にあるレアアース（希土類）について、2031年から商用利用が可能な形での生産開始を目指すと表明した。商用生産の開始時期が明示されたのは初めてで、政府は2027年度からの5年間で3000億円規模を投じ、レアアースを含む泥の採取に使う専用船の導入や港湾施設の整備を進める方向で調整している。首相は「重要鉱物の安定確保に向けて大きな一歩を踏み出した」と強調した。遠い海の底に眠る「希」少な資源を、自らの手で掘り起こそうとする一日を、この一字に象徴する。", sources: [{ label: "南鳥島のレアアース開発、31年から商用利用可能な生産開始目指す＝高市首相 — ロイター", url: "https://www.reuters.com/jp/markets/commodities/UURAFG6JBJPFLM7V56U5JZO43A-2026-12-16/" }, { label: "首相、31年に商用生産目標 南鳥島沖レアアース — 産経ニュース", url: "https://www.sankei.com/article/20261216-EAEWKOFYIFKM5C4D7ZPF4SIFIA/" }] },
      mine: { char: "寄" },
      physical: { image: "2026-12-16.png" }
    }
  },
  {
    date: "2026-12-17",
    slots: {
      world: { char: "拒", reason: "「拒」は、受け入れずに退けることを意味する漢字である。この日、トランプ米大統領は、エプスタイン元被告をめぐる司法省の記録の追加公開を迫る法案「エプスタイン・ファイル透明性法2」に拒否権を行使した。法案は下院で419対4、上院では全会一致で可決されており、署名がなくても成立する期限の直前だった。大統領は法案を違憲だとし、被害者や証人の保護を理由に挙げた。議会は両院で3分の2以上の賛成による再可決を目指す構えで、閉ざされてきた記録を開くかどうかをめぐる攻防はなお続く。ほぼ全会一致の意思が、一つの「拒」によって押し戻された一日を、この一字に象徴する。", sources: [{ label: "Trump vetoes new Epstein files bill, setting up override vote Thursday — CNN", url: "https://www.cnn.com/2026/12/16/politics/new-epstein-files-bill-law-trump?cid=external-feeds_iluminar_meta" }, { label: "Trump vetoes new Bill requiring release of Epstein files — CNA", url: "https://www.channelnewsasia.com/world/donald-trump-veto-jeffrey-epstein-files-release-bill-6722316" }] },
      japan: { char: "承", reason: "「承」は、引き受けること、相手の意を受け入れて了承することを意味する漢字である。この日、自民党と日本維新の会は実務者協議で、安全保障関連3文書の改定に向けた政府案を了承した。非核三原則は「堅持する」と記し、「持ち込ませず」の例外明記は見送られた。一方、原子力潜水艦の導入については、2027年度をめどに結論を得ると期限が明示された。政府は18日に3文書を閣議決定する方針である。主張の隔たりを歩み寄りで埋め、互いに案を「承」けた一日を、この一字に象徴する。", sources: [{ label: "核の持ち込み例外明記見送り、安保3文書　原潜導入「27年度に結論」 — 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUA088QU0Y6A201C2000000/" }, { label: "原潜可否は9年度めど結論　「米国の拡大抑止不可欠」記述　安保3文書、18日閣議決定 — 産経ニュース", url: "https://www.sankei.com/article/20261217-4LCZMPNURVIAJHDPCEV6MTUKNU/?outputType=asynd-theme_defence-and-security" }] },
      mine: { char: "交" },
      physical: { image: "2026-12-17.png" }
    }
  }  ,
  {
    date: "2026-12-18",
    slots: {
      world: { char: "覆", reason: "「覆」は、ひっくり返すこと、覆すことを意味する漢字である。前日にトランプ米大統領が拒否権を行使した、エプスタイン元被告をめぐる司法省の記録の追加公開を迫る法案「エプスタイン・ファイル透明性法2」について、この日、米議会は下院415対5、上院98対1で拒否権を覆す再可決を行い、法案は成立した。大統領の所属政党が多数を占める議会による再可決は、トランプ氏の2期目で初めてである。被害者や州司法長官、議員が、公開されなかった記録の開示を裁判所に求められる仕組みが、署名なしに法律となった。一つの拒否が、ほぼ全会一致の意思によって「覆」された一日を、この一字に象徴する。", sources: [{ label: "Congress votes to override Trump veto of Epstein files bill in major act of defiance — CNN", url: "https://www.cnn.com/2026/12/17/politics/veto-override-trump-epstein-bill?cid=external-feeds_iluminar_meta" }, { label: "US Congress overrides Trump's Epstein files veto in 98-1 Senate vote — CNBC TV18", url: "https://www.cnbctv18.com/world/us-congress-overrides-trumps-epstein-files-veto-in-98-1-senate-vote-20056794.htm" }] },
      japan: { char: "決", reason: "「決」は、決めること、物事に決着をつけることを意味する漢字である。この日、政府は新たな国家安全保障戦略など安保関連3文書を閣議決定した。非核三原則は政策上の方針として堅持するとし、原子力潜水艦の導入については2027年度中をめどに結論を得ると明記した。2027年度から5年間の防衛費総額は約66兆3000億円と、現行計画の約1.5倍になる。一方、日本銀行は金融政策決定会合で政策金利を1.25％程度から1.5％程度へ引き上げることを7対2で決めた。年間3回の利上げは1989年以来37年ぶりで、1.5％は1995年以来約31年ぶりの高水準である。国の守り方とお金の値段、二つの大きな「決」が同じ日に下された一日を、この一字に象徴する。", sources: [{ label: "政府、改定安保3文書を決定　新しい戦い方へ、防衛力を変革　原潜導入「9年度中結論」 — 産経ニュース", url: "https://www.sankei.com/article/20261218-G2PQVSQDA5NARM5S7CGJX4DOSA/?outputType=asynd-theme_defence-and-security" }, { label: "安保3文書を閣議決定、総合的な抑止力・対処力を強化　原潜27年度めど結論 — ロイター", url: "https://www.reuters.com/jp/world/japan/O5QUPZJEPJJ5ZHC2NLOPIH2XF4-2026-12-18/" }, { label: "日銀、１．５％に利上げ＝物価上振れ注視、「為替は重要要因」―３７年ぶり年３回・決定会合 — nippon.com", url: "https://www.nippon.com/ja/articles/-/59162" }] },
      mine: { char: "分" },
      physical: { image: "2026-12-18.png" }
    }
  },
  {
    date: "2026-12-19",
    slots: {
      world: { char: "協", reason: "「協」は、力を合わせること、協力することを意味する漢字である。この日、中国・上海で世界人工知能協力機構（WAICO）の理事会全体会議が開かれ、理事会の手続き規則など内部の規則が採択され、初代事務総長が任命されて、機構は実質的な運用の段階に入った。出席した中国の王毅外相は、WAICOが人工知能の分野で設立された初の政府間国際機関だとし、無秩序なAI開発や競争への警戒と、国際的な安全策の強化を呼びかけた。上海を拠点とするこの機構は今年7月に創設メンバー38か国で設立されたと伝えられている。AIをめぐる技術覇権の競争が激しくなるなか、そのルールを国同士の「協」力で作ろうとする動きが本格的に動き始めた一日を、この一字に象徴する。", sources: [{ label: "World AI Cooperation Organization enters new phase of substantive operation — Xinhua", url: "https://english.news.cn/20261219/8c2cd948f2f4474781e727424aa20aea/c.html" }, { label: "China's Wang Yi seeks global safeguards against unchecked AI development — Business Standard", url: "https://www.business-standard.com/world-news/china-s-wang-yi-seeks-global-safeguards-against-unchecked-ai-development-126121900615_1.html" }] },
      japan: { char: "備", reason: "「備」は、あらかじめ用意すること、備えることを意味する漢字である。前日18日午後9時55分ごろ、北海道東方沖を震源とするマグニチュード7.4の地震があり、北海道別海町で最大震度5強を観測した。津波による被害の心配はなかったが、気象庁と防災庁はこの日午前0時15分、北海道から千葉県にかけての7道県182市町村を対象に「北海道・三陸沖後発地震注意情報」を発表した。今後1週間、25日午後10時まで、より大きな地震への警戒を呼びかけるもので、発表は2025年12月、2026年4月に続いて3度目である。一律の事前避難は求めず、家具の固定や非常持ち出し品の確認など日頃の備えの再確認と、社会経済活動の継続が呼びかけられた。日常を止めずに、来るかもしれない揺れに「備」える一日を、この一字に象徴する。", sources: [{ label: "北海道震度5強で後発地震注意情報、備えの再確認と「社会活動継続を」 — 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUD190A20Z11C26A2000000/" }, { label: "「北海道・三陸沖後発地震注意情報」最新情報まとめ(2026年12月19日) — 日本気象協会 tenki.jp", url: "https://tenki.jp/feature/bousai/2026/12/19/211.html" }] },
      mine: { char: "遊" },
      physical: { image: "2026-12-19.png" }
    }
  },
  {
    date: "2026-12-20",
    slots: {
      world: { char: "絶", reason: "「絶」は、つながっていたものが途絶えることを意味する漢字である。この日未明、米上院は約1兆ドル規模の国防権限法案の審議入りを56対42で退け、必要な60票に届かなかった。国防権限法は1961年以来65年連続で成立してきた、議会で最も確実に通る法案の一つとされてきた。民主党側はイランへの攻撃的軍事行動への制限を求めて反対し、上院はそのまま年内の会期を終えた。第二次世界大戦後ほぼ途切れなく続いてきた慣行が、初めて「絶」えた一日を、この一字に象徴する。", sources: [{ label: "Defense bill fails to advance despite a six-decade streak of passage in Congress — AP", url: "https://www.csi.com/news/world/story/0001/20261220/a05558a7b161da1850f05771858df0cc" }, { label: "In last-minute sprint before the holidays, Senate approves flurry of major bills — USA TODAY", url: "https://www.usatoday.com/story/news/politics/2026/12/20/senate-final-sprint-college-sports-health-care/93315634007/" }] },
      japan: { char: "笑", reason: "「笑」は、声を立てて笑うこと、笑いを意味する漢字である。この日、漫才日本一を決める「M-1グランプリ2026」の決勝が東京・六本木のテレビ朝日で行われた。史上最多1万2663組がエントリーし、敗者復活戦を勝ち上がったちゃんぴおんずを加えた10組が競った。最終決戦では豪快キャプテンが審査員9人から6票を集め、3票の真空ジェシカを振り切って22代目王者に輝いた。師走の夜、全国の茶の間が同じ漫才に「笑」った一日を、この一字に象徴する。", sources: [{ label: "【大会結果】「M-1グランプリ2026」22代目王者に輝いたのは豪快キャプテン！ — サンスポ", url: "https://www.sanspo.com/article/20261219-GTDBQCHCENBM3DOV7VXLDZEMYU/" }, { label: "2026速報　M-1の歴代王者一覧と過去の優勝者・決勝結果 — 朝日新聞", url: "https://www.asahi.com/articles/ASVDK0Q0CVDKULLI008M.html?iref=ogimage_rek" }] },
      mine: { char: "観" },
      physical: { image: "2026-12-20.png" }
    }
  }
  ,
  {
    date: "2026-12-21",
    slots: {
      world: { char: "断", reason: "「断」は、つながっていたものを断ち切ることを意味する漢字である。前日20日、ウクライナ軍はロシア本土と占領下のクリミア半島を結ぶクリミア橋（ケルチ橋）の鉄道部分を20回以上攻撃し、アーチや支柱、線路を損傷させたと発表した。道路部分は11月の攻撃で既に崩落しており、残っていた鉄道の通行もこの日まで止まったままとなった。ロシア側は200機を超えるドローンとミサイルによる攻撃だったとし、点検と復旧が終わるまで列車の運行を停止し、旅客はフェリーで運ぶとした。24日から26日のクリスマス停戦を控えるなか、半島と本土を結ぶ最後の固定した連絡路が「断」たれた一日を、この一字に象徴する。", sources: [{ label: "New Ukrainian strikes fully halt transport across Crimean Bridge, Kyiv says — Reuters", url: "https://www.reuters.com/world/europe/new-ukrainian-strikes-fully-halt-transport-across-crimean-bridge-kyiv-says-2026-12-20/" }, { label: "Ukraine Targets Crimea Bridge in Latest Drone and Missile Assault — Gulf News", url: "https://gulfnews.com/world/europe/ukraine-stages-new-attack-on-crimea-bridge-1.500790424" }] },
      japan: { char: "解", reason: "「解」は、結ばれていたものを解くこと、解かれることを意味する漢字である。この日午前9時、福島県双葉町の三字と羽鳥の2地区、計約113ヘクタールについて、東京電力福島第1原発事故に伴う避難指示が解除された。帰還を希望する住民の生活圏を国が除染する「特定帰還居住区域」での解除は初めてで、対象地区に住めるようになるのは事故から約15年9カ月ぶりである。2地区には51世帯146人が住民登録しているが、解除当日に帰還する住民はおらず、町面積の8割超では今も避難指示が続く。長い年月を経て一部の土地が「解」かれ、なお多くの土地が残された一日を、この一字に象徴する。", sources: [{ label: "帰還居住区域で初の避難解除　福島・双葉町、15年9カ月ぶり居住可能 — 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUF2110X0R21C26A2000000/" }, { label: "「特定帰還居住区域」で初の避難指示解除　福島・双葉町の一部 — FNNプライムオンライン", url: "https://www.fnn.jp/articles/-/1175622" }] },
      mine: { char: "画" },
      physical: { image: "2026-12-21.png" }
    }
  }
  ,
  {
    date: "2026-12-22",
    slots: {
      world: { char: "支", reason: "「支」は、支えること、つっかえて倒れないようにすることを意味する漢字である。この日、欧州委員会はウクライナ支援融資の下で、約98億2000万ユーロをウクライナへ支払った。内訳は防衛分野の第10回で最後の分割払い83億7000万ユーロと、2026年のマクロ金融支援の第3回で最後の分割払い14億5000万ユーロである。これにより、2026年に予定されていた450億ユーロのほぼ全額、447億ユーロ超が支払われた。防衛分はドローンや弾薬、防空・ミサイル防衛に充てられるとされた。戦争が続くなか、欧州が資金の面からウクライナを「支」え続ける姿勢を、年の最後の大きな支払いで示した一日を、この一字に象徴する。", sources: [{ label: "Commission disburses nearly €10 billion to Ukraine under the €90 billion Ukraine Support Loan — European Commission", url: "https://defence-industry-space.ec.europa.eu/commission-disburses-nearly-eur10-billion-ukraine-under-eur90-billion-ukraine-support-loan-2026-12-22_en" }, { label: "EU transfers nearly €10 billion to Ukraine — Reuters", url: "https://www.reuters.com/world/eu-transfers-nearly-10-billion-ukraine-2026-12-22/" }] },
      japan: { char: "漏", reason: "「漏」は、中のものが外へもれることを意味する漢字である。この日、古川俊治デジタル相は記者会見で、行政手続きサイト「マイナポータル」に関連するシステムが19日に不正アクセスを受け、自治体への電子申請や法人設立等ワンストップサービスなどを停止していると明らかにした。個人情報流出の有無や影響範囲は調査中で、復旧のめどは立っていない。同じ日、ココスジャパンは「ココスのテイクアウト」に関連する保管ファイルが不正アクセスを受け、計114万9405件の個人情報が閲覧された可能性が高いと発表した。行政の窓口でも身近な飲食店でも、預けた情報が外へ「漏」れる不安が重なった一日を、この一字に象徴する。", sources: [{ label: "マイナポータル、不正アクセスで一部停止　転居や法人設立手続きに影響 — 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUA222XP0S6A221C2000000/" }, { label: "「マイナポータル」一部機能を停止…申請などできない状態　不正アクセス受け　デジタル庁 — 日テレNEWS NNN", url: "https://news.ntv.co.jp/category/society/0956ea0ec85a49abab3b78c31790467f" }, { label: "ココスのテイクアウトで114万件超の個人情報閲覧か　6万件超はカード番号の一部も — ビジネス＋IT（Yahoo!ニュース）", url: "https://news.yahoo.co.jp/articles/9e7d902b058046e4369c5f47620178312ebaf1fa" }] },
      mine: { char: "応" },
      physical: { image: "2026-12-22.png" }
    }
  },
  {
    date: "2026-12-23",
    slots: {
      world: { char: "回", reason: "「回」は、まわること、もとの場所へ戻ることを意味する漢字である。日本時間この日未明、米スペースXの大型宇宙船スターシップの上段が、米テキサス州の発射拠点スターベースへ帰還し、発射塔の機械アームに捕捉された。前日に下段のブースターも同じ塔で回収されており、軌道へ到達したロケットの両段を一つの飛行で回収したのは史上初めてである。16回目の飛行試験では24基の衛星も軌道に投入され、船体とブースターはいずれも再飛行できる状態だとされた。使い捨てが当たり前だった宇宙への乗り物が、発射台へ「回」ってくる一日を、この一字に象徴する。", sources: [{ label: "SpaceX achieves first full recovery of Starship launch system in single flight — Xinhua", url: "https://english.news.cn/20261223/4e5d1d5069894c37978422110b7c9574/c.html" }, { label: "SpaceX recovered Starship and its booster together for the first time — TechCrunch", url: "https://techcrunch.com/2026/12/22/spacex-recovered-starship-and-its-booster-together-for-the-first-time/" }] },
      japan: { char: "削", reason: "「削」は、けずって減らすことを意味する漢字である。この日、衆議院の比例代表の定数を31削減することを柱とする改正公職選挙法が、参議院本会議で可決、成立した。衆院の総定数は465から434へ、比例代表は176から145へ減り、削減幅は戦後最大となる。小選挙区の定数は変えず、早ければ来年夏に施行され、それ以降の衆院選から適用される見通しである。多様な民意を拾いにくくなるという懸念も残るなか、国会の形そのものが「削」られた一日を、この一字に象徴する。", sources: [{ label: "戦後最大の衆院定数削減へ　「比例31減」法成立 — 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUA22AFW0S6A221C2000000/" }, { label: "衆院定数31減法が成立＝来年夏以降適用へ — nippon.com", url: "https://www.nippon.com/ja/articles/-/59421" }] },
      mine: { char: "甘" },
      physical: { image: "2026-12-23.png" }
    }
  }
  ,
  {
    date: "2026-12-24",
    slots: {
      world: { char: "延", reason: "「延」は、期限をのばし、先へ延ばすことを意味する漢字である。米国と中国は、関税に上限を設けた釜山での貿易合意を6か月延長し、2027年7月10日までとすることで合意した。一方、ロシアとウクライナのクリスマス停戦はこの日発効し、米国による監視の仕組みも始まったと伝えられた。ウクライナ側は、年末年始や正教会のクリスマスを含む休戦期間を越えて停戦を延ばす用意があると表明している。貿易の衝突も戦場の砲火も、解決ではなく期限の先送りによって束の間の静けさを得た。対立の終わりではなく、その「延」長が世界の中心にあった一日を、この一字に象徴する。", sources: [{ label: "US and China agree on 6-month extension of Busan trade pact — Reuters", url: "https://www.reuters.com/world/china/us-china-agree-6-month-extension-busan-trade-pact-2026-12-23/" }, { label: "US to monitor Christmas ceasefire in Ukraine, Kyiv says — Reuters", url: "https://www.reuters.com/world/europe/us-monitor-christmas-ceasefire-ukraine-kyiv-says-2026-12-24/" }, { label: "Ukraine ready to extend ceasefire past holidays, Zelenskiy tells Axios — Reuters", url: "https://www.reuters.com/world/europe/ukraine-ready-extend-ceasefire-past-holidays-zelenskiy-tells-axios-2026-12-23/" }] },
      japan: { char: "情", reason: "「情」は、物事のありさまや知らせ、人の心の動きを意味する漢字である。この日、中央教育審議会は次期学習指導要領の改定を文部科学相に答申した。生成AIの発展を踏まえ、小学校3年生以降の総合的な探究の時間に「情報の領域」を新設し、中学校には新教科「情報・技術科」を置いて、高校の情報科も内容を大幅に増やす。情報の真偽を見分けるメディアリテラシーの育成や生成AIの活用も、指導要領に初めて明記するよう求めた。次期指導要領は小学校で2030年度、中学校で2031年度から全面実施される見通しである。あふれる「情」報とどう向き合うかを、学校で学ぶ中心に据え直した一日を、この一字に象徴する。", sources: [{ label: "次期学習指導要領、中教審が改定を答申　情報教育を大幅拡充　柔軟な授業編成も可能に — 産経ニュース", url: "https://www.sankei.com/article/20261224-RURHSARUMJNFVMYIIUPUWOQKMY/?outputType=asynd" }, { label: "「情報教育」「多様な子どもへの対応」拡充　学習指導要領改訂を答申 — 日本経済新聞", url: "https://www.nikkei.com/article/DGXZQOUD166R80W6A211C2000000/" }, { label: "30年度以降の学校の教育内容、大枠固まる　指導要領にAIなど明記 — 朝日新聞", url: "https://www.asahi.com/articles/ASVDR1W2NVDRUTIL00TM.html?iref=ogimage_rek" }] },
      mine: { char: "待" },
      physical: { image: "2026-12-24.png" }
    }
  }
  ,
  {
    "date": "2026-12-25",
    "slots": {
      "world": {
        "char": "聖",
        "reason": "「聖」は、清らかで尊いこと、神聖なものを意味する漢字である。クリスマスのこの日、ローマ教皇レオ14世はサン・ピエトロ大聖堂でのミサと、バルコニーからの恒例のメッセージで、人工知能の進歩と世界各地の戦争に警鐘を鳴らした。技術の進歩が著しい一方で矛盾も多い時代には良心の目覚めが必要だとし、経済的利益や力の追求に人の命を従わせる傾向を批判した。ウクライナやガザ、スーダンで苦しむ子どもたちにも触れ、力の法ではなく法の力を信じる人々への連帯を呼びかけた。聖なる日に、人間であることの意味を問い直す声が世界へ届いた一日を、この一字に象徴する。",
        "sources": [
          {
            "label": "Pope Leo sounds alarm about AI in Christmas sermon — Reuters",
            "url": "https://www.reuters.com/world/europe/pope-leo-sounds-alarm-about-ai-christmas-sermon-2026-12-25/"
          },
          {
            "label": "Pope Leo’s Christmas message: ‘Wake-up call’ needed on AI — CNN",
            "url": "https://www.cnn.com/2026/12/25/world/pope-leo-christmas-message-ai-intl?cid=external-feeds_iluminar_meta"
          }
        ]
      },
      "japan": {
        "char": "膨",
        "reason": "「膨」は、ふくらむこと、大きくなることを意味する漢字である。この日、政府は2027年度予算案を閣議決定した。一般会計の歳出総額は151兆6587億円で、2026年度当初予算から約29兆円増え、3年連続で過去最大を更新した。防衛費や成長投資、社会保障費、国債の利払い費が押し上げ要因となった一方、税収は99兆7610億円と過去最高を見込み、新規国債発行は40兆円程度の目安に抑えた。あわせて2026年度第2次補正予算案14兆1055億円も決定され、合計は165兆円強に上る。国の支出が一段と「膨」らんだ一日を、この一字に象徴する。",
        "sources": [
          {
            "label": "過去最大151.6兆円、税収99.7兆円　来年度予算案を閣議決定 — 朝日新聞",
            "url": "https://www.asahi.com/articles/ASVDS5595VDSULFA026M.html?iref=ogimage_rek"
          },
          {
            "label": "政府予算案151.6兆円決定　27年度、過去最大の膨張　防衛・成長投資に重点 — 産経ニュース",
            "url": "https://www.sankei.com/article/20261225-SMDNPHRT75L5BMNOBJL7K44GWY/"
          }
        ]
      },
      "mine": {
        "char": "当"
      },
      "physical": {
        "image": "2026-12-25.png"
      }
    }
  },
{
  "date": "2026-12-26",
  "slots": {
    "world": {
      "char": "再",
      "reason": "「再」は、再び、もう一度を意味する漢字である。米国が仲介した48時間のクリスマス停戦が期限を迎えた約1時間後、ロシアの弾道ミサイルがウクライナの首都キーウを襲い、1人が亡くなり13人が負傷して病院に運ばれた。ウクライナ空軍は、弾道ミサイルとドローン73機による攻撃で、ドローン56機を撃墜したと発表した。年末年始に計画された三つの停戦のうち最初のものが終わった直後に、攻撃が「再」び始まった一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "Mayor says missiles struck Kyiv after Christmas ceasefire — Reuters",
          "url": "https://www.reuters.com/world/europe/mayor-says-missiles-struck-kyiv-after-christmas-ceasefire-2026-12-25/"
        },
        {
          "label": "Russian missile attack kills one in Ukraine after Christmas truce ends — Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/12/26/russian-missile-attack-hits-kyiv-after-christmas-truce-ends-says-mayor"
        }
      ]
    },
    "japan": {
      "char": "雪",
      "reason": "「雪」は、空から降る白い結晶を意味する漢字である。年末の帰省・行楽ラッシュが本格化したこの日、日本海側や北海道を中心に警報級の大雪や暴風雪に見舞われ、日本航空と全日本空輸を合わせて200便を超える欠航が出た。新千歳空港では、札幌と結ぶ列車の運休が相次ぎ乗客が滞留する恐れがあるとして、午後3時55分から午後8時まで到着便の受け入れを一時停止した。今年1月に同空港で計約9000人が滞留した教訓から導入された対策で、実施は初めてだった。師走の移動を「雪」が大きく左右した一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "新千歳空港、到着便受け入れを一時停止…ＪＲの列車大規模運休の教訓から初実施 — 読売新聞（Infoseekニュース）",
          "url": "https://news.infoseek.co.jp/article/yomiuri_20261226_gyt1t00242/"
        },
        {
          "label": "Heavy snow grounds more than 200 flights in Japan — The Straits Times",
          "url": "https://www.straitstimes.com/asia/east-asia/heavy-snow-grounds-more-than-100-flights-in-japan"
        },
        {
          "label": "Kyodo News Digest: Dec. 26 — Kyodo News",
          "url": "https://english.kyodonews.net/articles/-/95651"
        }
      ]
    },
    "mine": {
      "char": "言"
    },
    "physical": {
      "image": "2026-12-26.png"
    }
  }
},
{
  "date": "2026-12-27",
  "slots": {
    "world": {
      "char": "選",
      "reason": "「選」は、えらぶことを意味する漢字である。セルビアではこの日、前大統領の辞任を受けた大統領選挙の投票が行われた。10月の議会選挙で過半数を得た学生主導の運動が推すベオグラード大学の化学教授が有力とされる一方、長く政権を担ってきた前大統領の政党は投票をボイコットし、投票率は大きく下がると見られた。学生運動が政治の転換を制度へつなげられるかを問う「選」挙の一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "Serbia to choose a president in vote overshadowed by deadly munitions plant explosion — Moneycontrol",
          "url": "https://www.moneycontrol.com/world/serbia-to-choose-a-president-in-vote-overshadowed-by-deadly-munitions-plant-explosion-article-14111969.html"
        },
        {
          "label": "Serbia votes for new president as student movement seeks to cement political transition — Anadolu Agency",
          "url": "https://www.aa.com.tr/en/europe/serbia-votes-for-new-president-as-student-movement-seeks-to-cement-political-transition/4172149"
        }
      ]
    },
    "japan": {
      "char": "寒",
      "reason": "「寒」は、冷え込みの厳しさを意味する漢字である。強い寒気の影響で、この日朝は全国的に今季一番の冷え込みとなった。北海道・陸別町では最低気温マイナス32.1℃を観測し、12月としては観測史上最も低くなった。東京都心も今季初めて氷点下のマイナス1.0℃となり、冬日となった地点は全国で752地点に上った。日本海側では大雪も続き、年末の列島を「寒」さが覆った一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "今日27日朝は各地で今季一番の冷え込み　東京都心は今季初氷点下　日中も厳しい寒さ — 日本気象協会 tenki.jp",
          "url": "https://tenki.jp/forecaster/deskpart/2026/12/27/41791.html"
        },
        {
          "label": "強烈寒波 各地で積雪急増　東京都心は今季初の冬日 — khb東日本放送",
          "url": "https://www.khb-tv.co.jp/news/17168255"
        },
        {
          "label": "日本海側を中心に大雪　あす朝も路面凍結に注意 — FNNプライムオンライン",
          "url": "https://www.fnn.jp/articles/-/1179796"
        }
      ]
    },
    "mine": {
      "char": "送"
    },
    "physical": {
      "image": "2026-12-27.png"
    }
  }
},
{
  "date": "2026-12-28",
  "slots": {
    "world": {
      "char": "撃",
      "reason": "「撃」は、打つこと、攻撃することを意味する漢字である。この日、トランプ米大統領は、米軍がキューバの首都ハバナの軍事施設と海軍造船所を精密攻撃し、攻撃用ドローンやミサイルの計画を排除したと発表した。米側はF-35戦闘機による攻撃で、追加の攻撃は予定していないとした。一方、キューバ側は不当な侵略行為で国際法違反だと非難し、施設が損傷して1人が負傷したと伝えた。長く圧力をかけられてきた島国への「撃」が、世界の注目を集めた一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "US strikes on Cuba: What we know so far — Reuters",
          "url": "https://www.reuters.com/world/americas/us-strikes-cuba-what-we-know-so-far-2026-12-28/"
        },
        {
          "label": "Trump says US military launched precision strike against Cuba — CNA",
          "url": "https://www.channelnewsasia.com/world/trump-us-military-strike-cuba-6739266"
        }
      ]
    },
    "japan": {
      "char": "刑",
      "reason": "「刑」は、罪に対する罰、とくに刑罰を意味する漢字である。この日朝、法務省は、2016年に神奈川県相模原市の障害者施設「津久井やまゆり園」で入所者19人を殺害し26人に重軽傷を負わせた植松聖死刑囚ら2人の死刑を執行した。事件から10年、死刑確定からも約6年が過ぎ、今年11月には3度目の再審請求が申し立てられていた。山下法相は、慎重な検討を重ねた上で執行命令を出したと説明した。失われた命と残された問いを抱えたまま、「刑」が執行された一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "津久井やまゆり園45人殺傷事件の植松聖死刑囚（36）ら2人の死刑を執行　高市政権下では8月以来2度目｜FNNプライムオンライン",
          "url": "https://www.fnn.jp/articles/-/1179998"
        },
        {
          "label": "植松聖死刑囚の死刑を執行　津久井やまゆり園、障害者ら45人殺傷｜Infoseekニュース",
          "url": "https://news.infoseek.co.jp/article/mainichi_20261228k0000m040032000c/"
        }
      ]
    },
    "mine": {
      "char": "湯"
    },
    "physical": {
      "image": "2026-12-28.png"
    }
  }
},
{
  "date": "2026-12-29",
  "slots": {
    "world": {
      "char": "断",
      "reason": "「断」は、断ち切ること、関係を絶つことを意味する漢字である。前日に米軍の攻撃を受けたキューバは、米国との外交関係の断絶を宣言し、駐在する米外交官の国外退去を求めた。この日、世界の各地では攻撃に抗議するデモが行われ、国連安全保障理事会はキューバ情勢を巡る緊急会合を開くことを決めた。2015年に回復した両国の国交は再び断たれ、事態収拾に向けた協議の見通しも立っていない。長く対立してきた二つの国を結んでいた糸が「断」たれた一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "キューバ外相がアメリカとの外交断絶を発表　米外交官に国外退去求める — FNNプライムオンライン",
          "url": "https://www.fnn.jp/articles/-/1180396"
        },
        {
          "label": "米キューバ、国交断絶　事態収拾の協議難航も — 沖縄タイムス＋プラス（共同通信）",
          "url": "https://www.okinawatimes.co.jp/articles/-/1999043"
        }
      ]
    },
    "japan": {
      "char": "集",
      "reason": "「集」は、人や物が集まることを意味する漢字である。この日、東京ビッグサイトでは日本最大の同人誌即売会「コミックマーケット109」が始まり、コロナ禍後初めてとなる3日間開催で、初日には14万人が来場し、3日間で45万人の来場が見込まれた。同じ日、東海道新幹線の下りは年末年始の帰省ラッシュの混雑ピークを迎え、夕方までほぼ満席となった。故郷へ向かう人々と、好きなもののために集う人々。年末の日本各地に人が「集」まった一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "コミックマーケットに行列、コロナ前の水準に　流行後初の3日間開催（朝日新聞） — Yahoo!ニュース",
          "url": "https://news.yahoo.co.jp/articles/178b2f028fc0b3284dc1e4ad80855d343c0439b0"
        },
        {
          "label": "帰省ラッシュ本格化　東海道新幹線下りがきょうピーク — FNNプライムオンライン",
          "url": "https://www.fnn.jp/articles/-/1180724"
        }
      ]
    },
    "mine": {
      "char": "旅"
    },
    "physical": {
      "image": "2026-12-29.png"
    }
  }
},
{
  "date": "2026-12-30",
  "slots": {
    "world": {
      "char": "談",
      "reason": "「談」は、話し合うこと、相談・交渉を意味する漢字である。前日に米国との外交関係の断絶を宣言したキューバをめぐり、この日、トランプ米大統領は、ルビオ国務長官がキューバ側と「極めて良好な協議」を毎日、毎時間のように続けていると述べた。米国によるハバナの海軍造船所への攻撃を受け、世界各国からはさらなる軍事行動への警告が相次ぎ、国連安全保障理事会でも攻撃への批判が出た。断絶の宣言と、途切れない協議。力による圧力のただなかで「談」の糸だけが細く残された一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "Trump hails 'extremely good' Cuba talks as world warns against more strikes — CNA",
          "url": "https://www.channelnewsasia.com/world/united-states-cuba-trump-good-talks-strikes-6742406"
        },
        {
          "label": "Trump hails 'extremely good' Cuba talks as world warns against more strikes — DAWN",
          "url": "https://www.dawn.com/news/2054744"
        }
      ]
    },
    "japan": {
      "char": "納",
      "reason": "「納」は、納めること、締めくくって収めることを意味する漢字である。この日、東京証券取引所は2026年最後の取引となる大納会を迎え、日経平均株価は前日比304円65銭高の6万1060円46銭で取引を終えた。年末の終値として初めて6万円を超え、3年連続で最高値を更新し、年間の上げ幅1万720円98銭も過去最大となった。6月に7万2366円の史上最高値を付けた後はAIへの期待と不安で大きく揺れた一年だった。激しく動いた相場が、記録的な高値で一年を「納」めた一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "東証、3年連続で最高値更新　AI関連牽引で6月に7万2000円超えも年後半は失速 — 産経ニュース",
          "url": "https://www.sankei.com/article/20261230-7ZXYUMNMRZLQBAJD7J2MGOYPTY/?outputType=asynd"
        },
        {
          "label": "日経平均、年内最終日は6万1060円　年間1万円超上昇で過去最大（朝日新聞） — Yahoo!ニュース",
          "url": "https://news.yahoo.co.jp/articles/41926be965ee4cda04899d1cdda4a2098f33b1b8"
        }
      ]
    },
    "mine": {
      "char": "軸"
    },
    "physical": {
      "image": "2026-12-30.png"
    }
  }
},
{
  "date": "2026-12-31",
  "slots": {
    "world": {
      "char": "還",
      "reason": "「還」は、もとの場所へ戻ること、帰ってくることを意味する漢字である。この日、ロシアとウクライナは米国とアラブ首長国連邦の仲介で捕虜を各350人交換し、今週の交換は計1400人となった。12月15日以来の4回の交換で、ウクライナ側では計1702人が帰還したという。新年を挟む停戦は12月31日から1月2日までとされたが、双方が相手の違反を非難し合い、静かな年越しとはならなかった。戦争の終わりは見えないなかで、それでも多くの兵士が家族のもとへ「還る」一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "Russia accuses Ukraine of violating New Year truce as 700 POWs are exchanged — Reuters",
          "url": "https://www.reuters.com/world/europe/russia-accuses-ukraine-violating-new-year-truce-700-pows-are-exchanged-2026-12-31/"
        },
        {
          "label": "Russia-Ukraine ceasefire and prisoner exchange — The Straits Times",
          "url": "https://www.straitstimes.com/world/europe/russia-accuses-ukraine-of-violating-new-year-truce-as-700-pows-are-exchanged"
        }
      ]
    },
    "japan": {
      "char": "嵐",
      "reason": "「嵐」は、強く吹き荒れる風や、風雨・吹雪を意味する漢字である。大晦日のこの日、札幌管区気象台は、元日から2日にかけて北海道の広い範囲で「数年に一度の猛吹雪」になる可能性があるとして、不要不急の外出を控えるよう呼びかけた。見通しが全くきかなくなり、車が埋まるほどの吹きだまりができる恐れも指摘された。JR北海道は元日に少なくとも295本の運休を決めた。一年を静かに閉じるはずの大晦日に、新年早々の「嵐」への警戒が全国へ広がった一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "「外出控えて」 北海道で元日から暴風雪の恐れ、気象台が注意喚起 — 朝日新聞",
          "url": "https://www.asahi.com/articles/ASVD02Q6RVD0IIPE005M.html"
        },
        {
          "label": "道内は新年早々の大荒れ予想　道北では車両が埋まる恐れも　不要不急の外出は控えて — 日本気象協会 tenki.jp",
          "url": "https://tenki.jp/forecaster/kamanyan/2026/12/31/41845.html"
        }
      ]
    },
    "mine": {
      "char": "閉"
    },
    "physical": {
      "image": "2026-12-31.png"
    }
  }
},
{
  "date": "2027-01-01",
  "slots": {
    "world": {
      "char": "崩",
      "reason": "「崩」は、山や建物などが崩れ落ちることを意味する漢字である。インド側カシミールのヒマラヤ山中、グレーズ渓谷の村を12月27日に大規模な雪崩が襲い、家々が雪に埋もれて通信も途絶えた。被害が当局に伝わったのは数日後のことで、連邦大臣は少なくとも65人が死亡したと発表した。元日のこの日も、深い雪と厳しい寒さのなかで救助隊が生存者と遺体の捜索を続け、空軍のヘリコプターが危険な地域から81人を避難させた。正確な死者数はなお確定していない。新年の始まりに、雪に「崩」れた村の捜索が続いた一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "Deep snow, bad weather hamper rescue efforts at Indian Kashmir avalanche site — Reuters",
          "url": "https://www.reuters.com/business/environment/deep-snow-bad-weather-hamper-rescue-efforts-indian-kashmir-avalanche-site-2027-01-01/"
        },
        {
          "label": "Rescuers search for survivors after avalanche buries village in Kashmir, killing at least 65 — CNN",
          "url": "https://www.cnn.com/2027/01/01/asia/avalanche-kashmir-search-survivors-intl?cid=external-feeds_iluminar_meta"
        }
      ]
    },
    "japan": {
      "char": "雪",
      "reason": "「雪」は、空から降る白い結晶を意味する漢字である。元日のこの日、急速に発達する低気圧の影響で北海道は広い範囲で暴風雪となり、JR北海道は特急38本、快速エアポート61本、普通・快速201本の計300本の運休を決めた。札幌圏では終日、列車の本数を減らして運転し、終電も繰り上げられた。函館線や釧網線などでは区間によって終日運休となり、正月の移動は大きく乱れた。一年の始まりを静かに迎えるはずの元日に、北の大地では「雪」が暮らしと交通を覆った一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "【JR最新情報】特急など300本が運休 “暴風雪”で札幌圏は終日の間引き運転 ”エアポート”も対象で終電は繰り上げ…函館線の小樽～長万部間も見合わせ〈北海道〉 — FNNプライムオンライン",
          "url": "https://www.fnn.jp/articles/-/1181535"
        },
        {
          "label": "JR北海道、300本の運休を決定　暴風雪による荒天予想で（毎日新聞） — Infoseekニュース",
          "url": "https://news.infoseek.co.jp/article/mainichi_20270101k0000m040078000c/"
        }
      ]
    },
    "mine": {
      "char": "始"
    },
    "physical": {
      "image": null
    }
  }
},
{
  "date": "2027-01-02",
  "slots": {
    "world": {
      "char": "再",
      "reason": "「再」は、再び、もう一度を意味する漢字である。米国とイスラエルは元日にイランへの大規模な攻撃を再開し、2日にはフォルドゥとイスファハンの核施設が攻撃を受けたとイラン側が国際原子力機関（IAEA）に通知した。イランは地域各地へ報復攻撃を行い、数か月続いた「戦争でも平和でもない」状態は崩れた。新年の始まりに、止まっていたはずの戦火が「再」び燃え上がった一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "IAEA says Iran's Isfahan nuclear complex was hit in attacks — Reuters",
          "url": "https://www.reuters.com/world/middle-east/iaea-says-irans-isfahan-nuclear-complex-was-hit-attacks-2027-01-02/"
        },
        {
          "label": "With strikes on Cuba and Iran Trump looks past risks to his legacy — Reuters",
          "url": "https://www.reuters.com/world/us/with-strikes-cuba-iran-trump-looks-past-risks-his-legacy-2027-01-02/"
        }
      ]
    },
    "japan": {
      "char": "襷",
      "reason": "「襷」は、駅伝で走者が次の走者へ渡す布の帯を意味する漢字である。第103回箱根駅伝の往路では、早稲田大が5時間29分30秒で19年ぶり14度目の往路優勝を果たした。1区14位の出遅れから2区で13人抜きして首位に立ち、4位で受けた山登りの5区では工藤慎作選手が3人を抜いて逆転した。出雲、全日本に続く学生駅伝3冠へ王手をかけた。順位が目まぐるしく入れ替わるなか、「襷」がつながれて山を越えた一日を、この一字に象徴する。",
      "sources": [
        {
          "label": "早稲田大が19年ぶり往路優勝　2位中央大、3位国学院大　箱根駅伝 — 4years.（朝日新聞）",
          "url": "https://4years.asahi.com/article/17175979"
        },
        {
          "label": "箱根駅伝、早稲田大が19年ぶり往路優勝　山上り5区・工藤慎作で逆転 — 日本経済新聞",
          "url": "https://www.nikkei.com/article/DGXZQODH0202A0S7A100C2000000/"
        }
      ]
    },
    "mine": {
      "char": "歩"
    },
    "physical": {
      "image": null
    }
  }
}
];
