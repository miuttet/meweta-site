var GIGS = [
  { date: "2027-03-20", event: "TBA", venue: "", isTBA: true },
  { date: "2027-03-06", event: "TBA", isSand: true, venue: "", isTBA: true },
  { date: "2027-02-23", event: "TBA", venue: "KYOTO", isTBA: true },
  { date: "2027-02-19", event: "TBA", venue: "", isTBA: true },
  { date: "2027-02-11", event: "TBA", isCaress: true, venue: "", isTBA: true },
  {
    date: "2027-02-06",
    event: "What's the...",
    venue: "MOGRA",
    time: "14:00 - 20:00",
    artists: [
      { role: "DJ", names: "KAIRUI B2B cosgaso / gaburyu / muyu / Gyr0 / meweta / 湯煎白雪 / tim3_rqpse (.+ vs r_qt) / たりすまん" },
      { role: "VJ", names: "RakuLogic / hakru / Yajim." }
    ]
  },
  { date: "2027-02-05", event: "TBA", venue: "", isTBA: true },
  {
    date: "2027-01-22",
    event: "CARESS NAGOYA",
    isCaress: true,
    venue: "薬膳Bar SAKAE",
    time: "OPEN 22:00",
    artists: [
      { role: "DJ", names: "g E! / impéd ance (meweta+naco gotoh) / yusuke uchida / 宇宙チンチラ / 津田 / 〜離" }
    ]
  },
  {
    date: "2027-01-16",
    event: "Play to Play",
    venue: "namco TOKYO",
    time: "19:00 - 24:00",
    artists: [
      { role: "DJ", names: "142clawz (hirihiri + lilbesh ramko) / pìccolo × mionn / 雪まつり (meweta + 死没 + Telematic Visions) / HAPPYGROOV vs ボルト中学校 (144p + 嘘の名前 × パソコン教室 + rnihqru) / もたらしsazyの書 (ドラキーちゃん + ric3show3r × sazy + 叡智の書) / インセルボーイズ (神品密売サービス + ドラゴン + 石渡康汰 + らいあん) / spine bolt (dj final boss vs silver sword and HERO)" }
    ]
  },
  { date: "2027-01-10", event: "TBA", venue: "KYOTO", isTBA: true },
  {
    date: "2027-01-09",
    event: "yanari & 四不象",
    venue: "curly record",
    time: "OPEN 21:00",
    artists: [
      { role: "live", names: "Le Makeup / AON / しらはえ" },
      { role: "DJ", names: "meweta / Sakura Fantasma / harutaka / Frogmadedrug / ikumi ono / maca" }
    ]
  },
  {
    date: "2026-12-31",
    event: "WWW New Year Party 2026-27",
    venue: "渋谷WWW",
    time: "WWW X 21:00 - ??:?? / WWW・WWWβ 21:00 - 04:00",
    artists: [
      { role: "WWW X", names: "悪魔の沼 Akuma No Numa -108 BPM set- count down / DJ Mitsubishi / FELINE / Hue Ray / Minna-no-Kimochi / nano odorine / sabaotoha / Takumi Inamoto / YELLOWUHURU" },
      { role: "WWW X / VJ", names: "Kiyotaka Sumiyoshi" },
      { role: "WWW", names: "Laraaji [NY] -108 rings set- count down / Kaoru Inoue / vq -Happy Circle- (Carpas Wiño Klint + COLA REN + 角銅真実 with friends) / djmerrychristmas -new year set-" },
      { role: "WWWβ", names: "祝福の食品まつり a.k.a The Blessed foodman -音と水と光の楽園-" }
    ]
  },
  {
    date: "2026-12-27",
    event: "Y.E.P",
    venue: "LIVEHAUS Shimokitazawa",
    time: "OPEN / START 23:30",
    artists: [
      { role: "DJ", names: "anolis × meweta / DUCK / fvku(漂流音楽) / HALU(Tribal Connection) / rryu / Zeqoo" }
    ]
  },
  {
    date: "2026-12-11",
    event: "Cosmic Fantasy 3",
    venue: "文藝Barつづら",
    time: "18:00 - 23:00",
    artists: [
      { role: "DJ", names: "HARUKAS / meweta / tomad / あるか / 〜離 / ଳ?" },
      { role: "VJ", names: "Kei Masumoto" }
    ]
  },
  {
    date: "2026-12-10",
    event: "CARESS i",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 19:00",
    artists: [
      { role: "live", names: "brain node / pham foo" },
      { role: "DJ", names: "Mau Sniggler / maqui / Piso / meweta" }
    ]
  },
  {
    date: "2026-11-24",
    event: "reply × CARESS pre. \"CAN\"",
    isCaress: true,
    venue: "SPREAD",
    time: "19:00 - 23:30",
    artists: [
      { role: "live", names: "Karavi Roushi / djmerrychristmas" },
      { role: "DJ", names: "〜離 / chifu / meweta / Boys don't cry（DJ melody × DJ Slowlife）" }
    ]
  },
  {
    date: "2026-11-23",
    event: "ADDIFY vol.9",
    venue: "中野HeavySick Zero",
    time: "OPEN 18:00 / CLOSE 23:30",
    artists: [
      { role: "DJ", names: "Guchon / moge! / meweta / juliham / ADDIFY TEAM(ShoN, 多様な価値観, Madeinl)" }
    ]
  },
  {
    date: "2026-11-15",
    event: "Hyakunen No Kodoku 1st EP Release Party \"森に帰す\"",
    venue: "SPREAD",
    time: "OPEN 18:00",
    artists: [
      { role: "live", names: "百年の孤独 / RYOKO2000 / ジョンのサン" },
      { role: "DJ", names: "meweta" }
    ]
  },
  {
    date: "2026-11-10",
    event: "PIVOT",
    venue: "恵比寿BATICA",
    time: "OPEN 19:00",
    artists: [
      { role: "live", names: "ショウリュウ / retsu_swe / 陽太" },
      { role: "DJ", names: "iga / NordOst / meweta / halfye / TAI" }
    ]
  },
  {
    date: "2026-11-03",
    event: "曙光",
    venue: "ASAGAYA DRIFT",
    time: "16:00 - 23:00",
    artists: [
      { role: "live", names: "iga / Pu$h! / ラムファイター" },
      { role: "DJ", names: "Imkaka / meweta / netanoiyai / sol / YONEDA / 愛 / 存在" },
      { role: "VJ", names: "40kI" }
    ]
  },
  {
    date: "2026-10-30",
    event: "sand",
    isSand: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 22:30",
    artists: [
      { role: "DJ", names: "OGASHAKA / Telematic Visions / 春麗 / 夏至 / 死没 / meweta" }
    ]
  },
  {
    date: "2026-10-24",
    event: "seems",
    venue: "MUSIC BAR AKA",
    time: "22:00-",
    artists: [
      { role: "guest DJ", names: "meweta / Synism" },
      { role: "guest live", names: "Yousuke Fuyama" },
      { role: "DJ", names: "Esse AT / SHO HYT / TAKEO / yoshimasa" }
    ]
  },
  {
    date: "2026-10-22",
    event: "ผ้าอ้อม99999 × Marshall presents \"KEEP LIVE MUSIC ALIVE\"",
    venue: "SPREAD",
    time: "START 19:00",
    artists: [
      { role: "live", names: "ผ้าอ้อม99999 / safmusic / RewindFlash / 皆川溺集合体 / octopus nakamura" },
      { role: "DJ", names: "meweta / Xamd / ドラゴン" }
    ]
  },
  {
    date: "2026-10-15",
    event: "SINEWAVERS CLUB",
    venue: "ZEROTOKYO",
    time: "OPEN 23:00",
    artists: [
      { role: "RING / live", names: "64DX / ハンチング" },
      { role: "RING / DJ", names: "akii / andrew (TREKKIE TRAX) / meweta / S3R4PH" },
      { role: "RING / VJ", names: "CUE KITAZAWA" },
      { role: "R BAR / DJ", names: "バイレファンキかけ子 / Fetus / illequal / Kali Yuga / neneeedy / ryuu" },
      { role: "TERRACE / DJ", names: "DJ EYELASH / JORDAN / Whocaresmils / Stupid Kozo / Ta93" }
    ]
  },
  {
    date: "2026-10-08",
    event: "CARESS SHED",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 18:30",
    artists: [
      { role: "live", names: "half raw / 馬" },
      { role: "DJ", names: "kaolinite / PawPaw / 没 AkA NGS / meweta" },
      { role: "video", names: "森田瑛子" }
    ]
  },
  {
    date: "2026-10-03",
    event: "ラジオ",
    venue: "幡ヶ谷ニューマタンゴ",
    time: "21:00 - 5:00",
    artists: [
      { role: "DJ", names: "DJ melody / Layali / meweta / チャーハン" }
    ]
  },
  {
    date: "2026-10-02",
    event: "P.O.N.D. 2026 × tsuchifumazu \"Party\" - OPENING PARTY -",
    venue: "P BOX STND - SHIBUYA PARCO 10F",
    time: "OPEN 17:30 / START 18:00",
    artists: [
      { role: "act", names: "142clawz (hirihiri + lilbesh ramko) / Lilniina / meweta / mikina / There is a bus stop across the street, / 辻井くぬえ" }
    ]
  },
  {
    date: "2026-09-29",
    event: "Local Point vol.26",
    venue: "中野HeavySick Zero",
    time: "17:00 - 23:00",
    artists: [
      { role: "DJ", names: "Abareflail / covaltex / kiyota / LARP Simulator / MAID TWIST / meweta / snobo / 刈-マサカリ" }
    ]
  },
  {
    date: "2026-09-26",
    event: "blue web. 1st Album Release Party『Blue Reverberation』",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "DAY OPEN 18:45 / START 19:00 / NIGHT OPEN & START 22:30",
    artists: [
      { role: "DAY / live", names: "blue web. / Radddjur / Cafuneiro / Spit lulu's" },
      { role: "NIGHT / live", names: "blue web. / 罅 / Jesse Ruins / There is a bus stop across the street, / Magnolia Cacophony" },
      { role: "NIGHT / DJ", names: "postmodernhippie / yaginiwa / Telematic Visions / meweta" }
    ]
  },
  {
    date: "2026-09-23",
    event: "EVE",
    venue: "恵比寿BATICA",
    time: "OPEN 18:00",
    artists: [
      { role: "live", names: "It's US!!!! / ksr:3 / lymph / EL Mosh / younyamahashi × hedo / tissue club" },
      { role: "DJ", names: "サキ上等（sumida1% × SoU） / Nikkie / juliham / BATICA芸人 / meweta / Rat / nekomura" }
    ]
  },
  {
    date: "2026-09-20",
    event: "PPL",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 23:30",
    artists: [
      { role: "live", names: "DjuBumba × One Boiling Point" },
      { role: "DJ", names: "Yuto Takei / iichiro taya / ast midori / 1093 / meweta / kotakunisaki" }
    ]
  },
  {
    date: "2026-09-11",
    event: "2riend club tour",
    venue: "LIVEHAUS Shimokitazawa",
    time: "OPEN 23:30",
    artists: [
      { role: "DJ", names: "illequal / 坂田律子 / 〜離 / 春麗 / meweta / Imkaka / neneeedy × RANNA / ohichaaan" }
    ]
  },
  {
    date: "2026-09-11",
    event: "Lo",
    isCaress: true,
    venue: "恵比寿BATICA",
    time: "OPEN 17:00 / CLOSE 22:00",
    artists: [
      { role: "live", names: "AMBR / AON / DEKISHI / iga / MIHAMAASMELODIES" },
      { role: "Shot LIVE", names: "dreame / nohelmetlovedog / octopus nakamura" },
      { role: "DJ", names: "cellulose / szkPP" }
    ]
  },
  {
    date: "2026-09-02",
    event: "八重洲夜市",
    venue: "TOKYO MIDTOWN YAESU 1F GALLERIA",
    artists: [
      { role: "DJ", names: "meweta / YELLOWUHURU" }
    ]
  },
  {
    date: "2026-08-30",
    event: "mealth",
    venue: "LIVEHAUS Shimokitazawa",
    time: "OPEN 23:30 / CLOSE 05:00",
    artists: [
      { role: "DJ", names: "arow (CCC/morph) / Iriyama(薬膳 BAR SAKAE) / mad / meweta" }
    ]
  },
  {
    date: "2026-08-26",
    event: "iiso Japan Live: sunrise Tokyo w/ 404 & CARESS",
    isCaress: true,
    venue: "WWW + WWWβ",
    time: "OPEN 18:00",
    artists: [
      { role: "WWW / live", names: "iiso / aryy / kegøn" },
      { role: "WWW / opening live", names: "iga" },
      { role: "WWW / DJ", names: "Imkaka / meweta" },
      { role: "WWW / VJ", names: "Yo Oyama" },
      { role: "WWWβ / live", names: "Elle / Lilhana / mosho / yuzuha" },
      { role: "WWWβ / DJ", names: "alien.melissa / Telematic Visions / じんじん" }
    ]
  },
  {
    date: "2026-08-21",
    event: "mewww:Aries",
    venue: "RLounge 7F",
    time: "OPEN 23:00",
    artists: [
      { role: "DJ", names: "galaxychinchilla / meweta / MIDI War / Rat / ruki / もふもふパニック" }
    ]
  },
  {
    date: "2026-08-15",
    event: "ISCARIOT × musicfm.zip",
    venue: "LIVEHAUS Shimokitazawa / SPREAD / &ROOM",
    time: "DAY 17:00 - 23:00 / NIGHT 23:59 - 5:00",
    artists: [
      { role: "DAY / LIVEHAUS", names: "Acrocanthosaurus / AiR NiKAr / blue web. / 前髪ぱっつん少年 / ผ้าอ้อม99999 / 坂田律子 / sentimental hardware / SWAPNOTES / Telematic Visions" },
      { role: "DAY / SPREAD", names: "DREAM FIGHT CLUB（meweta vs 夏至） / galaxychinchilla / iga / #jesusclub M4tt / nelde / package_emoji / RYOKO2000 / sysmo / 食品まつり a.k.a foodman" },
      { role: "DAY / &ROOM", names: "Guchon / Jun Inagawa / music fm / okadada" },
      { role: "NIGHT / LIVEHAUS", names: "cosh / halfye B2B linterconnect / icesawder / illequal / NordOst / sazy / TAKAHATA ELECTRONICA SYNDICATE / X2lowline" },
      { role: "NIGHT / SPREAD", names: "anolis / discordsquad2k / Djsareo / kan7west / Yurushite Nyan / 〜離" }
    ]
  },
  {
    date: "2026-08-13",
    event: "CARESS WAKE",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 19:00 / CLOSE 05:00",
    artists: [
      { role: "DJ", names: "attkh~~~i / ethno / JACKSON Kaki / meizin / noripi / suwakazuya / yayoi / エスカリボルグ / 死夏 / meweta" }
    ]
  },
  {
    date: "2026-08-11",
    event: "起爆.com vol.2",
    venue: "SPREAD",
    time: "16:30 - 23:00",
    artists: [
      { role: "DJ", names: "おねがい☆ツインズ / ashu / BASiRiNO / dontkillvibes / iga / iyonyang / Kanato / meweta / Morningeek / sazablizry / VIVID H34RTS" },
      { role: "VJ", names: "是空" }
    ]
  },
  {
    date: "2026-08-08",
    event: "SEASONS",
    venue: "ASAGAYA DRIFT",
    time: "17:00 - 23:00",
    artists: [
      { role: "DJ", names: "0020RA / Chameleon T / meweta / ohichaaan / Radial / saqess / VOX / 叡智の書 / 愛" }
    ]
  },
  {
    date: "2026-08-02",
    event: "tran-ious",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 17:00 / CLOSE 22:00",
    artists: [
      { role: "live", names: "Le Makeup / Mare Interno / MIHAMAASMELODIES" },
      { role: "DJ", names: "〜離 / meweta / 存在 / 夏至 / HSP" },
      { role: "VJ", names: "Ni" },
      { role: "pop-up", names: "komodoroom" }
    ]
  },
  {
    date: "2026-07-29",
    event: "塵 M/A/S/S/A/C/R/E",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 18:30",
    artists: [
      { role: "live", names: "百年の孤独 / iVy / Metoronori × suze塵 / seaketa" },
      { role: "DJ", names: "cocoa / meweta / noripi / seaketa" }
    ]
  },
  {
    date: "2026-07-25",
    event: "微睡と雨",
    venue: "PUBLIC PUBLIC",
    time: "16:00 - 22:00",
    artists: [
      { role: "Main Floor", names: "muyu / In-Character / 湯煎白雪 / Inaharu / meweta / 存在 / パソコン教室 b2b davyvolnutt" },
      { role: "VJ", names: "Yajim. / RakuLogic / soonda" },
      { role: "Lounge Floor", names: "sa2e / suikoko / 大誤算 / Sh!j1mi / Flowing / Fuwatoro / N_dog / すずしろ-シロタハルトalt. / C-MPTN" }
    ]
  },
  {
    date: "2026-07-18",
    event: "secret",
    venue: "Somewhere in Shibuya"
  },
  {
    date: "2026-07-17",
    event: "Dance, Forever",
    venue: "clubasia",
    time: "23:00 - 5:00",
    artists: [
      { role: "MAIN FLOOR", names: "Big Animal Theory / MK woop (live) / okadada / K8 / galaxychinchilla / sysmo (live) / illequal" },
      { role: "MAIN FLOOR / VJ", names: "cosgaso / sakamichi" },
      { role: "2F FLOOR", names: "anolis / lil peace / meweta / Telematic Visions / moge! / Aki Dolanikov" },
      { role: "BAR FLOOR", names: "〜離 / Guchon / PHANNEL / Jabulani / NordOst / Acrocanthosaurus" }
    ]
  },
  {
    date: "2026-07-12",
    event: "Feat.MATAWA spin off",
    venue: "bar bonobo",
    time: "15:00 - 22:00",
    artists: [
      { role: "DJ", names: "Sebun / meweta / m-int / tomo takashima" },
      { role: "market", names: "知らねえ単語 / 太郎物語 / SHOMA MITANI / towye graphics" }
    ]
  },
  {
    date: "2026-07-05",
    event: "OMPA",
    venue: "下北沢CREAM",
    time: "OPEN 17:00",
    artists: [
      { role: "3F / band", names: "ヨコエアキラ怪談組 / DJステップナー / グミのスパゲッティ" },
      { role: "2F / band", names: "brooks / 座布団忍者 / türk bluez / vaughan" },
      { role: "1F / DJ", names: "kenseidoi / Kota / satoru / ヘンミ(türk bluez) / 祝祭 / 関口暗渠" },
      { role: "B1F / DJ", names: "HALU / meweta / nmsg / fuminon / YnE / arga" },
      { role: "VJ", names: "Konatsu & Ui" },
      { role: "food", names: "長谷川詩乃(türk bluez)" }
    ]
  },
  {
    date: "2026-06-27",
    event: "sand",
    isSand: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 23:59",
    artists: [
      { role: "DJ", names: "Atras (Hybrid Set) / moge! / SHIZKA / 夏至 / 死没 / meweta" }
    ]
  },
  {
    date: "2026-06-25",
    event: "ZVocal in ZEROTOKYO",
    venue: "ZEROTOKYO",
    time: "OPEN 23:00",
    artists: [
      { role: "live", names: "ラムファイター / silkyheqrt / NISC / idreamu / Pu$h! / Hilua / 霊伽" },
      { role: "DJ", names: "Imkaka / 前澤 / Halfye from らりる連合 / iga / Xamd / NordOst / NISC (劇場版, space_name, I luv BBW) / meweta / szkpp / 〜離 / NOWBU / DJ OFFPRICE / seaketa / Minami-no-shima" }
    ]
  },
  {
    date: "2026-06-25",
    event: "reply",
    venue: "SPREAD",
    time: "19:00 - 24:00",
    artists: [
      { role: "DJ", names: "bonnie / Masato Chiba / meweta / nano odorine / DJ melody" }
    ]
  },
  {
    date: "2026-06-24",
    event: "Citta",
    venue: "West Harlem",
    time: "OPEN 21:00",
    artists: [
      { role: "DJ", names: "meweta / nap / sak / kotakunisaki" }
    ]
  },
  {
    date: "2026-06-22",
    event: "DEAR MONDAY, vol.291",
    venue: "rake?raka?",
    time: "22:00 - 5:00",
    artists: [
      { role: "DJ", names: "meweta / osk / HSC" }
    ]
  },
  {
    date: "2026-06-21",
    event: "CARESS KYOTO",
    isCaress: true,
    venue: "West Harlem",
    time: "OPEN 17:00",
    artists: [
      { role: "live", names: "Haras" },
      { role: "DJ", names: "Hue Ray / Kotsu / Le Makeup / naco gotoh / meweta / kotakunisaki" }
    ]
  },
  {
    date: "2026-06-20",
    event: "【404/CUDDLE】AfterParty",
    venue: "KOBE Otohatoba",
    time: "OPEN 23:00",
    artists: [
      { role: "live", names: "CVN / mosho / Pu$h! / Style 5." },
      { role: "DJ", names: "meweta × NordOst / Imkaka / kiminosei / linterconnect / !ssA" }
    ]
  },
  {
    date: "2026-06-20",
    event: "【404/CUDDLE】",
    venue: "KOBE RINKAITEN",
    time: "17:00 - 23:00",
    artists: [
      { role: "act", names: "ウ山あまね / Saren / lymph / RAM FIGHTER / meweta / ptf boi / Imkaka / NordOst / 宇宙チンチラ" },
      { role: "opening live", names: "mereo/霊伽" },
      { role: "VJ", names: "sachia" }
    ]
  },
  {
    date: "2026-06-19",
    event: "洄游",
    venue: "恵比寿BATICA",
    time: "OPEN 18:00 / CLOSE 23:00",
    artists: [
      { role: "live", names: "OKBOY / Karavi Roushi / Lilhana / P'ortable room™︎ / Lilly club / Sumi" },
      { role: "DJ", names: "iga / Liesbet / meweta / NOWBU / Tasuku Kodaira / Not Sports! (morningeek × lil peace)" }
    ]
  },
  {
    date: "2026-06-11",
    event: "tangent point",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 23:59",
    artists: [
      { role: "DJ", names: "DDD (from KOREA) / galaxychinchilla & kakeko / 夏至 / meweta / ｎｏｎｏｋａ / NordOst" }
    ]
  },
  {
    date: "2026-06-11",
    event: "CARESS KNOT",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 19:00",
    artists: [
      { role: "live", names: "Takao" },
      { role: "DJ", names: "cocoa / eminemsaiko / shinnosukeohira / meweta" }
    ]
  },
  {
    date: "2026-06-10",
    event: "Carrot Party #38",
    venue: "bar bonobo",
    time: "22:00 - 5:00",
    artists: [
      { role: "1F", names: "RAMI / STACK / meweta / ORUKA / TAISEI" },
      { role: "2F / live", names: "亀十 / Yuuki Tamano" },
      { role: "2F", names: "HAYATEX / SAYU" },
      { role: "food", names: "THE HAPPYmAN CHEAKS" },
      { role: "live paint", names: "Kensuke Nagatomo / haibi" }
    ]
  },
  {
    date: "2026-06-07",
    event: "VISLA FM",
    venue: "VISLA FM",
    time: "18:00"
  },
  {
    date: "2026-05-31",
    event: "SPACE",
    venue: "新宿SPACE",
    time: "OPEN 23:00",
    artists: [
      { role: "DJ", names: "ippaida storage / meweta / NordOst / Ryota Nakamura / 宇宙チンチラ / じんじん" }
    ]
  },
  {
    date: "2026-05-31",
    event: "afraid of water",
    venue: "猫奈落",
    time: "18:00 - 23:00",
    artists: [
      { role: "DJ", names: "atri / anolis / in the pool / meweta / 叡智の書 / 水母娘娘 × curelica OS" }
    ]
  },
  {
    date: "2026-05-23",
    event: "Local Point vol.23",
    venue: "SPACE TOKYO",
    time: "17:00 - 23:00",
    artists: [
      { role: "DJ", names: "dagrass / HPPDJ / juliham / meweta / sanana / かりん© / 多様な価値観" }
    ]
  },
  {
    date: "2026-05-03",
    event: "kepra vol.2",
    venue: "LIVEHAUS Shimokitazawa",
    time: "17:00 - 23:00",
    artists: [
      { role: "DJ", names: "juju / Lo-Fi / meweta / MIKASA / sleepra / u- / 多様な価値観" }
    ]
  },
  {
    date: "2026-04-28",
    event: "Local Point vol.22",
    venue: "SPACE TOKYO",
    time: "15:30 - 23:00",
    artists: [
      { role: "DJ", names: "covaltex / dewylatte / DJあばれ / inaharu / meweta / popunkick / RealGal / sanana / tora14 / Zeqoo / エスカリボルグ / 刈-マサカリ / しのてるみ / 多様な価値観 / もぐもぐ" }
    ]
  },
  {
    date: "2026-04-18",
    event: "わたしたちののぞむものは",
    venue: "幡ヶ谷ニューマタンゴ",
    time: "OPEN 21:00",
    artists: [
      { role: "DJ", names: "naco gotoh / chiho satoh / suwakazuya / meweta" }
    ]
  },
  {
    date: "2026-04-15",
    event: "生活",
    venue: "中野HeavySick Zero",
    time: "OPEN 19:00 / CLOSE 24:00",
    artists: [
      { role: "DJ", names: "DJストレス / meweta / lil peace" }
    ]
  },
  {
    date: "2026-04-11",
    event: "ゆわさるおふせよvol.3",
    venue: "ASAGAYA DRIFT",
    time: "18:00 - 23:40",
    artists: [
      { role: "DJ", names: "愛 / 61 / @cfnslptu / 0xygen / meweta / netanoiyai / Ziziphus Jujuba / S3R4PH" },
      { role: "popup", names: "denko / S3R4PH" }
    ]
  },
  {
    date: "2026-04-10",
    event: "イスカリオテpre. CRCM 5",
    venue: "LIVEHAUS Shimokitazawa",
    time: "23:30-",
    artists: [
      { role: "DJ", names: "anolis / @cfnslptu / Floor Drunker / meweta / ptf boi / 津田 / nerdhispeed in the cockpit i'ma DJ" }
    ]
  },
  {
    date: "2026-04-09",
    event: "CARESS WIND",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 19:00",
    artists: [
      { role: "DJ", names: "COMPUMA / DJ melody / lazona / meweta" }
    ]
  },
  {
    date: "2026-03-27",
    event: "ほしのおと × CARESS",
    isCaress: true,
    venue: "WWW + WWWβ",
    time: "OPEN 17:30 / START 18:00",
    artists: [
      { role: "WWW / live", names: "Cruyff / the hatch / ウ山あまね / 野崎りこん / ラブリーサマーちゃん" },
      { role: "WWW / VJ", names: "Syoronpo." },
      { role: "WWWβ / live", names: "Le Makeup / 川辺素 / 没 AkA NGS" },
      { role: "WWWβ / DJ", names: "トマトざえもん" }
    ]
  },
  {
    date: "2026-03-13",
    event: "RELAXXXXXXXX",
    venue: "高円寺KNOCK",
    time: "OPEN 19:00",
    artists: [
      { role: "DJ", names: "meweta / 6cm / なべこ" }
    ]
  },
  {
    date: "2026-03-12",
    event: "SUN",
    venue: "ASAGAYA DRIFT",
    time: "18:00 - 23:20",
    artists: [
      { role: "DJ", names: "ario / Ishiwata Kota B2B りやん / LunR++ / meweta / M1HouseSplit / ShoN / S3R4PH (Budots Set) / ドラゴン" },
      { role: "VJ", names: "強盗" },
      
    ]
  },
  {
    date: "2026-03-11",
    event: "K/A/T/O MASSACRE vol.568",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 18:00",
    artists: [
      { role: "SPECIAL GUEST", names: "FRENQUENCY" },
      { role: "DJ", names: "eijin / MEGURO / meweta / moemiki / moge! / SAUCEMAN / sazablizry / Sofar" }
    ]
  },
  {
    date: "2026-03-06",
    event: "00parts",
    venue: "CIRCUS TOKYO",
    artists: [
      { role: "B1", names: "PERGO / Alice / Yuki / jo / manato / Usk°" },
      { role: "1F", names: "meweta / NITA / SOGI / sukneed" }
    ]
  },
  {
    date: "2026-02-27",
    event: "かいゆう",
    venue: "恵比寿BATICA",
    time: "OPEN 18:00 / CLOSE 22:00",
    artists: [
      { role: "live", names: "lymph / P'ortable room™︎ / in-mark / 志見祥" },
      { role: "DJ", names: "lil peace / @cfnslptu / meweta" }
    ]
  },
  {
    date: "2026-02-20",
    event: "delfy",
    venue: "中野HeavySick Zero",
    time: "OPEN 23:00",
    artists: [
      { role: "DJ", names: "@cfnslptu / ato夢 / meweta / mionn / ShoN / 神品密売サービス" }
    ]
  },
  {
    date: "2026-02-12",
    event: "CARESS ROOM",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 18:30",
    artists: [
      { role: "live", names: "Jesse Ruins / momonesuko / Pukha Pukha" },
      { role: "DJ", names: "ansui / icopalmer / 津田 / meweta" }
    ]
  },
  {
    date: "2026-01-28",
    event: "ADDIFY vol.4",
    venue: "中野HeavySick Zero",
    time: "OPEN 19:00 / CLOSE 23:00",
    artists: [
      { role: "DJ", names: "meweta / CUE KITAZAWA / M0bca5 B2B Realgal Alcoólico / Madeinl B2B ShoN" },
      { role: "VJ", names: "嘘の名前" }
    ]
  },
  {
    date: "2026-01-24",
    event: "ONESIXTY",
    venue: "Neo Shinjuku Atsushi",
    time: "OPEN 24:00 / CLOSE 06:00",
    artists: [
      { role: "DJ", names: "OYUBI / FETUS / MEWETA / VOX / SAZABLIZRY / SZO" }
    ]
  },
  {
    date: "2026-01-24",
    event: "DEJI!!",
    venue: "新宿SPACE",
    time: "OPEN 23:00 / CLOSE 06:00",
    artists: [
      { role: "DJ", names: "meweta / S3R4PH / MARS89 / 宇宙チンチラ / Yurushite Nyan / Minami-no-shima" },
      { role: "VJ", names: "CUE KITAZAWA" }
    ]
  },
  {
    date: "2026-01-24",
    event: "agul 1st Album \"Forecast\" Release Party",
    venue: "恵比寿BATICA",
    time: "OPEN 16:30 / CLOSE 22:00",
    artists: [
      { role: "release live", names: "agul" },
      { role: "live", names: "Ash Won / iga / Xamd / in-mark / CALLMEJEI / Child Plate Peops" },
      { role: "DJ", names: "Gen Yamada / カゲヤマ / ユウゾウ / KENMA / lil peace / 超越 × 0xygen / meweta / tragicriver" }
    ]
  },
  {
    date: "2026-01-22",
    event: "SNK × current",
    venue: "恵比寿BATICA",
    time: "OPEN 18:00",
    artists: [
      { role: "live", names: "8bit Gang untitled01 / Chapa the DRO initiation / FOREVER THE WORLD" },
      { role: "DJ", names: "0xygen / meweta / S3R4PH / NOWBU / jingan / ullpo" }
    ]
  },
  {
    date: "2026-01-17",
    event: "違法人",
    venue: "幡ヶ谷ニューマタンゴ",
    time: "OPEN 21:00",
    artists: [
      { role: "DJ", names: "pawpaw / kanachanya / omokage / joseshimo / meweta / attkh~~~i" }
    ]
  },
  {
    date: "2026-01-16",
    event: "NEOPULES",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 23:00 / CLOSE 05:30",
    artists: [
      { role: "DJ", names: "RANNA / naco gotoh / meweta / Xamd / pointhope / MUNÉO × piccolo / unkokitty" }
    ]
  },
  {
    date: "2026-01-16",
    event: "Oracle 1st anniversary",
    venue: "theater guild 代官山",
    time: "OPEN 17:00 / CLOSE 05:00",
    artists: [
      { role: "live", names: "DjuBumba × 超越 / KAIRUI / Telematic Visions" },
      { role: "DJ", names: "芥川 / 〜離 / anolis / dj woahhaus / Lee / nano odorine / Navi FlashBackAtmosphere / meweta / Ryota Nakamura / noryo / @cfnslptu" },
      { role: "VJ", names: "avys / O.G.I / 葉山" }
    ]
  },
  {
    date: "2025-12-26",
    event: "CARESS→26→",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 23:59",
    artists: [
      { role: "DJ", names: "eijin / Ethic / kiyota / 夏至 / 星山星子 / meweta" },
      { role: "VJ", names: "Ni" }
    ]
  },
  {
    date: "2025-12-25",
    event: "nightpool afterparty",
    venue: "clubasia 2F",
    time: "OPEN 23:00",
    artists: [
      { role: "DJ", names: "2aby / 489 / DREAM FIGHT CLUB (meweta & 夏至) / isjm / lil peace / Pussycats (Lo-Fi & unkokitty) / Y2M4K3R / night pools" },
      { role: "VJ", names: "刀匠" }
    ]
  },
  {
    date: "2025-12-05",
    event: "doubline vol.14",
    venue: "ASAGAYA DRIFT",
    time: "OPEN 24:00 / CLOSE 28:00",
    artists: [
      { role: "DJ", names: "NordOst / meweta" }
    ]
  },
  {
    date: "2025-11-22",
    event: "雫 vol.3",
    venue: "Otohatoba",
    time: "OPEN 22:00",
    artists: [
      { role: "live", names: "倫瑠 / iga / in-mark / Hibicure" },
      { role: "DJ", names: "津田 / che2 / hasciii / Imkaka / meweta" }
    ]
  },
  {
    date: "2025-11-11",
    event: "CARESS ▯▯▯▯",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 18:30",
    artists: [
      { role: "live", names: "Metome / otaco / Telematic Visions" },
      { role: "DJ", names: "Imkaka / サトウツバサ / 増田優作 / meweta" }
    ]
  },
  {
    date: "2025-11-05",
    event: "Aztec Tour Kagurane",
    venue: "Kagurane",
    time: "OPEN 18:00 / START 18:00",
    artists: [
      { role: "DJ", names: "DJ 悦 / meweta / Sofar" },
      { role: "live", names: "Xamd / Zoetrope" }
    ]
  },
  {
    date: "2025-10-31",
    event: "第四の道:petit 05",
    venue: "新宿SPACE",
    time: "OPEN 21:00 / CLOSE 05:00",
    artists: [
      { role: "live", names: "サイケアウツG / nerdcamp.ramcore" },
      { role: "DJ", names: "超越 / Aki Dolanikov / glico / meweta / SPIRIA / NordOst" }
    ]
  },
  {
    date: "2025-10-24",
    event: "波止場にて",
    venue: "武蔵美鷹の台キャンパス 柔道場",
    time: "OPEN 10:00 / CLOSE 17:30",
    artists: [
      { role: "DJ", names: "attkh~~~i / icopalmer / kenkensowaka / サトウツバサ / じゅん / josuna_sunada / セノオリョウタ / 高橋祐介 / tegadeteru / Telematic Visions / DJ HMNZM (naco+chiho+meweta) / トマトざえもん / ヌーサイド / pnnikin / 光 / 藤大根 / ameizin" },
      { role: "live", names: "イーハトーブ / 馬 / ギザドド / サトウツバサ / スイミング / セノオリョウタ / 光 / ｱﾒﾉﾁ ﾕｷ / DjuBumba / トマトざえもん / なべこ / 能條良馬 / ば〜ぬめぬふぁふぇりふぉ / バナナ / 廣野大地 / Pukha Pukha / ポイズン山田 / 蛍の光 / momdadmefriends / ろくろ" }
    ]
  },
  {
    date: "2025-10-22",
    event: "K/A/T/O MASSACRE 550th anniversary",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 17:00 / CLOSE 09:00",
    artists: [
      { role: "live", names: "超越 / ギザドド / 芳賀菜々花 / 百年の孤独 / jvnpey / kegøn / PAX0 & ANZZY & DJ FLOWW / Pu$h! / Siero / silky heqrt / the DRO initiation / you geek" },
      { role: "DJ", names: "芥川 / asterisk* with O.G.I / BASiRiNO / chifu (from NEGATIVE SUN) / eminemsaiko / glico / Hue Ray / #jesusclub with 査察 / krynX / meweta with Ni / 森田塾、朝練 / らりる連合 / 死夏(死没 × 夏至) / 高幡テクノ同盟 / トマトざえもん / wagahai is neko / Ziziphus Jujuba" },
      { role: "screening", names: "勇" }
    ]
  },
  {
    date: "2025-10-22",
    event: "洄游",
    venue: "恵比寿BATICA",
    time: "OPEN 18:00 / CLOSE 23:00",
    artists: [
      { role: "live", names: "goku sasaki / in-mark / the DRO initiation / Liminal Mafia / iga / 倫瑠 / Karavi Roushi" },
      { role: "DJ", names: "NordOst / meweta / S3R4PH / .mpt / NOWBU / satoeu" }
    ]
  },
  {
    date: "2025-10-18",
    event: "CRCM vol.4",
    venue: "ASAGAYA DRIFT",
    time: "OPEN 18:00 / CLOSE 23:20",
    artists: [
      { role: "DJ", names: "DJ世界樹 / meweta / Nordチンチラ / Ryota Nakamura / S3R4PH / Zeqoo / エスカリボルグ / 豪雨(negimiso × sazablizry)" },
      { role: "VJ", names: "査察" }
    ]
  },
  {
    date: "2025-10-11",
    event: "HI VISION",
    venue: "中野HeavySick Zero",
    time: "OPEN 18:00",
    artists: [
      { role: "live", names: "honninnman / Miku The Dude / Whoopee Bomb" },
      { role: "DJ", names: "lil peace / Liminal Mafia / misa nakamura / meweta / morningeek / sazablizry / suppa micro panchop / DJストレス / Ziziphus Jujuba / 宇宙チンチラ / 坂田律子" }
    ]
  },
  {
    date: "2025-10-09",
    event: "JUKEの日 in DRIFT",
    venue: "ASAGAYA DRIFT",
    time: "OPEN 21:00",
    artists: [
      { role: "DJ", names: "cosh / Lord CLX / meweta / moemiki / tellur / yunioshi" }
    ]
  },
  {
    date: "2025-10-04",
    event: "CARESS feat.OBP",
    isCaress: true,
    venue: "WWWβ",
    time: "OPEN 23:30",
    artists: [
      { role: "live", names: "nomβa (nano odorine × DjuBumba) / 百年の孤独 (One Boiling Point × toulavi × loli主語)" },
      { role: "DJ", names: "Hue Ray / iichiro taya / moge! / shki / meweta" }
    ]
  },
  {
    date: "2025-09-27",
    event: "Precious vol.1",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 16:00 / CLOSE 22:40",
    artists: [
      { role: "DJ", names: "YONEDA / 144p / fuluca / Seth / DREAM FIGHT CLUB / 死没 / nmsg / Kazuma / weB / Michael" }
    ]
  },
  {
    date: "2025-09-17",
    event: "K/A/T/O MASSACRE vol.545",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 18:30",
    artists: [
      { role: "special guest", names: "Aire NGLY" },
      { role: "live", names: "川 / QUEER NATIONS" },
      { role: "DJ", names: "iichiro taya / kowaku / meweta / 6cm" }
    ]
  },
  {
    date: "2025-09-11",
    event: "CARESS TEAR",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 19:00",
    artists: [
      { role: "live", names: "〜離" },
      { role: "DJ", names: "蜂的男(from Pasocom Music Club) / audiostoker0720 / 今すぐキス美 / meweta" }
    ]
  },
  {
    date: "2025-08-30",
    event: "CARESS SAPPORO",
    isCaress: true,
    venue: "札幌PlasticTheater",
    time: "OPEN 18:30",
    artists: [
      { role: "live", names: "safmusic / WaB. / 倫瑠" },
      { role: "DJ", names: "Fit's(beagostini × water b0y) / nemko cvo2(nemko cvr × 死没) / 夏至 VS 偽夏至(池田貫太) / 破戒(もふもふパニック × QiA) / しみじみ(mostin × meweta)" },
      { role: "VJ", names: "Ni" }
    ]
  },
  {
    date: "2025-08-13",
    event: "PURE",
    venue: "saloon",
    time: "OPEN 23:00",
    artists: [
      { role: "act", names: "Big Animal Theory / DjuBumba / DubGuy (Uh-U!) / moge! / RYUSEI / 多様な価値観 / meweta × Reo" }
    ]
  },
  {
    date: "2025-08-09",
    event: "庭 niwa S4",
    venue: "代官山ORD",
    time: "OPEN 23:00 / CLOSE 05:00",
    artists: [
      { role: "MAIN FLOOR / live", names: "One Boiling Point / MON/KU & 町田匡 / RYOKO2000 / 没 AkA NGS" },
      { role: "MAIN FLOOR / DJ", names: "okadada / illequal / Yurushite Nyan" },
      { role: "LOUNGE FLOOR", names: "星山星子 / Liminal Mafia / BASiRiNO / 拳 / NordOst / meweta" }
    ]
  },
  {
    date: "2025-08-08",
    event: "勇の日(最終回)",
    venue: "ASAGAYA DRIFT",
    time: "OPEN 22:20",
    artists: [
      { role: "DJ", names: "butagoya / nokia / sazablizry / yahmanfightclub / ⊂(  ᴖ ̫ᴖ)⊃ ⊂(ᴖ ̫ᴖ  )⊃ / 勇と戦車 (OVA) / 石渡康汰 / ドラゴン" }
    ]
  },
  {
    date: "2025-07-28",
    event: "Local Point vol.18",
    venue: "Zubar Shibuya",
    time: "17:00 - 23:00",
    artists: [
      { role: "DJ", names: "aphextwinsucks / iyoyang / jackray / meweta / snobo / エスカリボルグ / セックスホビー / 多様な価値観 / 饕餮" }
    ]
  },
  {
    date: "2025-07-20",
    event: "Lifememory vol.2",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 23:00 / CLOSE 05:00",
    artists: [
      { role: "DJ", names: "Amuxax / alouji / refgenkai / 4nqca / fogsettings / Abareflail / 勇と戦車 / nerd3 / 東雲" }
    ]
  },
  {
    date: "2025-07-06",
    event: "ほしのおと vol.5",
    venue: "笹塚ボウル",
    time: "16:00 - 22:00",
    artists: [
      { role: "live", names: "Waater / iga / Yoyou / Halves / Oni / 雪国 / Texas 3000 / nu NOUGAT" },
      { role: "DJ", names: "meweta" },
      { role: "VJ", names: "HANBEE / Syoronpo." }
    ]
  },
  {
    date: "2025-07-04",
    event: "CARESS ASAGAYA",
    isCaress: true,
    venue: "ASAGAYA DRIFT",
    time: "OPEN 23:00",
    artists: [
      { role: "DJ", names: "DiamondCatcher8+ / dontkillvibes / tellur / 叡智の書 / エスカリボルグ / ドラゴン / meweta" },
      { role: "VJ", names: "電気耳" }
    ]
  },
  {
    date: "2025-06-20",
    event: "imu 1st Anniversary",
    venue: "PlasticTheater",
    time: "OPEN 23:00 / CLOSE 05:00",
    artists: [
      { role: "DJ", names: "¥ØU$UK€¥UK1MAT$U / Veronica / Katana / meweta / サトウツバサ / もふもふパニック / 夏至" },
      { role: "live", names: "Amphaloss." },
      { role: "VJ", names: "もふもふパニック" }
    ]
  },
  {
    date: "2025-06-19",
    event: "mizzle vol.1",
    venue: "PlasticTheater",
    time: "19:00 - 23:00",
    artists: [
      { role: "DJ", names: "cvel / meweta / OGASHAKA" },
      { role: "live", names: "DOY / GOLLOW / mei(LAUSBUB) / Yuki Aizawa" }
    ]
  },
  {
    date: "2025-06-15",
    event: "✴︎Reminiscence/Dizziness✴︎",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "16:00 - 22:00",
    artists: [
      { role: "DJ", names: "divine oracle / 量子もつれ / 超越 / 津田" },
      { role: "live", names: "meweta / Ni(A/V set) / 倫瑠 / uami / montyaxn" },
      { role: "VJ", names: "Ni × 米田" }
    ]
  },
  {
    date: "2025-06-13",
    event: "勇の日 vol. 2 〜誕生日編〜",
    venue: "ASAGAYA DRIFT",
    time: "19:30 - late",
    artists: [
      { role: "live", names: "lilbesh ramko" },
      { role: "DJ", names: "cosh / dontkillvibes / DRIFT crew / F2F (Fein2Fein) / meweta / music fm / NordOst / 勇 / 多様な価値観" },
      { role: "VJ", names: "査察" }
    ]
  },
  {
    date: "2025-06-10",
    event: "CARESS RING",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 19:00",
    artists: [
      { role: "DJ", names: "loli主語 / tiruco / 6cm / meweta" }
    ]
  },
  {
    date: "2025-05-23",
    event: "Lifememory",
    venue: "SPREAD",
    time: "OPEN 17:00 / CLOSE 22:30",
    artists: [
      { role: "act", names: "BHS / Svve / yve / 4nqca / 21gangsound / meweta / odruhikikomori / 夏至 / 死没 / わにわに-_- / 奏 / nerd3 (奏 & わにわに-_-)" }
    ]
  },
  {
    date: "2025-05-16",
    event: "Oracle vol.3",
    venue: "theater guild 代官山",
    time: "OPEN 22:00",
    artists: [
      { role: "live", names: "KAIRUI / Yoyou" },
      { role: "DJ", names: "aosushi / kanato / n4f / NordOst / meweta / myein" },
      { role: "VJ", names: "avys / HANBEE" }
    ]
  },
  {
    date: "2025-05-07",
    event: "K/A/T/O MASSACRE vol.526",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 18:00",
    artists: [
      { role: "act", names: "#jesusclub / 高速音楽隊勇クルー / Laces b2b Merdeze b2b Velatix (Loner Online) / Pomaera / SPRAYBOX (DJ SET) / tomodachi100 / WADEWATTS（kegøn × 文明）" }
    ]
  },
  {
    date: "2025-05-03",
    event: "CARESS vol.4",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 23:00 / CLOSE 05:00",
    artists: [
      { role: "DJ", names: "BASiRiNO / dj soul / Prarn / suwakazuya / Veronica(QiA × ケニアの宴) / もふもふパニック / meweta" },
      { role: "VJ", names: "Ni" }
    ]
  },
  {
    date: "2025-04-28",
    event: "Local Point vol.16",
    venue: "Zubar Shibuya",
    time: "17:00 - 23:00",
    artists: [
      { role: "DJ", names: "0num4(^^♪ / inaharu / landman / popunkick / RealGal / Reo / sanana / Zeqoo / 勇と戦車 / エスカリボルグ / 刈-マサカリ / 多様な価値観" }
    ]
  },
  {
    date: "2025-04-19",
    event: "改造ROM",
    venue: "中野HeavySick Zero",
    time: "OPEN 23:00 / CLOSE 05:00",
    artists: [
      { role: "DJ", names: "infpinfpsex / kiyota / meweta / M1HouseSplit / Ranz Jigoku / ああ中村 / シンゲリかけ太郎 / 嘘の名前 / 61" },
      { role: "VJ", names: "infpinfpsex / 嘘の名前 / 日向ぼこ / 优Q123（imino x 強盗）" }
    ]
  },
  {
    date: "2025-04-12",
    event: "CARESS vol.3",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 24:00",
    artists: [
      { role: "DJ", names: "iichiro taya / illequal / moge! / ｎｏｎｏｋａ / Oyubi / Rico(LAUSBUB) Hybrid Set / meweta" },
      { role: "VJ", names: "yamagamijin" }
    ]
  },
  {
    date: "2025-04-05",
    event: "Jailbreak vol.1",
    venue: "Club OctBaSS. Tsukuba",
    time: "17:00 - 22:15",
    artists: [
      { role: "live", names: "popo" },
      { role: "DJ", names: "つくばネットワーク / カゲヤマ ユウゾウ∅ / シンゲリかけ太郎 / ほしのおと / 殺人DJアギト / meweta" },
      { role: "VJ", names: "matsuki / di0spyros" }
    ]
  },
  {
    date: "2025-03-31",
    event: "Local Point vol.15",
    venue: "Zubar Shibuya",
    time: "18:00 - 23:00",
    artists: [
      { role: "DJ", names: "ansui / DJ 悦 / meweta / SOCPdagger / エスカリボルグ" }
    ]
  },
  {
    date: "2025-03-29",
    event: "さらば DIGITAL OFFLINE",
    venue: "CUBE (Roppongi)",
    time: "OPEN 16:00",
    artists: [
      { role: "STAGE 0001 / live", names: "Traffic Jammies / 8bit Gang" },
      { role: "STAGE 0001 / DJ", names: "fuluca / Midnight Runner / Sonia Lagoon / yaginiwa / デラ-experimental set- / ほしのおと" },
      { role: "STAGE 0001 / VJ", names: "KaWa / 査察" },
      { role: "STAGE 0010 / DJ", names: "勇と戦車 / 車 / 殺人DJアギト / citrus B2B DJ DEKAMESHIVIVE B2B DAI-NAGON" },
      { role: "STAGE 0010 / VJ", names: "強盗 / 電気耳 / HB / TOTO-NKO" }
    ]
  },
  {
    date: "2025-03-19",
    event: "SPACE",
    venue: "新宿SPACE",
    time: "19:00 - 23:00",
    artists: [
      { role: "live", names: "Dubstract+Oscilogue" },
      { role: "DJ", names: "meweta / NordOst / Rico (LAUSBUB) / tupuda" }
    ]
  },
  {
    date: "2025-03-19",
    event: "K/A/T/O MASSACRE vol.519",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 18:30",
    artists: [
      { role: "special guest", names: "FRENQUENCY (International Chrome / 4NC¥) / HADA (from Argentine) / screenage dj (Seedlink⁺)" },
      { role: "live", names: "MK woop" },
      { role: "DJ", names: "勇と戦車 / moge! / 坂田律子 × moemiki / SYSTEMS" }
    ]
  },
  {
    date: "2025-03-15",
    event: "CARESS vol.2",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 17:30 / CLOSE 23:00",
    artists: [
      { role: "live", names: "iVy / Natural Brothers / popo / COFCONE" },
      { role: "DJ", names: "池田貫太 / nohelmetlovedog / tegadeteru / meweta" }
    ]
  },
  {
    date: "2025-03-08",
    event: "Vice Versa",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "23:00 - 04:30",
    artists: [
      { role: "DJ", names: "Ryota Nakamura / meweta / mlosims / Sayaka Botanic / Perila / Ziziphus Jujuba / ?meytél" }
    ]
  },
  {
    date: "2025-03-04",
    event: "fragments / embrace Reception party",
    venue: "東新宿 Love tko",
    time: "OPEN 20:30",
    artists: [
      { role: "DJ", names: "Arow / meweta / moge! / naco gotoh" }
    ]
  },
  {
    date: "2025-02-25",
    event: "sukima",
    venue: "PlasticTheater",
    time: "19:00 - 23:00",
    artists: [
      { role: "guest DJ", names: "meweta / Rico (LAUSBUB)" },
      { role: "DJ", names: "AOI / nmsg / ui" }
    ]
  },
  {
    date: "2025-02-22",
    event: "点灯 1st anniversary",
    venue: "PlasticTheater",
    time: "17:00 - 22:00",
    artists: [
      { role: "act", names: "yoyou / yuzuha / brain node / DREAM FIGHT CLUB (meweta vs 夏至) / mostin fantasy / ｎｏｎｏｋａ / もふもふパニック × 東雲" }
    ]
  },
  {
    date: "2025-02-15",
    event: "CARESS vol.1",
    isCaress: true,
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 18:00 / CLOSE 05:00",
    artists: [
      { role: "DAY / live", names: "ELBISMANSION / vq / 倫瑠" },
      { role: "DAY / DJ", names: "mostin fantasy / cellulose / noripi / meweta / 夏至" },
      { role: "NIGHT / DJ", names: "nano odorine / nemko cvr / sazablizry / seba / Xamd Hybrid Set / 死没" }
    ]
  },
  {
    date: "2025-02-05",
    event: "庭/n/i/w/a MASSACRE",
    venue: "幡ヶ谷FORESTLIMIT",
    artists: [
      { role: "act", names: "toulavi / BirthBySleep(寝坊主,燻&yoo!) / 瀬梨亜 / that same street / 湖の日(safmusic&One Boiling Point) / nano odorine / Liminal Mafia / fogsettings / DREAM FIGHT CLUB(meweta vs 夏至)" }
    ]
  },
  {
    date: "2025-01-31",
    event: "Local Point: TREASURE HUNT",
    venue: "Zubar Shibuya",
    time: "17:00 - 23:00",
    artists: [
      { role: "act", names: "Music Inn" }
    ]
  },
  {
    date: "2024-12-28",
    event: "ウラニワ",
    venue: "cream shimokitazawa",
    time: "17:00 - 22:00",
    artists: [
      { role: "act", names: "戦車と花 / fogsettings / One Boiling Point(DJ set) / RealGal / vq / atri" }
    ]
  },
  {
    date: "2024-12-18",
    event: "imu vol.7",
    venue: "PlasticTheater",
    time: "OPEN 19:00",
    artists: [
      { role: "Guest DJ", names: "orbtl strk / meweta / ou (live)" },
      { role: "others", names: "Amphaloss. (live) / nemko cvr / DREAM FIGHT CLUB (meweta b2b 夏至) / Labouré (もふもふパニックb2b 夏至)" }
    ]
  },
  {
    date: "2024-12-15",
    event: "nuzzle",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 17:00 / CLOSE 22:30",
    artists: [
      { role: "live", names: "Saren / 堀池ゆめぁ / mareno!" },
      { role: "DJ", names: "pootee / 〜離 / myein / meweta / NordOst" }
    ]
  },
  {
    date: "2024-11-23",
    event: "Local Point vol.11",
    venue: "Zubar Shibuya",
    time: "23:00 - 05:00",
    artists: [
      { role: "DJ", names: "勇と戦車 / セックスホビー / フェラーリ / 倫理 / snobo / Sofar" }
    ]
  },
  {
    date: "2024-10-30",
    event: "K/A/T/O MASSACRE vol.500",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "10/30 13:00 - 10/31 13:00",
    artists: [
      { role: "DJ", names: "まさひろ / 小夜子 / suppa micro panchop / じんじん / Tarah Kikuchi / nano odorine / Nizika Tamura / dj cookie boy / mermaid / tegadeteru / 沖真秀 / suzukiiiiiiiiii x knd with アレクサンドリア斉藤 / deadfish eyes / LSTNGT / Wa?ste / shiranaihanaL / AIWABEATZ / meizin / HARETSU / 性科 / untitled01 / 脳BRAIN / メガネ＆ケンジルビエン / strawberrysex / CHIYORI × YAMAAN / MUNÉO / 坂田律子 / MELEETIME / Sonia Lagoon / Sakana / Beenie Pimp / tmjclub / miute / FELINE / 宇宙チンチラ / テンテンコ / kirin / 7e / Hënkį / ｎｏｎｏｋａ / HAIZAI AUDIO / Kenshin/CORE / Ryota Nakamura / ほしのおと / 松戸ビリーバー / meweta / vq / Dirt Dirt / 駒澤零 / yayoi / 〜離 / ELBISMANSION&堀池ゆめぁ / pnnikin / koeosaeme / Kenshi / 武田俊輔 / suwaWander" }
    ]
  },
  {
    date: "2024-10-12",
    event: "Local Point vol.10",
    venue: "Zubar Shibuya",
    time: "23:00 - 05:00",
    artists: [
      { role: "DJ", names: "nano odorine / Ryota Nakamura / 性科 / iyoyang / meweta / nokia / suleiman.jp" }
    ]
  },
  {
    date: "2024-09-28",
    event: "Reminiscence Vol.1",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 15:00 / CLOSE 21:00",
    artists: [
      { role: "act", names: "浅葱ねるな / サセガワ / KBSNK / H B / yuruyuru runtime / meweta / aosushi" },
      { role: "VJ", names: "Ni / 査察 / chlumi" }
    ]
  },
  {
    date: "2024-09-17",
    event: "点灯",
    venue: "PlasticTheater",
    time: "START 19:30",
    artists: [
      { role: "act", names: "fastest sea cucumber / mai / Manasikatama / meweta / 惣菜部門" },
      { role: "video", names: "志伸 / 豊平区民toyohirakumin" }
    ]
  },
  {
    date: "2024-06-18",
    event: "Local Point vol.7",
    venue: "Zubar Shibuya",
    time: "18:00 - 23:00",
    artists: [
      { role: "DJ", names: "C-MEGA / meweta / n4f / nerdhispeed in the cockpit i'ma DJ / RealGal / 水母娘娘" }
    ]
  },
  {
    date: "2024-05-29",
    event: "K/A/T/O MASSACRE vol.478",
    venue: "幡ヶ谷FORESTLIMIT",
    time: "OPEN 18:00",
    artists: [
      { role: "Special Guest DJ", names: "DJ PAYPAL" },
      { role: "live", names: "jvnpey(AV set) / untitled01" },
      { role: "DJ", names: "64controll / Ace-up / dontkillvibes / meweta / seba / tomodachi100" },
      { role: "VJ", names: "suleiman.jp" }
    ]
  }
];
