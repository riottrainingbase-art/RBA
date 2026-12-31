import type { Locale } from "./site-frame";
export type Text4=readonly[string,string,string,string,string];
export const tr=(v:Text4,l:Locale)=>v[({en:0,ja:1,"zh-tw":2,ko:3,"zh-cn":4})[l]];
export type ActivityType="clinic"|"camp"|"3x3"|"school";
export type MapPoint={id:string;lon:number;lat:number;name:Text4;status:"activity"|"planned"|"partner"|"discussion";statusLabel?:Text4;detail:Text4;activities?:ActivityType[]};
export type JapanRegion="hokkaido"|"tohoku"|"kanto"|"koshinetsu-hokuriku"|"tokai"|"kansai"|"chugoku"|"shikoku"|"kyushu"|"okinawa";
export type RegionalLead={name:string;role?:Text4};
export type JapanLocationProfile={
  region:JapanRegion;
  prefecture:Text4;
  municipality?:Text4;
  coordinateLevel:"city"|"area"|"prefecture";
  lead?:RegionalLead;
  page?:Partial<Record<Locale,string>>;
};

export const japanRegionLabels:Record<JapanRegion,Text4>={
  hokkaido:["Hokkaido","北海道","北海道","홋카이도","北海道"],
  tohoku:["Tohoku","東北","東北","도호쿠","东北"],
  kanto:["Kanto","関東","關東","간토","关东"],
  "koshinetsu-hokuriku":["Koshinetsu / Hokuriku","甲信越・北陸","甲信越・北陸","고신에쓰・호쿠리쿠","甲信越·北陆"],
  tokai:["Tokai","東海","東海","도카이","东海"],
  kansai:["Kansai","関西","關西","간사이","关西"],
  chugoku:["Chugoku","中国","中國","주고쿠","中国"],
  shikoku:["Shikoku","四国","四國","시코쿠","四国"],
  kyushu:["Kyushu","九州","九州","규슈","九州"],
  okinawa:["Okinawa","沖縄","沖繩","오키나와","冲绳"],
};

export const japanLocationProfiles:Record<string,JapanLocationProfile>={
  hokkaido:{region:"hokkaido",prefecture:["Hokkaido","北海道","北海道","홋카이도","北海道"],coordinateLevel:"prefecture"},
  akita:{region:"tohoku",prefecture:["Akita","秋田県","秋田縣","아키타현","秋田县"],coordinateLevel:"prefecture"},
  yuzawa:{region:"tohoku",prefecture:["Akita","秋田県","秋田縣","아키타현","秋田县"],municipality:["Yuzawa","湯沢市","湯澤市","유자와시","汤泽市"],coordinateLevel:"city"},
  sendai:{region:"tohoku",prefecture:["Miyagi","宮城県","宮城縣","미야기현","宫城县"],municipality:["Sendai","仙台市","仙台市","센다이시","仙台市"],coordinateLevel:"city"},
  shizugawa:{region:"tohoku",prefecture:["Miyagi","宮城県","宮城縣","미야기현","宫城县"],municipality:["Shizugawa / Minamisanriku","南三陸町・志津川","南三陸町・志津川","미나미산리쿠・시즈가와","南三陆町·志津川"],coordinateLevel:"area"},
  miyako:{region:"tohoku",prefecture:["Iwate","岩手県","岩手縣","이와테현","岩手县"],municipality:["Miyako","宮古市","宮古市","미야코시","宫古市"],coordinateLevel:"city"},
  "yamagata-planned":{region:"tohoku",prefecture:["Yamagata","山形県","山形縣","야마가타현","山形县"],municipality:["Yamagata","山形市周辺","山形市周邊","야마가타시 일대","山形市周边"],coordinateLevel:"area"},
  niigata:{region:"koshinetsu-hokuriku",prefecture:["Niigata","新潟県","新潟縣","니가타현","新潟县"],coordinateLevel:"prefecture"},
  ibaraki:{region:"kanto",prefecture:["Ibaraki","茨城県","茨城縣","이바라키현","茨城县"],coordinateLevel:"prefecture"},
  tochigi:{region:"kanto",prefecture:["Tochigi","栃木県","栃木縣","도치기현","栃木县"],coordinateLevel:"prefecture"},
  saitama:{region:"kanto",prefecture:["Saitama","埼玉県","埼玉縣","사이타마현","埼玉县"],coordinateLevel:"prefecture"},
  kazo:{region:"kanto",prefecture:["Saitama","埼玉県","埼玉縣","사이타마현","埼玉县"],municipality:["Kazo","加須市","加須市","가조시","加须市"],coordinateLevel:"city"},
  harayama:{region:"kanto",prefecture:["Saitama","埼玉県","埼玉縣","사이타마현","埼玉县"],municipality:["Harayama / Saitama","さいたま市・原山","埼玉市・原山","사이타마시・하라야마","埼玉市·原山"],coordinateLevel:"area"},
  kozaki:{region:"kanto",prefecture:["Chiba","千葉県","千葉縣","지바현","千叶县"],municipality:["Kozaki","神崎町","神崎町","고자키마치","神崎町"],coordinateLevel:"area"},
  kawasaki:{region:"kanto",prefecture:["Kanagawa","神奈川県","神奈川縣","가나가와현","神奈川县"],municipality:["Kawasaki","川崎市","川崎市","가와사키시","川崎市"],coordinateLevel:"city"},
  takahama:{region:"tokai",prefecture:["Aichi","愛知県","愛知縣","아이치현","爱知县"],municipality:["Takahama","高浜市","高濱市","다카하마시","高滨市"],coordinateLevel:"city"},
  toyota:{region:"tokai",prefecture:["Aichi","愛知県","愛知縣","아이치현","爱知县"],municipality:["Toyota","豊田市","豐田市","도요타시","丰田市"],coordinateLevel:"city"},
  ise:{region:"tokai",prefecture:["Mie","三重県","三重縣","미에현","三重县"],municipality:["Ise","伊勢市","伊勢市","이세시","伊势市"],coordinateLevel:"city"},
  osaka:{region:"kansai",prefecture:["Osaka","大阪府","大阪府","오사카부","大阪府"],municipality:["Osaka","大阪市周辺","大阪市周邊","오사카시 일대","大阪市周边"],coordinateLevel:"area"},
  kobe:{region:"kansai",prefecture:["Hyogo","兵庫県","兵庫縣","효고현","兵库县"],municipality:["Kobe","神戸市","神戶市","고베시","神户市"],coordinateLevel:"city"},
  tatsuno:{region:"kansai",prefecture:["Hyogo","兵庫県","兵庫縣","효고현","兵库县"],municipality:["Tatsuno","たつの市","龍野市","다쓰노시","龙野市"],coordinateLevel:"city"},
  saga:{region:"kyushu",prefecture:["Saga","佐賀県","佐賀縣","사가현","佐贺县"],municipality:["Saga","佐賀市周辺","佐賀市周邊","사가시 일대","佐贺市周边"],coordinateLevel:"area",page:{ja:"/ja/saga"}},
  okawa:{region:"kyushu",prefecture:["Fukuoka","福岡県","福岡縣","후쿠오카현","福冈县"],municipality:["Okawa","大川市","大川市","오카와시","大川市"],coordinateLevel:"city",page:{ja:"/ja/fukuoka"}},
  kagoshima:{region:"kyushu",prefecture:["Kagoshima","鹿児島県","鹿兒島縣","가고시마현","鹿儿岛县"],municipality:["Kagoshima","鹿児島市","鹿兒島市","가고시마시","鹿儿岛市"],coordinateLevel:"city"},
  okinawa:{region:"okinawa",prefecture:["Okinawa","沖縄県","沖繩縣","오키나와현","冲绳县"],municipality:["Okinawa City","沖縄市","沖繩市","오키나와시","冲绳市"],coordinateLevel:"city"},
  tomigusuku:{region:"okinawa",prefecture:["Okinawa","沖縄県","沖繩縣","오키나와현","冲绳县"],municipality:["Tomigusuku","豊見城市","豐見城市","도미구스쿠시","丰见城市"],coordinateLevel:"city"},
  itoman:{region:"okinawa",prefecture:["Okinawa","沖縄県","沖繩縣","오키나와현","冲绳县"],municipality:["Itoman","糸満市","糸滿市","이토만시","糸满市"],coordinateLevel:"city"},
  nanjo:{region:"okinawa",prefecture:["Okinawa","沖縄県","沖繩縣","오키나와현","冲绳县"],municipality:["Nanjo","南城市","南城市","난조시","南城市"],coordinateLevel:"city"},
  ishigaki:{region:"okinawa",prefecture:["Okinawa","沖縄県","沖繩縣","오키나와현","冲绳县"],municipality:["Ishigaki","石垣市","石垣市","이시가키시","石垣市"],coordinateLevel:"city"},
};
const typeNames={en:{clinic:"Clinic",camp:"Camp","3x3":"3x3",school:"School"},ja:{clinic:"クリニック",camp:"キャンプ","3x3":"3x3",school:"スクール"},"zh-tw":{clinic:"訓練營",camp:"培育營","3x3":"3x3",school:"課程"},"zh-cn":{clinic:"训练营",camp:"培育营","3x3":"3x3",school:"课程"},ko:{clinic:"클리닉",camp:"캠프","3x3":"3x3",school:"스쿨"}} as const;
const record=(id:string,lon:number,lat:number,name:Text4,activities:ActivityType[],example:Text4):MapPoint=>({id,lon,lat,name,status:"activity",activities,detail:(["en","ja","zh-tw","ko","zh-cn"] as Locale[]).map((l,i)=>`${activities.map(x=>typeNames[l][x]).join(l==="ja"||l==="zh-tw"||l==="zh-cn"?"／":" / ")}. ${example[i]}`) as unknown as Text4});


// Canonical source: Google Drive “RBA 統合運営コントロール 2026” → 日本地図_活動地域 A2:H26.
// Coordinates are representative city/region positions, never venue entrances.
export const japanPoints:MapPoint[]=[
 record("hokkaido",142.46,43.38,["Hokkaido","北海道","北海道","홋카이도","北海道"],["camp"],["Youth development camp.","北海道での育成キャンプ。","北海道青少年培育營。","홋카이도 유소년 육성 캠프.","北海道青少年培育营。"]),
 record("akita",140.10,39.72,["Akita","秋田","秋田","아키타","秋田"],["clinic","3x3"],["Clinic and BACKBONE programme.","クリニック、BACKBONEを開催。","訓練營與BACKBONE活動。","클리닉 및 BACKBONE 프로그램.","训练营与BACKBONE活动。"]),
 record("yuzawa",140.49,39.16,["Yuzawa · Akita","秋田・湯沢","秋田・湯澤","아키타・유자와","秋田·汤泽"],["clinic"],["RBA Basketball Clinic.","湯沢でRBAクリニックを開催。","湯澤RBA訓練營。","유자와 RBA 클리닉.","汤泽RBA训练营。"]),
 record("sendai",140.87,38.27,["Sendai · Miyagi","宮城・仙台","宮城・仙台","미야기・센다이","宫城·仙台"],["clinic","camp","school"],["RBA base; clinics, camps and U12 school.","RBAの拠点。クリニック、キャンプ、U12スクールを実施。","RBA基地；訓練營、培育營與U12課程。","RBA 거점; 클리닉, 캠프, U12 스쿨.","RBA基地；训练营、培育营与U12课程。"]),
 record("shizugawa",141.44,38.68,["Shizugawa · Miyagi","宮城・志津川","宮城・志津川","미야기・시즈가와","宫城·志津川"],["camp"],["SHIZUGAWA DEVELOPMENT CAMP 2026.","SHIZUGAWA DEVELOPMENT CAMP 2026。","SHIZUGAWA DEVELOPMENT CAMP 2026。","SHIZUGAWA DEVELOPMENT CAMP 2026.","SHIZUGAWA DEVELOPMENT CAMP 2026。"]),
 record("miyako",141.95,39.64,["Miyako · Iwate","岩手・宮古","岩手・宮古","이와테・미야코","岩手·宫古"],["clinic"],["Miyako 1DAY CLINIC held on 31 October 2026.","2026年10月31日に宮古 1DAY CLINICを開催。","2026年10月31日舉辦宮古一日訓練營。","2026년 10월 31일 미야코 1DAY CLINIC 개최.","2026年10月31日举办宫古一日训练营。"]),
 record("niigata",139.02,37.90,["Niigata","新潟","新潟","니가타","新潟"],["clinic"],["RBA Niigata Clinic.","新潟でRBAクリニックを開催。","新潟RBA訓練營。","니가타 RBA 클리닉.","新潟RBA训练营。"]),
 record("ibaraki",140.45,36.34,["Ibaraki","茨城","茨城","이바라키","茨城"],["clinic","3x3"],["BACKBONE pre-event and clinic.","BACKBONEプレイベント、クリニックを開催。","BACKBONE預備活動與訓練營。","BACKBONE 프리 이벤트 및 클리닉.","BACKBONE预备活动与训练营。"]),
 record("tochigi",139.88,36.57,["Tochigi","栃木","栃木","도치기","栃木"],["clinic"],["RBA skill-up clinic.","スキルアップクリニックを開催。","RBA技能提升訓練營。","RBA 스킬업 클리닉.","RBA技能提升训练营。"]),
 record("saitama",139.65,35.86,["Saitama","埼玉","埼玉","사이타마","埼玉"],["clinic","3x3"],["Clinics and 3x3 programmes.","クリニック、3x3プログラムを開催。","訓練營與3x3活動。","클리닉 및 3x3 프로그램.","训练营与3x3活动。"]),
 record("kazo",139.60,36.13,["Kazo · Saitama","埼玉・加須","埼玉・加須","사이타마・가조","埼玉·加须"],["3x3"],["3x3 basketball class.","3x3バスケットボール教室を開催。","3x3籃球課程。","3x3 농구 교실.","3x3篮球课程。"]),
 record("harayama",139.69,35.87,["Harayama · Saitama","埼玉・原山","埼玉・原山","사이타마・하라야마","埼玉·原山"],["clinic"],["Clinic at Harayama Junior High School.","原山中学校でクリニックを開催。","原山中學訓練營。","하라야마 중학교 클리닉.","原山中学训练营。"]),
 record("kozaki",140.41,35.90,["Kozaki · Chiba","千葉・神崎","千葉・神崎","지바・고자키","千叶·神崎"],["3x3"],["HBC wolves presents BACKBONE Chiba.","HBC wolves presents BACKBONE千葉を開催。","HBC wolves主辦BACKBONE千葉。","HBC wolves 주최 BACKBONE 지바.","HBC wolves主办BACKBONE千叶。"]),
 record("kawasaki",139.70,35.53,["Kawasaki · Kanagawa","神奈川・川崎","神奈川・川崎","가나가와・가와사키","神奈川·川崎"],["clinic"],["RBA clinic and U12 Development Camp.","クリニック、U12 DEVELOPMENT CAMPを開催。","RBA訓練營與U12培育營。","RBA 클리닉 및 U12 Development Camp.","RBA训练营与U12培育营。"]),
 record("takahama",136.99,34.93,["Takahama · Aichi","愛知・高浜","愛知・高濱","아이치・다카하마","爱知·高滨"],["clinic"],["RBA Summer Clinic in Takahama.","高浜でSUMMER CLINICを開催。","高濱夏季訓練營。","다카하마 Summer Clinic.","高滨夏季训练营。"]),
 record("toyota",137.16,35.08,["Toyota · Aichi","愛知・豊田","愛知・豐田","아이치・도요타","爱知·丰田"],["clinic","3x3"],["Aichi clinic and BACKBONE.","愛知でクリニック、BACKBONEを開催。","愛知訓練營與BACKBONE。","아이치 클리닉 및 BACKBONE.","爱知训练营与BACKBONE。"]),
 record("ise",136.73,34.49,["Ise · Mie","三重・伊勢","三重・伊勢","미에・이세","三重·伊势"],["clinic","3x3"],["BACKBONE 3x3 × RBA Ise Clinic.","BACKBONE 3x3とRBA伊勢クリニックを開催。","BACKBONE 3x3 × RBA伊勢訓練營。","BACKBONE 3x3 × RBA 이세 클리닉.","BACKBONE 3x3 × RBA伊势训练营。"]),
 record("osaka",135.50,34.69,["Osaka","大阪","大阪","오사카","大阪"],["clinic"],["RBA Osaka Clinic.","大阪でRBAクリニックを開催。","大阪RBA訓練營。","오사카 RBA 클리닉.","大阪RBA训练营。"]),
 record("kobe",135.20,34.69,["Kobe · Hyogo","兵庫・神戸","兵庫・神戶","효고・고베","兵库·神户"],["clinic","3x3"],["U15 clinic and BACKBONE Kobe.","U15クリニック、BACKBONE神戸を開催。","U15訓練營與BACKBONE神戶。","U15 클리닉 및 BACKBONE 고베.","U15训练营与BACKBONE神户。"]),
 record("tatsuno",134.55,34.86,["Tatsuno · Hyogo","兵庫・たつの","兵庫・龍野","효고・다쓰노","兵库·龙野"],["camp"],["Tatsuno Development Camp held in November 2026.","2026年11月にたつの育成キャンプを開催。","2026年11月舉辦龍野培育營。","2026년 11월 다쓰노 육성 캠프를 개최.","2026年11月举办龙野培育营。"]),
 record("saga",130.30,33.25,["Saga","佐賀","佐賀","사가","佐贺"],["clinic","camp"],["2DAYS CAMP and clinics.","2DAYS CAMP、クリニックを継続開催。","兩日培育營與訓練營。","2DAYS CAMP 및 클리닉.","两日培育营与训练营。"]),
 record("okawa",130.38,33.21,["Okawa · Fukuoka","福岡・大川","福岡・大川","후쿠오카・오카와","福冈·大川"],["camp"],["Saga × Okawa 2DAYS DEVELOPMENT CAMP.","佐賀 × 大川 2DAYS DEVELOPMENT CAMPを開催。","佐賀・大川兩日培育營。","사가・오카와 2DAYS DEVELOPMENT CAMP.","佐贺·大川两日培育营。"]),
 record("kagoshima",130.56,31.59,["Kagoshima","鹿児島","鹿兒島","가고시마","鹿儿岛"],["clinic"],["BASTET × RBA clinic held on 29 November 2026.","2026年11月29日にBASTET × RBAクリニックを開催。","2026年11月29日舉辦BASTET × RBA訓練營。","2026년 11월 29일 BASTET × RBA 클리닉 개최.","2026年11月29日举办BASTET × RBA训练营。"]),
 record("okinawa",127.81,26.33,["Okinawa City","沖縄市","沖繩市","오키나와시","冲绳市"],["clinic"],["RBA Basketball Clinic.","沖縄市でRBAクリニックを開催。","沖繩市RBA訓練營。","오키나와시 RBA 클리닉.","冲绳市RBA训练营。"]),
 record("tomigusuku",127.67,26.16,["Tomigusuku · Okinawa","沖縄・豊見城","沖繩・豐見城","오키나와・도미구스쿠","冲绳·丰见城"],["clinic"],["RBA Tomigusuku Clinic.","豊見城でRBAクリニックを開催。","沖繩豐見城訓練營。","도미구스쿠 RBA 클리닉.","冲绳丰见城训练营。"]),
 record("itoman",127.67,26.12,["Itoman · Okinawa","沖縄・糸満","沖繩・糸滿","오키나와・이토만","冲绳·糸满"],["3x3"],["BACKBONE 3x3 Chapter Round 1.","BACKBONE 3x3 CHAPTER Round1を開催。","BACKBONE 3x3 CHAPTER Round1。","BACKBONE 3x3 CHAPTER Round1.","BACKBONE 3x3 CHAPTER Round1。"]),
 record("ishigaki",124.16,24.34,["Ishigaki Island","石垣島","石垣島","이시가키섬","石垣岛"],["clinic","camp"],["Clinics and camps on Ishigaki Island.","石垣島でクリニック、キャンプを開催。","石垣島訓練營與培育營。","이시가키섬 클리닉 및 캠프.","石垣岛训练营与培育营。"]),
 record("nanjo",127.77,26.16,["Nanjo · Okinawa","沖縄・南城","沖繩・南城","오키나와・난조","冲绳·南城"],["camp"],["On-ball defence specialised camp.","オンボールディフェンス特化キャンプを開催。","持球防守專項培育營。","온볼 디펜스 특화 캠프.","持球防守专项培育营。"]),
];
export const plannedJapanPoints:MapPoint[]=[
 {id:"yamagata-planned",lon:140.34,lat:38.25,name:["Yamagata · planned","山形・開催予定","山形・預定活動","야마가타・개최 예정","山形·预定活动"],status:"planned",activities:["clinic"],detail:["1Day Clinic planned for 24 October 2026; not included in the 25-location record.","2026年10月24日に1Day Clinicを予定。活動実績25地点には含めていません。","預定2026年10月24日一日訓練營；不計入25個活動地點。","2026년 10월 24일 1Day Clinic 예정. 25개 활동 실적에는 미포함.","预定2026年10月24日一日训练营；不计入25个活动地点。"]}
];
export const worldPoints:MapPoint[]=[
 {id:"taiwan",lon:121.56,lat:25.08,name:["Taipei · Taiwan","台湾・台北","台灣・台北","대만・타이베이","台湾·台北"],status:"partner",detail:["SPARTANS · verified youth basketball collaboration.","SPARTANSと育成年代で連携しています。","SPARTANS；已確認的青少年籃球合作。","SPARTANS. 확인된 유소년 농구 협력.","SPARTANS；已确认的青少年篮球合作。"]},
 {id:"malaysia",lon:101.69,lat:3.14,name:["Malaysia","マレーシア","馬來西亞","말레이시아","马来西亚"],status:"partner",statusLabel:["Partner","提携パートナー","合作夥伴","제휴 파트너","合作伙伴"],detail:["MVP Basketball Academy · official partnership. Joint clinics and youth exchange are being prepared together.","MVP Basketball Academyと業務提携を結んでいます。共同クリニックや育成年代の交流機会を一緒に検討しています。","MVP Basketball Academy；已締結業務合作，正共同籌備聯合訓練與青少年交流。","MVP Basketball Academy와 업무 제휴를 맺고, 공동 클리닉과 유소년 교류를 함께 준비하고 있습니다.","MVP Basketball Academy；已缔结业务合作，正共同筹备联合训练与青少年交流。"]},
 {id:"indonesia",lon:106.85,lat:-6.21,name:["Indonesia","インドネシア","印尼","인도네시아","印尼"],status:"discussion",statusLabel:["Initial meeting complete","初回面談済み","已完成首次會談","첫 미팅 완료","已完成首次会谈"],detail:["AirOne Basketball Club · initial online meeting completed.","AirOne Basketball Clubと初回オンライン面談を実施済み。","AirOne Basketball Club；已完成首次線上會談。","AirOne Basketball Club. 첫 온라인 미팅 완료.","AirOne Basketball Club；已完成首次在线会谈。"]},
 {id:"korea",lon:126.98,lat:37.57,name:["South Korea","韓国","韓國","대한민국","韩国"],status:"discussion",statusLabel:["In discussion","連携を協議中","協議中","협의 중","协议中"],detail:["HIGH RAISE and PLAYGROUND · coach and youth-development relationship discussions.","HIGH RAISE、PLAYGROUNDと、指導者・育成年代の連携について協議中。","HIGH RAISE、PLAYGROUND；洽談教練與青少年培育合作。","HIGH RAISE, PLAYGROUND. 코치 및 유소년 육성 협력 협의 중.","HIGH RAISE、PLAYGROUND；洽谈教练与青少年培育合作。"]},
 {id:"philippines",lon:120.98,lat:14.60,name:["Philippines","フィリピン","菲律賓","필리핀","菲律宾"],status:"discussion",statusLabel:["Exchange discussion started","交流を検討中","已展開交流討論","교류 협의 시작","已展开交流讨论"],detail:["Youth basketball representatives · exchange discussions started.","育成年代のバスケットボール関係者と、交流に向けた協議を開始。","已與青少年籃球相關人士展開交流討論。","유소년 농구 관계자와 교류 협의 시작.","已与青少年篮球相关人士展开交流讨论。"]},
 {id:"guam",lon:144.79,lat:13.44,name:["Guam","グアム","關島","괌","关岛"],status:"discussion",statusLabel:["Meeting coordination","面談を調整中","洽談會面中","미팅 조율 중","洽谈会面中"],detail:["Basketball representative contact · relationship and meeting discussions.","現地のバスケットボール関係者と、面談・連携に向けて協議中。","正與當地籃球相關人士洽談會面與合作。","현지 농구 관계자와 미팅 및 협력 협의 중.","正与当地篮球相关人士洽谈会面与合作。"]},
];
