import type { Locale } from "./site-frame";
import { localePath } from "./site-frame";
import { tr, type Text4 } from "./network-data";
import styles from "./coaching-record.module.css";

const labels = {
  title: ["Coaching experience, on the court.", "国内外で積み重ねてきた指導実績", "在日本與海外累積的執教實績", "국내외 코칭 활동 기록"] as Text4,
  intro: ["From local clubs in Japan to international youth development, Masato Nishio combines player development, coach education, 3x3 and physical preparation.", "西尾優人は全国巡回型のクリニック、クラブ運営、指導者教育、3x3、身体づくりを一体として展開しています。", "西尾優人結合日本全國巡迴培訓、球隊營運、教練教育、3x3及體能訓練，並拓展國際交流。", "니시오 마사토는 전국 순회 클리닉, 클럽 운영, 코치 교육, 3x3와 신체 훈련을 함께 운영합니다."] as Text4,
  metrics: [["Cumulative participations", "延べ参加者", "累計參與人次", "누적 참가 연인원"],["Reported activity regions", "活動地域", "活動地區", "활동 지역"],["Clubs operated", "クラブ運営実績", "球隊營運實績", "클럽 운영 실적"],["Malaysia sessions · Oct 2026", "マレーシア指導・2026年10月", "馬來西亞培訓・2026年10月", "말레이시아 지도·2026년 10월"]] as Text4[],
  note: ["RBA 2025–2026 activity report: participations are not unique athletes; 22 regions are the historical reporting baseline, not the current number of cities. Malaysia: October 2026 session records.", "RBAの2025〜2026年活動報告に基づく延べ人数・地域数・クラブ運営実績です。22地域は過去の集計であり、現在の訪問都市数ではありません。マレーシアは2026年10月の実施記録です。", "依RBA 2025–2026活動報告：參與人次並非不重複人數；22個地區為歷史統計，非現時到訪城市數。馬來西亞為2026年10月紀錄。", "RBA 2025~2026 활동 보고 기준입니다. 연인원은 고유 참가자 수가 아니며, 22개 지역은 과거 집계로 현재 방문 도시 수가 아닙니다. 말레이시아는 2026년 10월 기록입니다."] as Text4,
  japan: ["Japan · selected delivery records", "日本全国｜開催後の記録を確認した活動", "日本全國｜已確認活動紀錄", "일본 전국｜실시 기록이 확인된 활동"] as Text4,
  locations: ["Historical activity locations", "過去の活動・開催地記録", "歷年活動地點紀錄", "과거 활동 지역 기록"] as Text4,
  locationNote: ["These are selected locations from RBA reports and operational records. Individual completion is not verified for every location; this is not a city or clinic total.", "活動報告・運営台帳に掲載された主な地名です。個別開催の完了確認が残る地点を含み、訪問都市数や開催回数ではありません。", "以下為活動報告與營運紀錄中的主要地點；部分尚未逐場核實，不代表到訪城市或活動次數。", "활동 보고와 운영 기록에 나온 주요 지역입니다. 일부는 개별 실시 확인이 남아 있으며 방문 도시나 개최 횟수를 뜻하지 않습니다."] as Text4,
  international: ["International field experience", "海外での活動実績", "海外執教與交流實績", "해외 지도 및 교류 실적"] as Text4,
  credentials: ["Career & qualifications", "競技歴・資格・事業経歴", "競技經歷、資格與事業", "선수 경력·자격·사업 경력"] as Text4,
  philosophy: ["Teamwork & hard work", "チームワークとハードワーク", "團隊合作與努力", "팀워크와 하드워크"] as Text4,
  philosophyBody: ["Develop players who read, decide, execute and reflect. Individual skills matter when they help the team; hard work means purposeful effort, not punishment.", "認知・判断・実行・振り返りを育てる。個人技はチームの中で生かし、ハードワークは罰ではなく、目的のある努力として教えます。", "培養閱讀比賽、判斷、執行與反思的能力。個人技術應服務團隊；努力不是懲罰，而是有目的的投入。", "인지·판단·실행·성찰을 기릅니다. 개인 기술은 팀을 위해 활용하고, 하드워크는 처벌이 아닌 목적 있는 노력으로 가르칩니다."] as Text4,
  taiwan: ["Taiwan programmes & exchange", "台湾での活動・交流", "台灣培訓與交流", "대만 활동 및 교류"] as Text4,
  profile: ["Full coaching profile", "創設者の指導実績を見る", "查看完整執教履歷", "전체 코칭 프로필 보기"] as Text4,
  contact: ["Discuss a clinic or partnership", "クリニック・国際連携を相談する", "洽詢培訓或國際合作", "클리닉·국제 협력 문의"] as Text4,
  talks: ["Discussion only — not a confirmed programme", "協議段階｜開催確定ではありません", "洽談階段｜尚未確認舉辦", "협의 단계｜개최 미확정"] as Text4,
};

type Entry = { date: string; title: Text4; body: Text4 };
const japan: Entry[] = [
 {date:"2026",title:["Ishigaki, Okinawa","沖縄・石垣市","沖繩・石垣市","오키나와·이시가키"],body:["96 participants after deduplication, as recorded in the final settlement.","最終精算記録で重複除外後96名。","依最終結算紀錄，去除重複後96人。","최종 정산 기록 기준 중복 제외 96명."]},
 {date:"2026-10-24",title:["Kaminoyama, Yamagata","山形・上山市（蔵王）","山形・上山市（藏王）","야마가타·가미노야마"],body:["One-day youth clinic at ZAO Tairagura; post-event feedback received.","ZAOたいらぐらで1DAYクリニックを実施。参加後アンケートあり。","於ZAO Tairagura舉辦一日培訓，並收集活動後回饋。","ZAO Tairagura에서 1일 클리닉 실시, 참가 후 피드백 수집."]},
 {date:"2026-10-31",title:["Miyako, Iwate","岩手・宮古市","岩手・宮古市","이와테·미야코"],body:["Youth clinic with BiilDact Basketball Academy.","BiilDact Basketball Academyとの育成クリニック。","與BiilDact Basketball Academy合作舉辦培訓。","BiilDact Basketball Academy와 유소년 클리닉 실시."]},
 {date:"2026-11-14",title:["Southern Okinawa","沖縄南部","沖繩南部","오키나와 남부"],body:["Youth clinic with player and parent feedback.","育成クリニックを実施。選手・保護者の参加後記録あり。","舉辦青少年培訓，並收集球員及家長回饋。","유소년 클리닉 실시 및 선수·보호자 피드백."]},
 {date:"2026-11",title:["Tatsuno, Hyogo","兵庫・たつの市","兵庫・龍野市","효고·다쓰노"],body:["Development camp; post-event follow-up.","育成キャンプ。開催後の振り返り・案内あり。","培育營及活動後回顧。","육성 캠프 및 행사 후 회고."]},
 {date:"2026-11-29",title:["Kagoshima City","鹿児島市","鹿兒島市","가고시마시"],body:["BASTET × RBA clinic at Kinkowan High School; post-event settlement records.","錦江湾高校でBASTET × RBAクリニックを実施。開催後精算記録あり。","於錦江灣高中舉辦BASTET × RBA培訓，留有活動後結算紀錄。","긴코완 고교에서 BASTET × RBA 클리닉 실시 및 정산 기록."]},
];
const taiwan: Entry[] = [
 {date:"2026-08",title:["Okinawa · Japan–Taiwan exchange","沖縄｜日台交流","沖繩｜台日交流","오키나와｜일본·대만 교류"],body:["Basketball exchange involving Taiwan in Okinawa.","沖縄で台湾とのバスケットボール交流を実施。","於沖繩進行台日籃球交流。","오키나와에서 대만과 농구 교류 실시."]},
 {date:"2026-09-17",title:["SPARTANS Academy","SPARTANS Academy","SPARTANS Academy","SPARTANS Academy"],body:["The academy publicly announced its relationship with RBA.","SPARTANSがRBAとの連携を公式発表。","SPARTANS公開宣布與RBA的合作關係。","SPARTANS가 RBA와의 협력 관계를 공식 발표."]},
 {date:"2026-10-09–12",title:["Taipei · U14 girls exchange","台北｜U14女子育成交流","台北｜U14女子培育交流","타이베이｜U14 여자 육성 교류"],body:["Training and game experiences with the local academy.","現地アカデミーとの合同練習・試合を通じた育成交流。","與當地學院共同訓練及比賽。","현지 아카데미와 합동 훈련 및 경기 교류."]},
 {date:"2026-10-11",title:["Linkou, New Taipei City","新北市林口｜新林小学校","新北市林口｜新林國小","신베이시 린커우｜신린 초등학교"],body:["Two-hour youth clinic delivered by Masato Nishio with local support.","西尾優人が現地協力のもと2時間の育成年代クリニックを実施。","西尾優人在當地協助下帶領兩小時青少年培訓。","현지 협력으로 니시오 마사토가 2시간 유소년 클리닉 지도."]},
 {date:"2026-10-12",title:["VBL / EMPOWER","VBL／EMPOWER","VBL／EMPOWER","VBL / EMPOWER"],body:["Discussions on future youth development exchange.","今後の育成交流について協議。","洽談未來青少年培育交流。","향후 유소년 육성 교류 협의."]},
];
const overseas: Entry[] = [
 {date:"2026-10-16–18",title:["Penang, Malaysia","マレーシア・ペナン","馬來西亞・檳城","말레이시아·페낭"],body:["Seven clinics with local coaching support, including SuperHoop.","SuperHoopなど現地関係者と協力し、7回のクリニックを実施。","與SuperHoop等當地夥伴合作，共舉辦7場培訓。","SuperHoop 등 현지 관계자와 협력하여 7회 클리닉 실시."]},
 {date:"2026-10",title:["Kuala Lumpur, Malaysia","マレーシア・クアラルンプール","馬來西亞・吉隆坡","말레이시아·쿠알라룸푸르"],body:["MVP Basketball Academy: two coach workshops and four player sessions.","MVP Basketball Academyと指導者講習2回・選手クリニック4回を実施。","與MVP Basketball Academy舉辦2場教練研習及4場球員培訓。","MVP Basketball Academy와 코치 교육 2회 및 선수 클리닉 4회 실시."]},
 {date:"2026-12",title:["Penang · youth development","ペナン｜育成年代の指導","檳城｜青少年培育","페낭｜유소년 지도"],body:["On-court youth coaching, including U15 girls; additional future visits remain subject to coordination.","U15女子などの現地指導。今後の訪問・開催は別途調整。","現場青少年培訓，包括U15女子；後續活動另行協調。","U15 여자 등 현지 지도. 향후 방문 및 행사는 별도 협의."]},
 {date:"2026-11-25",title:["Torsten Loibl · coach education","Torsten Loibl｜指導者教育","Torsten Loibl｜教練教育","Torsten Loibl｜코치 교육"],body:["Hosted the second online coach education clinic.","海外指導者を招いたオンライン指導者講習Vol.2を主催。","主辦第二場國際線上教練研習。","해외 코치 초청 온라인 지도자 클리닉 Vol.2 주최."]},
];
const places: Text4[] = [
 ["Hokkaido / Tohoku","北海道・東北","北海道・東北","홋카이도·도호쿠"],
 ["Kanto / Niigata","関東・新潟","關東・新潟","간토·니가타"],
 ["Tokai / Kansai","東海・関西","東海・關西","도카이·간사이"],
 ["Kyushu / Okinawa","九州・沖縄","九州・沖繩","규슈·오키나와"],
];
const placeNames: Text4[] = [
 ["Hokkaido, Aomori, Akita, Daisen, Yuzawa, Oga, Miyako, Sendai, Minamisanriku, Kaminoyama","北海道、青森、秋田、大仙、湯沢、男鹿、宮古、仙台、南三陸、上山","北海道、青森、秋田、大仙、湯澤、男鹿、宮古、仙台、南三陸、上山","홋카이도, 아오모리, 아키타, 다이센, 유자와, 오가, 미야코, 센다이, 미나미산리쿠, 가미노야마"],
 ["Ibaraki, Tochigi, Niigata, Kazo, Saitama (Harayama), Kozaki, Kawasaki","茨城、栃木、新潟、加須、さいたま（原山）、神崎、川崎","茨城、栃木、新潟、加須、埼玉（原山）、神崎、川崎","이바라키, 도치기, 니가타, 가조, 사이타마(하라야마), 고자키, 가와사키"],
 ["Kasugai, Takahama, Toyota, Ise, Osaka, Kobe, Tatsuno","春日井、高浜、豊田、伊勢、大阪、神戸、たつの","春日井、高濱、豐田、伊勢、大阪、神戶、龍野","가스가이, 다카하마, 도요타, 이세, 오사카, 고베, 다쓰노"],
 ["Saga, Okawa, Kagoshima, Okinawa City, Tomigusuku, Itoman, Nanjo, Ishigaki","佐賀、大川、鹿児島、沖縄市、豊見城、糸満、南城、石垣","佐賀、大川、鹿兒島、沖繩市、豐見城、糸滿、南城、石垣","사가, 오카와, 가고시마, 오키나와시, 도미구스쿠, 이토만, 난조, 이시가키"],
];
const career: Text4[] = [
 ["Tohoku regional selection / National Sports Festival playing experience; basketball development experience in Germany, including Sports Elite Academy and the Chemnitz 99ers environment.","東北選抜・国体出場。ドイツのSports Elite AcademyおよびChemnitz 99ersに関連する競技・育成環境で経験。","東北代表選拔、日本國民體育大會出場；於德國Sports Elite Academy及Chemnitz 99ers相關環境累積經驗。","도호쿠 선발 및 국민체육대회 출전. 독일 Sports Elite Academy와 Chemnitz 99ers 관련 환경에서 경험."],
 ["RBA founded in 2018; Riot Training Base opened in May 2020; BACKBONE 3x3 development projects.","2018年RBA創設、2020年5月RTB開業。BACKBONE 3x3育成事業。","2018年創立RBA，2020年5月開設RTB；BACKBONE 3x3培育事業。","2018년 RBA 설립, 2020년 5월 RTB 개업. BACKBONE 3x3 육성 사업."],
 ["NSCA-CPT and DBB Level C coaching qualification (as recorded in the professional CV); Miyagi basketball 3x3 board experience.","NSCA-CPT・ドイツバスケットボール連盟DBB C級指導資格の取得歴（職務経歴書記載）。宮城県バスケットボール協会3x3理事経験。","NSCA-CPT及德國籃協DBB C級教練資格取得經歷（依履歷）；宮城縣籃協3x3理事經驗。","NSCA-CPT 및 독일농구연맹 DBB C급 지도 자격 취득 이력(경력서 기준). 미야기 농구협회 3x3 이사 경험."],
];
function Timeline({entries,locale}:{entries:Entry[];locale:Locale}) {
 return <div className={styles.timeline}>{entries.map((entry)=><article key={entry.date+entry.title[0]}><span>{entry.date}</span><div><h3>{tr(entry.title,locale)}</h3><p>{tr(entry.body,locale)}</p>{entry.title[0]==="VBL / EMPOWER"&&<small>{tr(labels.talks,locale)}</small>}</div></article>)}</div>;
}
export function TaiwanFieldRecord({locale}:{locale:Locale}){
 return <Timeline entries={taiwan} locale={locale}/>;
}
export function CoachingRecord({locale,internationalOnly=false}:{locale:Locale;internationalOnly?:boolean}){
 return <section className={styles.record} id="coaching-record" aria-labelledby="coaching-record-title">
 <p className={styles.kicker}>MASATO NISHIO / FIELD RECORD · DEC 2026</p>
 <h2 id="coaching-record-title">{tr(internationalOnly?labels.international:labels.title,locale)}</h2>
 <p className={styles.lead}>{tr(labels.intro,locale)}</p>
 {!internationalOnly&&<><div className={styles.metrics}>{["4,000+","22","5","13"].map((value,i)=><div key={value}><strong>{value}</strong><span>{tr(labels.metrics[i],locale)}</span></div>)}</div><p className={styles.note}>{tr(labels.note,locale)}</p>
 <h3 className={styles.subhead}>{tr(labels.japan,locale)}</h3><Timeline entries={japan} locale={locale}/>
 <h3 className={styles.subhead}>{tr(labels.locations,locale)}</h3><div className={styles.regions}>{places.map((place,i)=><article key={place[0]}><h4>{tr(place,locale)}</h4><p>{tr(placeNames[i],locale)}</p></article>)}</div><p className={styles.note}>{tr(labels.locationNote,locale)}</p><a className={styles.link} href={locale==="ja"?"/ja/regions":localePath(locale)+"#network"}>{({en:"Explore the national activity map",ja:"全国活動マップを見る","zh-tw":"查看日本全國活動地圖",ko:"전국 활동 지도 보기"})[locale]} ↗</a></>}
 <h3 className={styles.subhead}>{tr(labels.taiwan,locale)}</h3><TaiwanFieldRecord locale={locale}/><a className={styles.link} href={localePath(locale,"taiwan")}>{tr(labels.taiwan,locale)} ↗</a>
 <h3 className={styles.subhead}>{tr(labels.international,locale)} — Malaysia / Coach education</h3><Timeline entries={overseas} locale={locale}/>
 {!internationalOnly&&<><h3 className={styles.subhead}>{tr(labels.credentials,locale)}</h3><ul className={styles.career}>{career.map(item=><li key={item[0]}>{tr(item,locale)}</li>)}</ul><h3 className={styles.subhead}>{tr(labels.philosophy,locale)}</h3><p className={styles.lead}>{tr(labels.philosophyBody,locale)}</p></>}
 <div className={styles.actions}>{internationalOnly&&<a className={styles.link} href={localePath(locale,"about")+"#coaching-record"}>{tr(labels.profile,locale)} ↗</a>}<a className={styles.link} href={localePath(locale,"contact")}>{tr(labels.contact,locale)} ↗</a></div>
 </section>;
}
