import type { Metadata } from "next";
import Image from "next/image";
import { PaymentHelp, RegistrationJourney } from "@/components/payment-help";
import styles from "@/components/event-registration.module.css";

/**
 * Localized RIZEHOPE JAPAN 2027 event page (zh-tw / ko / zh-cn / mn).
 * Full translation of the Japanese source page
 * (app/ja/international/rizehope-japan-2027/page.tsx), including the
 * festival-experience panels that the Japanese page renders through
 * RizehopeFestivalExperience. Prices and the deposit/balance structure are
 * copied from the Japanese page unchanged.
 */
export type RizehopeLocale = "zh-tw" | "ko" | "zh-cn" | "mn" | "en";

const domesticApplication = "https://form.jotform.com/263223566035050";
const unitedInterest = "https://form.jotform.com/263243952545057";
const overseasForm = "https://form.jotform.com/263325036938057";
const sponsorForm = "https://form.jotform.com/263222129730046";
const sponsorPageLabel: Record<RizehopeLocale, string> = {
  "zh-tw": "贊助詳情（贊助金用途・權益・冠名合作夥伴¥500,000（提案））",
  ko: "후원 상세 보기(후원금 사용처・특전・타이틀 파트너 ¥500,000(안))",
  "zh-cn": "赞助详情（赞助金用途・权益・冠名合作伙伴¥500,000（提案））",
  mn: "Ивээн тэтгэлгийн дэлгэрэнгүй(хөрөнгийн зарцуулалт・эрх・Нэрэмжит түнш ¥500,000(санал))",
  en: "Full sponsorship details (use of funds, benefits and the Title Partner plan ¥500,000, proposal)",
};
const vendorForm = "https://form.jotform.com/263334944010046";
const danceForm = "https://form.jotform.com/263334797237063";
const shirtForm = "https://form.jotform.com/263334807284057";
const teamPlanningForm = "https://form.jotform.com/263277680404056";
const lineLink = "https://lin.ee/5l1YG8N";
const contactMail = "mailto:riot.training.base@gmail.com";

export const rizehopeLang: Record<RizehopeLocale, string> = {
  "zh-tw": "zh-Hant-TW",
  ko: "ko",
  "zh-cn": "zh-CN",
  mn: "mn",
  en: "en",
};

type Copy = {
  date: string; venue: string; deadline: string; tagline1: string; tagline2: string;
  chooseCta: string; navLabel: string; nav: string[]; closedNote: string;
  chooseH: string; chooseNoteTitle: string; chooseNote: string; chooseSmall: string;
  audienceLabel: string;
  audience: { title: string; sub: string; action: string; href: string }[];
  domesticH: string; domesticTitle: string; totalLabel: string; domesticTotal: string;
  depositLabel: string; balanceLabel: string; fee33: string; maxTeams: string;
  stepLabel: string; domesticStep: string; domesticCta: string; refUnknown: string; domesticAfter: string;
  refundSummary: string; domesticRefund: string; policies: string;
  individualH: string; individualTitle: string; individualIntro: string;
  individualTotalLabel: string; individualTotal: string; indDepositLabel: string; indBalanceLabel: string; fee124: string;
  individualNote: string; indStepLabel: string; individualStep: string; individualCta: string; individualSmall: string; mailLabel: string;
  themesH: string; themes: string[]; campH: string; campBody: string; individualAfter: string;
  refund2Summary: string; individualRefund: string;
  bandH: string; bandRows: { when: string; rate: string }[]; bandNote: string;
  photosAlt: [string, string, string];
  overseasH: string; overseasBody: string; overseasFree: string; overseasCta: string; overseasAlt: string; overseasNote: string;
  experienceH: string; experienceIntro: string;
  expCards: { kicker: string; title: string; body: string }[]; experienceSmall: string;
  festKicker: string; festH: string;
  festCards: { tag: string; title: string; body: string }[];
  communityKicker: string; communityH: string; communityBody: string;
  communityCards: { title: string; body: string }[]; communitySmall: string;
  vendorCta: string; sponsorCta: string; danceCta: string; enquiryNote: string;
  teamPlanH: string; teamPlanBody1: string; teamPlanBody2: string; teamPlanSmall: string; teamPlanCta: string;
  businessH: string; businessSponsor: string; businessVendor: string; businessNote: string;
  rosterH: string; rosterBody1: string; rosterBody2: string; rosterLink: string; rosterForm: string;
  storeKicker: string; storeH: string; storeBody: string; storeCta: string; storeSmall: string; storeLink: string;
  festFinalSmall: string; jaPageLink: string;
  partnersH: string; sponsorH: string; sponsorBody: string;
  plans: { name: string; desc: string; price: string }[]; proposal: string; sponsorNote: string;
  vendorsH: string; vendorsBody: string; vendorFixed: string; vendorFixedNote: string; vendorShare: string; vendorShareNote: string; vendorsNote: string;
  performanceH: string; performanceTitle: string; performanceBody: string; performanceBody2: string;
  goodsH: string; goodsTitle: string; goodsPriceLabel: string; goodsPrice: string; goodsBody: string; goodsCta: string;
  spectatorsH: string; spectatorsBody: string; lineCta: string;
  flowH: string; flowBody: string; flowSmall: string; contactCta: string;
  conceptH: string; conceptTitle: string; conceptLead: string;
  conceptPoints: { title: string; body: string }[];
  unitedH: string; unitedBody: string; unitedPointsLine: string; unitedWindow: string; unitedLink: string;
  teamsH: string; teamsLead: string; teamsConfirmedH: string; teamsAdjustingH: string;
  teamsConfirmed: { name: string; note: string }[]; teamsAdjusting: { name: string; note: string }[]; teamsNote: string;
  metaTitle: string; metaDescription: string;
};

const zhtw: Copy = {
  date: "2月27日（六）・28日（日）", venue: "宮城縣・柴田町綜合體育館", deadline: "報名截止：2027年1月12日（二）",
  tagline1: "讓孩子與世界相遇的舞台。", tagline2: "連結籃球、培育、國際交流與地域文化的兩天。規劃邀請日本國內外U12、最多10支球隊。",
  chooseCta: "選擇參加方式", navLabel: "大會頁面導覽", nav: ["概念", "參加・付款", "大會的享受方式", "參賽球隊", "贊助・設攤", "演出洽詢", "紀念T恤", "觀賽"],
  closedNote: "線上新報名已結束。詳情請洽詢 RBA。",
  chooseH: "選擇參加方式", chooseNoteTitle: "每種參加類別的手續不同",
  chooseNote: "日本國內球隊須提交正式報名表，由 RBA 寄送附報名確認編號的個別通知後，繳納33,000日圓預付金；UNITED 個人參加為免費意願登記；海外球隊由免費參加洽詢開始。預付金為暫時受理，正式出場將於審查後通知。個人參加僅於資格、編成與規約確認並取得書面同意後，才會收到個別付款通知。已付款者無須再次付款。",
  chooseSmall: "請選擇一種符合您的參加方式。旅費不包含在參加費中。",
  audienceLabel: "參加方式",
  audience: [
    { title: "日本國內球隊", sub: "U12・球隊代表人", action: "預付金33,000日圓 ›", href: "#domestic" },
    { title: "個人參加", sub: "東北・小學5、6年級學生的家長（小5需資格確認）", action: "免費意願登記 ›", href: "#individual" },
    { title: "海外球隊", sub: "海外U12球隊代表人", action: "參加洽詢 ›", href: "#international" },
  ],
  domesticH: "01 日本國內U12球隊", domesticTitle: "球隊兩日參加", totalLabel: "兩日參加費總額（含稅）", domesticTotal: "66,000日圓",
  depositLabel: "報名時繳納（預付金）", balanceLabel: "正式核准後餘額", fee33: "33,000日圓",
  maxTeams: "規劃包含日本國內、海外與 UNITED 在內最多10支球隊。",
  stepLabel: "正式報名・預付金必填",
  domesticStep: "請由成年球隊代表人，每隊提交一次正式報名表。RBA 確認報名內容、參加條件與名額後，將附報名確認編號的個別預付金通知寄至登記信箱。33,000日圓預付金為必填。僅提交表單不會產生收費、保留名額或保證出場。",
  domesticCta: "前往日本國內U12球隊正式報名（預付金33,000日圓）", refUnknown: "若不知道編號，請洽詢 RBA。",
  domesticAfter: "付款時請輸入與報名相同的信箱、正式球隊名稱，以及 RBA 通知的報名確認編號。僅繳納預付金並不確定出場。RBA 將審查資格、名額與營運條件，正式核准後以書面通知餘額33,000日圓與付款期限。條件與全額付款確認後，參加才正式確定。請勿重複付款。",
  refundSummary: "退款・參加條件",
  domesticRefund: "若資格不符、額滿、主辦方因素取消、安全體制無法成立、無法同意最終規約，或於參加確定前退出，預付金全額退還。詳情請確認報名表與",
  policies: "RBA參加規約",
  individualH: "02 RBA UNITED 個人參加", individualTitle: "東北的小學5、6年級學生／名額12名",
  individualIntro: "無須更換所屬球隊。與平常不同的夥伴組隊，挑戰兩日國際培育交流的個人參加計畫。小學5年級學生須先確認大會U12參加規定與編成條件後才正式受理。",
  individualTotalLabel: "一般參加費總額（含稅）", individualTotal: "24,800日圓",
  indDepositLabel: "資格・編成・規約確認並同意後的預付金", indBalanceLabel: "正式核准後餘額", fee124: "12,400日圓",
  individualNote: "意願登記免費。僅登記不會產生收費或確定參加。早鳥優惠已結束。期限前已成立的既有協議與付款適用原條件，不會要求再次付款。",
  individualStep: "小學6年級學生的家長請透過正式表單登記。小學5年級學生因現行表單對象不同，請先向 RBA 洽詢參加資格。RBA 確認資格、編成、規約與名額後，將以書面提出正式條件，並於取得家長同意後，寄送個別預付金付款通知（12,400日圓，與報名編號綁定）。",
  indStepLabel: "參加意願・預付金的手續", individualCta: "登記小學6年級學生的參加意願",
  individualSmall: "小學5年級參加洽詢：", mailLabel: "RBA官方信箱",
  themesH: "大會著重的培育主題",
  themes: ["持球前的判斷、空間感與與隊友的配合", "攻守轉換、一對一與人數優勢的判斷、比賽中的溝通", "賽後檢討與將課題運用於下一次進攻"],
  campH: "關於2月的事前練習",
  campBody: "規劃將2月6日、7日的訓練營作為希望參加選手的事前練習與組隊活動。場地與實施條件確定後另行通知。訓練營為自由參加，費用不包含在大會參加費中。",
  individualAfter: "已登記或已付款者無須再次登記或付款。請確認 RBA 的個別通知。經預付金核對與正式核准後，將以書面通知餘額與付款期限。住宿與交通費另計。",
  refund2Summary: "全額退款的情況",
  individualRefund: "資格不符、額滿、無法編成、主辦方因素取消、安全體制無法成立、不同意最終規約、正式核准前退出，預付金全額退還。",
  bandH: "參加者取消時的退款", bandRows: [{ when: "活動首日8天以上前", rate: "全額退款（100%）" }, { when: "活動首日7〜4天前", rate: "退款50%" }, { when: "活動首日3天前至當日", rate: "原則上不退款" }], bandNote: "主辦方取消活動時，已付款項全額退還。個別類別的書面條件與RBA參加規約優先適用。",
  photosAlt: ["球員在球場上列隊", "聚光燈下的球員介紹", "小球員的節慶演出"],
  overseasH: "03 海外U12球隊",
  overseasBody: "請由成年代表人告知參加條件與希望人數。競技參加費、期限與條件以書面確定後，再寄送個別付款通知。旅費為另外的契約。",
  overseasFree: "申請免費。請使用同一球隊名稱及代表人信箱申請，可索取一般費用、早鳥價與截止日期。收到 RBA 書面條件後，可回覆條件；受邀後再登記或更新名單。請勿在 RBA 邀請前提交球員資料。",
  overseasCta: "海外球隊參加洽詢", overseasAlt: "English 頁面", overseasNote: "海外球隊請勿使用日本國內球隊的付款連結。",
  experienceH: "在競技之外，也有讓孩子成為主角的時間。",
  experienceIntro: "以競技為中心，規劃不偏重勝敗的培育交流節。演出以孩子的休息與安全為優先，於實施條件確認後決定。",
  expCards: [
    { kicker: "DAY 1｜2/27", title: "相遇、學習", body: "規劃全隊介紹・進場儀式、培育交流賽、地域表演與檢討。" },
    { kicker: "DAY 2｜2/28", title: "挑戰、連結", body: "規劃培育交流賽、應援體驗，以及表彰全隊挑戰的閉幕儀式。" },
    { kicker: "FESTIVAL MARKET", title: "FESTIVAL MARKET", body: "在地餐飲・販售、體育用品、紀念商品。攤位與商品將於條件確定後公布。" },
  ],
  experienceSmall: "重視全員的出場機會、適當休息、家長同意、拍攝與音樂權利，以及安全的觀眾動線。參加球隊、節目與演出內容仍在調整中。",
  festKicker: "RIOT BASKETBALL ACADEMY / FESTIVAL EXPERIENCE", festH: "比賽之後，下一步的成長。",
  festCards: [
    { tag: "01 / TEAMS & PROGRAM", title: "參賽球隊・大會節目", body: "僅刊登已取得正式核准與刊登許可的球隊，並連同賽程與場地資訊依序公布。目前準備中。" },
    { tag: "02 / GAME PRESENTATION", title: "讓每位球員成為主角的大會呈現", body: "規劃全隊介紹、主持、地域表演、進場與閉幕呈現。將於場地設備、安全、休息與演出條件確認後實施。" },
    { tag: "03 / MEDIA", title: "官方拍攝・參加紀錄", body: "規劃讓全體球員都有公平的拍攝機會。拍攝、限定販售、公開與廣告使用，分別以家長同意管理。照片販售尚未開始。" },
    { tag: "04 / FAN ZONE", title: "給家人與地域居民", body: "正在研議地域合作店家、投籃體驗、拍照點等。將於可用區位、觀賽條件與安全計畫確定後公布。" },
  ],
  communityKicker: "SHIBATA / SENNAN COMMUNITY FESTIVAL", communityH: "從籃球，到地域的節慶。",
  communityBody: "目標是打造不只比賽球員，家人與地域居民也能享受的兩天，並準備介紹仙南的飲食、工藝與地域文化的機會。",
  communityCards: [
    { title: "飲食與物產", body: "研議介紹或販售地域的點心、農產加工品與輕食等。" },
    { title: "文化與舞台", body: "地域啦啦隊、舞蹈、音樂等演出洽詢。" },
    { title: "親子體驗", body: "研議投籃體驗、地域工作與工藝介紹等。" },
    { title: "企業・團體合作", body: "現金贊助、物品・服務協力、設攤與地域宣傳洽詢。" },
  ],
  communitySmall: "目前為企劃階段。設攤、食品提供、戶外使用、觀賽與演出等，將於設施許可、安全計畫與必要營業許可確認後決定。不以使用明火為前提，亦不保證店家、團體、大學參加或一般入場。",
  vendorCta: "地域店家・設攤免費洽詢", sponsorCta: "企業贊助・地域合作免費洽詢", danceCta: "啦啦隊・舞蹈演出免費洽詢",
  enquiryNote: "僅洽詢不會產生預約、付款或契約。正式舉辦內容將於確定後公布。",
  teamPlanH: "球隊的預算・追加指導也可洽詢",
  teamPlanBody1: "日本國內球隊參加費66,000日圓（含稅）單純以參加球員人數計算，8名時每名8,250日圓，10名時6,600日圓，12名時5,500日圓。此僅為分攤金額的參考，並非參加人數規定或個人參加費用。",
  teamPlanBody2: "如有賽前或賽後訓練、交流賽或體育活動支援需求，可另外提出，由 RBA 確認內容及費用後提供書面報價。",
  teamPlanSmall: "追加指導為自由選購。住宿、交通與旅遊相關服務為另外的契約與付款。報價洽詢免費，不會產生預約或付款。",
  teamPlanCta: "洽詢球隊遠征・追加指導（免費）",
  businessH: "支持宮城的青少年籃球",
  businessSponsor: "本大會專屬贊助提案：主贊助夥伴 300,000日圓；官方夥伴 150,000日圓；地域夥伴 100,000日圓。權利、稅務處理、取消條件與請款方式須以書面協議確認。不保證出席人數、媒體曝光或海外球隊參加。",
  businessVendor: "攤位提案：1日5,000日圓／2日10,000日圓，或符合條件實際銷售額的10%（兩者不同時收取）。須取得場地許可並確認書面營運條件。攤位業者自行負責販售、付款與退貨。",
  businessNote: "企業贊助、攤位合作及商品銷售均須先確認條件及書面協議；諮詢免費，不會自動收款。",
  rosterH: "名單登記與 MY HOME COURT",
  rosterBody1: "球隊核准後，RBA 將向成年球隊代表人說明名單登記方式。家長個別邀請與球員資訊連結正在準備中。",
  rosterBody2: "請以家長的聯絡方式為主，而非球員本人的信箱。既有 RBA ID 請重複使用，兄弟姊妹以每位球員分別管理。免費 RBA ID 登記為自由選項，並非參加或出場機會的條件。",
  rosterLink: "MY HOME COURT 使用說明（日文）", rosterForm: "國際名單表單 — 僅限受邀球隊",
  storeKicker: "RBA STORE / EVENT COLLECTION", storeH: "RBA直營・大會紀念商品",
  storeBody: "RIZEHOPE 是大會名稱。RBA 規劃製作並販售紀念T恤（預定價格3,500日圓）。正式價格、規格與交期等尚未確定。現場販售與照片販售將於許可與契約等確定後公布。",
  storeCta: "登記紀念商品意願（免費；日文表單）",
  storeSmall: "意願登記不會保留庫存、產生購買義務或收款。此商品與既有 RBA 服飾系列不同。",
  storeLink: "RBA 官方線上商店（日文）",
  festFinalSmall: "一般大會資訊無須登入。未成年人的姓名、聯絡方式與照片不會公開（另行取得公開許可的內容除外）。",
  jaPageLink: "日本語大會頁面",
  partnersH: "與企業・地域共同打造的大會", sponsorH: "企業贊助",
  sponsorBody: "正在招募支持孩子參加機會與安全營運的夥伴。",
  plans: [
    { name: "主贊助夥伴", desc: "裁判・醫療・翻譯等營運基礎", price: "300,000日圓" },
    { name: "官方夥伴", desc: "場地營運・安全用品等", price: "150,000日圓" },
    { name: "地域夥伴", desc: "地域的參加機會・安全的交流", price: "100,000日圓" },
  ],
  proposal: "提案金額",
  sponsorNote: "於契約與設施許可範圍內進行企業介紹與成果報告。不保證曝光量、銷售成果或海外球隊參加。稅務區分、契約內容與取消條件達成協議後，再個別寄送請款與付款通知。",
  vendorsH: "設攤・販售夥伴", vendorsBody: "接受體育用品、地域產品等的設攤洽詢。以下為二選一的提案。",
  vendorFixed: "固定攤位費（提案）", vendorFixedNote: "1日／2日10,000日圓", vendorShare: "依實際銷售額（提案）", vendorShareNote: "不含稅、運費與退貨取消",
  vendorsNote: "固定費與銷售抽成不會同時收取。區位、電源、進場、稅務區分、結算與安全條件以書面確認後，再寄送個別付款通知。餐飲攤位需另行洽詢。販售、付款與退貨由攤位業者負責。",
  performanceH: "啦啦隊・舞蹈演出", performanceTitle: "讓地域的孩子也有發表的舞台。",
  performanceBody: "以1團體5〜10分鐘為基本，規劃於開幕式與比賽間休息時間演出。出演登記費與出演者觀賽費為免費提案。",
  performanceBody2: "演出日期、人數、音響、帶隊、樂曲使用權、拍攝、出演費與交通費將於個別協議後確定。僅申請並不確定出演。",
  goodsH: "大會紀念T恤", goodsTitle: "RBA原創紀念T恤（規劃製作中）", goodsPriceLabel: "預定價格／1件", goodsPrice: "3,500日圓",
  goodsBody: "設計、材質、尺寸表、含稅正式價格、交期、領取方式、運費與取消條件確定後，再開放購買。購買意願登記免費，不產生購買義務、保留庫存或付款。",
  goodsCta: "希望收到紀念T恤的優先通知（免費）",
  spectatorsH: "觀賽・到場資訊",
  spectatorsBody: "觀賽條件、可入場人數、開場時間與觀賽指南，將於設施與安全體制確認後公布。觀賽票尚未開始販售。",
  lineCta: "透過 RBA 官方 LINE 接收最新資訊",
  flowH: "報名後的流程",
  flowBody: "日本國內球隊：正式報名 → 附報名確認編號的個別預付金通知 → 繳納33,000日圓預付金並核對 → 暫時受理・審查 → 正式核准與餘額通知 → 條件與全額付款確認後參加確定。個人：免費意願登記 → 資格・編成・規約確認 → 以書面提出條件・家長同意 → 個別預付金通知 → 付款核對・正式參加核准 → 餘額通知。海外球隊：以書面核准條件後個別通知。贊助・設攤：免費洽詢 → 書面協議 → 個別請款・付款。演出・紀念T恤：免費意願登記 → 條件確定 → 個別通知。",
  flowSmall: "參加與退款條件請確認各表單與", contactCta: "洽詢報名・付款",
  conceptH: "概念", conceptTitle: "地域與世界，站在同一座球場。",
  conceptLead: "RIZEHOPE JAPAN 2027 是 U12 國際交流籃球大會。日本國內 U12 球隊、以原所屬球隊身分參加的個人參加者（RBA UNITED），以及來自海外的孩子們，將站在柴田町綜合體育館的同一座球場上。我們追求的不只是勝負——與平時不同的夥伴、不同的對手、在不同的土地上打球，這些經驗本身就能讓孩子成長。",
  conceptPoints: [
    { title: "育成為中心", body: "RBA 的計畫是以青少年育成與國際交流為目的的非營利活動，參加費控制在實費水準。RIZEHOPE 也以相同前提舉辦。" },
    { title: "球隊與個人，同一座球場", body: "日本國內 U12 球隊（最多 10 隊名額）與以東北小學六年級為主的 UNITED 個人參加（名額 12 名）站在同一座球場上。海外的孩子們也將加入這個圈子。" },
    { title: "不是一次性的活動", body: "RIZEHOPE 將作為在東北舉辦的國際育成大會，逐年持續成長。以 2027 年第一屆的成果為基礎，決定第二屆以後的形貌。" },
  ],
  unitedH: "關於 RBA UNITED",
  unitedBody: "RBA UNITED 是 RBA 的個人參加型計畫，參加者無需變更學校或俱樂部的所屬。沒有移籍，也沒有選拔。希望參加的選手以個人身分申請，作為僅為該大會組成的 UNITED 選手，從日本國內大會到海外的國際大會皆可出場。RIZEHOPE JAPAN 2027 正是 UNITED 將世界球隊邀請到日本的「邀請方」大會。",
  unitedPointsLine: "無需移籍／沒有選拔／希望者皆可參加／目的是育成",
  unitedWindow: "UNITED 的洽詢與申請窗口，由代表西尾優人統一負責。",
  unitedLink: "查看 RBA UNITED 詳情",
  teamsH: "參賽球隊",
  teamsLead: "參賽球隊須經正式申請與主辦單位核准後確定。目前的確定狀況如下（截至 2026 年 12 月 30 日）。最終參賽球隊將於申請截止日 2027 年 1 月 12 日確定。",
  teamsConfirmedH: "已確定參賽的球隊", teamsAdjustingH: "預定參加・協調中的球隊",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "日本國內 U12 球隊" },
    { name: "浪岡南迷你籃球俱樂部", note: "日本國內 U12 球隊（青森・浪岡）" },
    { name: "RBA UNITED（個人參加）", note: "由東北小學五、六年級組成的個人參加球隊（名額 12 名）。已有確定參加者，其餘名額受理至 2027 年 1 月 12 日" },
  ],
  teamsAdjusting: [
    { name: "蒙古（INJ – Center for Nomadic Knowledge）", note: "球隊參加協調中" },
    { name: "來自韓國的個人參加（RBA UNITED）", note: "參加協調中" },
    { name: "Passion Sports（菲律賓）", note: "球隊參加協調中" },
    { name: "鶴岡籃球廣場（山形）", note: "重新考慮參加中" },
  ],
  teamsNote: "「協調中」的球隊，在正式申請與核准完成前，參賽尚未確定。此外，也正向包含台灣、越南在內的海外球隊擴大邀請。確定狀況將於申請截止後更新。",
  metaTitle: "RIZEHOPE JAPAN 2027｜國際青少年籃球節・參加報名 | RBA",
  metaDescription: "2027年2月27日、28日，宮城縣柴田町。報名截止2027年1月12日。日本國內U12球隊報名與預付金、個人免費參加意願登記、海外球隊參加洽詢，以及企業贊助、設攤、啦啦隊舞蹈演出與紀念T恤的洽詢窗口。",
};

const ko: Copy = {
  date: "2월 27일 (토) · 28일 (일)", venue: "미야기현 · 시바타초 종합체육관", deadline: "신청 마감: 2027년 1월 12일 (화)",
  tagline1: "아이들이 세계와 만나는 무대를.", tagline2: "농구, 육성, 국제 교류, 지역 문화를 잇는 이틀. 국내외 U12, 최대 10개 팀을 계획하고 있습니다.",
  chooseCta: "참가 방법 선택하기", navLabel: "대회 페이지 안내", nav: ["콘셉트", "참가 · 결제", "대회를 즐기는 방법", "출전 팀", "후원 · 출점", "출연 상담", "기념 티셔츠", "관람"],
  closedNote: "온라인 신규 접수는 종료되었습니다. 자세한 내용은 RBA에 문의해 주세요.",
  chooseH: "참가 방법 선택하기", chooseNoteTitle: "참가 구분마다 절차가 다릅니다",
  chooseNote: "국내 팀은 공식 신청 양식을 제출하고, RBA로부터 신청 확인 번호가 포함된 개별 안내를 받은 뒤 선금 33,000엔을 결제하는 방식이며, UNITED 개인은 무료 희망 등록, 해외 팀은 무료 참가 상담부터 시작합니다. 선금은 가접수이며, 정식 출전은 심사 후 안내합니다. 개인은 자격 · 편성 · 규약 확인과 서면 동의 후에만 개별 결제를 안내합니다. 이미 결제하신 분은 다시 결제할 필요가 없습니다.",
  chooseSmall: "해당하는 참가 방법을 하나 선택해 주세요. 여행비는 참가비에 포함되지 않습니다.",
  audienceLabel: "참가 방법",
  audience: [
    { title: "국내 팀", sub: "U12 · 팀 대표자", action: "선금 33,000엔 ›", href: "#domestic" },
    { title: "개인 참가", sub: "도호쿠 · 초등 5 · 6학년 보호자 (초5는 자격 확인)", action: "무료 희망 등록 ›", href: "#individual" },
    { title: "해외 팀", sub: "해외 U12 팀 대표자", action: "참가 상담 ›", href: "#international" },
  ],
  domesticH: "01 국내 U12 팀", domesticTitle: "팀으로 이틀 참가", totalLabel: "이틀 참가비 총액 (세금 포함)", domesticTotal: "66,000엔",
  depositLabel: "신청 시 결제 (선금)", balanceLabel: "정식 승인 후 잔금", fee33: "33,000엔",
  maxTeams: "국내 · 해외 · UNITED를 포함해 최대 10개 팀을 계획하고 있습니다.",
  stepLabel: "정식 신청 · 선금 필수",
  domesticStep: "성인 팀 대표자가 팀당 한 번, 공식 신청 양식을 제출해 주세요. RBA가 신청 내용 · 참가 조건 · 정원을 확인하고, 등록 이메일로 신청 확인 번호가 포함된 개별 선금 안내를 보냅니다. 선금 33,000엔은 필수입니다. 양식 제출만으로는 과금 · 참가 정원 확보 · 출전 보장이 이루어지지 않습니다.",
  domesticCta: "국내 U12 팀 정식 신청하기 (선금 33,000엔)", refUnknown: "번호를 모르시는 경우 RBA에 문의해 주세요.",
  domesticAfter: "결제 시 신청과 같은 이메일 · 정식 팀명 · RBA가 안내한 신청 확인 번호를 입력해 주세요. 선금만으로는 출전이 확정되지 않습니다. 자격 · 참가 정원 · 운영 조건을 심사하고, 정식 승인 후 서면으로 잔금 33,000엔과 결제 기한을 안내합니다. 조건 · 완납 확인 후 참가가 확정됩니다. 중복 결제는 필요 없습니다.",
  refundSummary: "환불 · 참가 조건",
  domesticRefund: "자격 부적합 · 정원 마감 · 주최자 사정에 의한 취소 · 안전 체제 불성립 · 최종 규약에 동의할 수 없는 경우 · 참가 확정 전 사퇴는 선금 전액 환불입니다. 자세한 내용은 신청 양식과 ",
  policies: "RBA 참가 규약",
  individualH: "02 RBA UNITED 개인 참가", individualTitle: "도호쿠의 초등 5 · 6학년 / 정원 12명",
  individualIntro: "소속 팀을 바꿀 필요가 없습니다. 평소와 다른 동료들과 팀을 만들어 이틀간의 국제 육성 교류에 도전하는 개인 참가 프로그램입니다. 초등 5학년은 대회의 U12 참가 규정과 편성 조건을 확인한 뒤 정식 접수합니다.",
  individualTotalLabel: "일반 참가비 총액 (세금 포함)", individualTotal: "24,800엔",
  indDepositLabel: "자격 · 편성 · 규약 확인과 동의 후의 선금", indBalanceLabel: "정식 승인 후 잔금", fee124: "12,400엔",
  individualNote: "희망 등록은 무료입니다. 등록만으로는 과금도 참가 확정도 이루어지지 않습니다. 얼리버드는 종료되었습니다. 기한 전에 성립한 기존 합의 · 결제에는 당초 조건을 적용하며, 재결제를 요구하지 않습니다.",
  individualStep: "초등 6학년 보호자는 공식 양식으로 등록해 주세요. 초등 5학년은 현재 양식 대상과 다르므로, 먼저 RBA에 참가 자격을 상담해 주세요. RBA가 자격 · 편성 · 규약 · 정원을 확인하고, 정식 조건을 서면으로 제시하며, 보호자 동의 후 개별 선금 결제 (12,400엔, 신청 번호와 연동) 를 안내합니다.",
  indStepLabel: "참가 희망 · 선금 절차", individualCta: "초등 6학년 참가 희망 등록하기",
  individualSmall: "초등 5학년 참가 상담:", mailLabel: "RBA 공식 메일",
  themesH: "대회에서 다루는 육성 테마",
  themes: ["공을 잡기 전의 판단, 스페이싱, 동료와의 연계", "공수 전환, 1대1 · 수적 우위 판단, 경기 중 커뮤니케이션", "경기 후 리뷰와 다음 플레이에 살릴 과제 설정"],
  campH: "2월 사전 연습에 대해",
  campBody: "2월 6일 · 7일 캠프를 희망 선수의 사전 연습 · 팀 만들기에 활용할 계획입니다. 회장 · 실시 조건이 확정된 뒤 별도로 안내합니다. 캠프는 임의 참가이며, 대회 참가비에 포함되지 않습니다.",
  individualAfter: "이미 등록 · 결제하신 분은 재등록 · 재결제가 필요 없습니다. RBA의 개별 안내를 확인해 주세요. 선금 대조와 정식 승인을 거쳐, 잔금과 결제 기한을 서면으로 안내합니다. 숙박 · 이동비는 별도입니다.",
  refund2Summary: "전액 환불되는 경우",
  individualRefund: "자격 부적합 · 정원 마감 · 편성 불가 · 주최자 사정에 의한 취소 · 안전 체제 불성립 · 최종 규약 부동의 · 정식 승인 전 사퇴는 선금 전액 환불입니다.",
  bandH: "참가자 사정에 의한 취소 · 환불", bandRows: [{ when: "행사 첫날 8일 이상 전", rate: "전액 환불 (100%)" }, { when: "행사 첫날 7~4일 전", rate: "50% 환불" }, { when: "행사 첫날 3일 전~당일", rate: "원칙적으로 환불 없음" }], bandNote: "주최자 사정으로 행사가 취소되는 경우 결제 금액은 전액 환불됩니다. 참가 구분별 서면 조건과 RBA 참가 규약이 우선 적용됩니다.",
  photosAlt: ["코트에 선 선수들", "스포트라이트 아래 선수 소개", "어린 선수들의 페스티벌 공연"],
  overseasH: "03 해외 U12 팀",
  overseasBody: "성인 대표자가 참가 조건과 희망 인원을 알려 주세요. 경기 참가비 · 기한 · 조건을 서면으로 확정한 뒤, 개별 결제를 안내합니다. 여행비는 별도 계약입니다.",
  overseasFree: "신청은 무료입니다. 같은 클럽 이름과 성인 대표자 이메일로 신청해 주세요. 참가비를 엔화로, 얼리버드 요금과 그 기한을 요청할 수 있습니다. RBA가 서면 조건을 보낸 뒤 조건에 회신할 수 있으며, 초청받은 뒤 명단을 등록하거나 교체할 수 있습니다. RBA가 명단 제출을 초청하기 전에는 선수 정보를 입력하지 마세요.",
  overseasCta: "해외 팀 참가 상담", overseasAlt: "English 페이지", overseasNote: "국내 팀 결제 링크를 해외 팀에는 사용하지 않습니다.",
  experienceH: "경기 밖에서도, 아이가 주인공이 되는 시간을.",
  experienceIntro: "경기를 중심으로, 승패에만 치우치지 않는 육성 교류 페스티벌을 계획하고 있습니다. 연출은 아이의 휴식 · 안전을 우선하며, 실시 조건 확인 후 결정합니다.",
  expCards: [
    { kicker: "DAY 1｜2/27", title: "만나고, 배우다", body: "전 팀 소개 · 입장 세리머니, 육성 교류 경기, 지역 퍼포먼스, 리뷰를 예정하고 있습니다." },
    { kicker: "DAY 2｜2/28", title: "도전하고, 이어지다", body: "육성 교류 경기, 응원 체험, 모든 팀의 도전을 기리는 폐회 세리머니를 예정하고 있습니다." },
    { kicker: "FESTIVAL MARKET", title: "FESTIVAL MARKET", body: "지역 음식 · 물산, 스포츠 용품, 기념 굿즈. 출점자 · 상품은 조건 확정 후 안내합니다." },
  ],
  experienceSmall: "모든 선수의 출전 기회, 적절한 휴식, 보호자 동의, 촬영 · 음악 권리, 안전한 관객 동선을 소중히 합니다. 참가 팀 · 프로그램 · 출연 내용은 조정 중입니다.",
  festKicker: "RIOT BASKETBALL ACADEMY / FESTIVAL EXPERIENCE", festH: "경기 너머, 다음 성장을.",
  festCards: [
    { tag: "01 / TEAMS & PROGRAM", title: "출전 팀 · 대회 프로그램", body: "정식 승인과 게재 허가를 얻은 팀만 대진 일정 · 회장 안내와 함께 순차적으로 게재합니다. 현재 준비 중입니다." },
    { tag: "02 / GAME PRESENTATION", title: "모든 선수가 주인공인 대회 연출", body: "전 팀 소개, MC · 지역 퍼포먼스, 입장 · 폐회 연출을 계획하고 있습니다. 회장 설비, 안전, 휴식, 출연 조건 확인 후 실시합니다." },
    { tag: "03 / MEDIA", title: "공식 촬영 · 참가 기록", body: "모든 선수에게 공평한 촬영 기회를 계획하고 있습니다. 촬영 · 한정 판매 · 공개 · 광고 이용은 각각 별도의 보호자 동의로 관리합니다. 사진 판매는 시작되지 않았습니다." },
    { tag: "04 / FAN ZONE", title: "가족 · 지역 여러분께", body: "지역 협력 점포, 슛 체험, 포토 스폿 등을 검토 중입니다. 이용 가능 구역 · 관람 조건 · 안전 계획 확정 후 공개합니다." },
  ],
  communityKicker: "SHIBATA / SENNAN COMMUNITY FESTIVAL", communityH: "농구에서, 지역의 축제로.",
  communityBody: "경기에 출전하는 선수뿐 아니라 가족과 지역 여러분도 즐길 수 있는 이틀을 목표로, 센난의 음식, 공예, 지역 문화를 소개하는 기회를 준비하고 있습니다.",
  communityCards: [
    { title: "음식과 물산", body: "지역 과자 · 농산 가공품 · 간식 등의 소개와 판매를 검토 중입니다." },
    { title: "문화와 무대", body: "지역 치어 · 댄스, 음악 등의 출연 상담." },
    { title: "부모와 아이의 체험", body: "슛 체험, 지역의 일 · 공예 소개 등을 검토 중입니다." },
    { title: "기업 · 단체 협력", body: "현금 후원, 물품 · 서비스 협력, 출점 · 지역 홍보 상담." },
  ],
  communitySmall: "기획 단계입니다. 출점 · 식품 제공 · 야외 이용 · 관람 · 출연 등은 시설 허가, 안전 계획, 필요한 영업 허가 등의 확인 후 결정합니다. 화기 사용을 전제로 하지 않으며, 점포 · 단체 · 대학의 참가나 일반 입장을 확약하는 것은 아닙니다.",
  vendorCta: "지역 상점 · 출점 무료 상담", sponsorCta: "기업 후원 · 지역 연계 무료 상담", danceCta: "치어 · 댄스 출연 무료 상담",
  enquiryNote: "상담만으로 예약 · 결제 · 계약은 발생하지 않습니다. 정식 개최 내용은 확정 후 발표합니다.",
  teamPlanH: "팀 예산 · 추가 지도도 상담할 수 있습니다",
  teamPlanBody1: "국내 팀 참가비 66,000엔 (세금 포함) 을 참가 선수 수로 단순히 나누면, 8명이면 1명 8,250엔, 10명이면 6,600엔, 12명이면 5,500엔입니다. 어디까지나 부담액의 참고이며, 참가 인원 규정이나 개인 참가 요금이 아닙니다.",
  teamPlanBody2: "대회 전날 · 대회 후의 추가 클리닉, 연습 경기, 팀 단위 스포츠 운영 지원 등도 상담할 수 있습니다. 희망 내용에 따라 경기 참가비와 별도로 견적을 냅니다.",
  teamPlanSmall: "추가 지도는 선택 사항입니다. 숙박 · 교통 · 여행 관련 서비스는 별도 계약 · 별도 결제입니다. 견적 상담은 무료이며, 예약이나 결제를 동반하지 않습니다.",
  teamPlanCta: "팀 원정 · 추가 지도 상담하기 (무료)",
  businessH: "미야기의 유소년 농구를 응원해 주세요",
  businessSponsor: "이 페스티벌 전용 후원 제안: 메인 파트너 300,000엔; 공식 파트너 150,000엔; 지역 파트너 100,000엔. 권리, 세금 처리, 취소 조건과 청구는 서면 합의가 필요합니다. 참석 인원, 미디어 도달, 해외 팀 참가를 보장하지 않습니다.",
  businessVendor: "출점 제안: 1일 5,000엔 / 2일 10,000엔, 또는 대상 실제 매출의 10% (둘 다 청구하지 않음). 회장 허가와 서면 운영 조건이 필요합니다. 출점자는 자신의 판매, 결제, 반품에 책임을 집니다.",
  businessNote: "기업 후원, 출점 협력 및 상품 판매는 모두 조건 확인과 서면 합의가 먼저이며, 상담은 무료이고 자동으로 청구되지 않습니다.",
  rosterH: "명단 등록과 MY HOME COURT",
  rosterBody1: "참가 승인 후, 성인 팀 대표자에게 명단 등록 방법을 안내합니다. 보호자 개별 초청과 선수 정보 연동은 준비 중입니다.",
  rosterBody2: "선수 본인의 이메일이 아닌 보호자 연락처를 기본으로 합니다. 기존 RBA ID는 재사용하고, 형제자매는 선수 단위로 관리합니다. 무료 RBA ID 등록은 선택 사항이며, 참가 · 출전 기회의 조건이 아닙니다.",
  rosterLink: "MY HOME COURT 이용 안내 (일본어)", rosterForm: "국제 명단 양식 — 초청받은 팀 전용",
  storeKicker: "RBA STORE / EVENT COLLECTION", storeH: "RBA 직영 · 대회 기념 상품",
  storeBody: "RIZEHOPE는 대회 이름입니다. RBA가 기념 티셔츠 제작 · 판매를 계획하고 있습니다 (예정 가격 3,500엔). 정식 가격 · 사양 · 납기 등은 미정입니다. 현장 판매와 사진 판매는 허가 · 계약 등의 확정 후 안내합니다.",
  storeCta: "기념 상품 관심 등록 (무료; 일본어 양식)",
  storeSmall: "관심 등록은 재고를 확보하거나 구매 의무 · 결제를 발생시키지 않습니다. 기존 RBA 어패럴과는 별개의 상품입니다.",
  storeLink: "RBA 공식 온라인 스토어 (일본어)",
  festFinalSmall: "일반 대회 정보는 로그인이 필요 없습니다. 미성년자의 이름 · 연락처 · 사진은 공개하지 않습니다 (별도 공개 허가를 얻은 내용 제외).",
  jaPageLink: "일본어 대회 페이지",
  partnersH: "기업 · 지역 여러분과 함께 만드는 대회", sponsorH: "기업 후원",
  sponsorBody: "아이들의 참가 기회와 안전한 운영을 뒷받침하는 파트너를 모집하고 있습니다.",
  plans: [
    { name: "메인 파트너", desc: "심판 · 구호 · 통역 등 운영 기반", price: "300,000엔" },
    { name: "공식 파트너", desc: "회장 운영 · 안전 비품 등", price: "150,000엔" },
    { name: "지역 파트너", desc: "지역의 참가 기회 · 안전한 교류", price: "100,000엔" },
  ],
  proposal: "제안 금액",
  sponsorNote: "계약 · 시설 허가 범위에서 기업 소개와 실적 보고를 합니다. 노출 수, 판매 성과, 해외 팀 참가를 보장하지 않습니다. 세금 구분 · 계약 내용 · 취소 조건을 합의한 뒤, 개별적으로 청구 · 결제를 안내합니다.",
  vendorsH: "출점 · 판매 파트너", vendorsBody: "스포츠 용품 · 지역 산품 등의 출점 상담을 받습니다. 다음 중 하나를 선택하는 제안입니다.",
  vendorFixed: "고정 출점료 (제안)", vendorFixedNote: "1일 / 2일간 10,000엔", vendorShare: "실제 매출 연동 (제안)", vendorShareNote: "세금 · 배송 · 반품 취소 제외",
  vendorsNote: "고정료와 매출 연동을 함께 청구하지 않습니다. 구역 · 전원 · 반입 · 세금 구분 · 정산 · 안전 조건을 서면으로 확인한 뒤 개별 결제를 안내합니다. 음식 출점 추가는 상담이 필요합니다. 판매 · 결제 · 반품은 출점자가 담당합니다.",
  performanceH: "치어 · 댄스 출연", performanceTitle: "지역 아이들에게도, 발표의 무대를.",
  performanceBody: "단체당 5~10분을 기본으로, 개회식이나 경기 사이 휴식 시간에 출연을 계획하고 있습니다. 출연 등록료 · 출연자 관람료는 무료 제안입니다.",
  performanceBody2: "출연일, 인원, 음향, 인솔, 곡 사용권, 촬영, 출연료 · 교통비는 개별 협의 후 확정합니다. 신청만으로 출연이 확정되지 않습니다.",
  goodsH: "대회 기념 티셔츠", goodsTitle: "RBA 오리지널 기념 티셔츠 (제작 예정)", goodsPriceLabel: "예정 가격 / 1장", goodsPrice: "3,500엔",
  goodsBody: "디자인 · 소재 · 사이즈표 · 세금 포함 정식 가격 · 납기 · 수령 방법 · 배송비 · 취소 조건이 확정된 뒤 구매를 안내합니다. 구매 희망 등록은 무료이며, 구매 의무 · 재고 확보 · 결제는 없습니다.",
  goodsCta: "기념 티셔츠 우선 안내 희망하기 (무료)",
  spectatorsH: "관람 · 방문 안내",
  spectatorsBody: "관람 조건 · 입장 가능 인원 · 개장 시간 · 관람 안내는 시설 · 안전 체제 확인 후 알려드립니다. 관람권 판매는 아직 하지 않습니다.",
  lineCta: "RBA 공식 LINE으로 최신 정보 받기",
  flowH: "신청 후 절차",
  flowBody: "국내 팀: 공식 신청 → 신청 확인 번호 포함 개별 선금 안내 → 선금 33,000엔 결제 · 대조 → 가접수 · 심사 → 정식 승인과 잔금 안내 → 조건 · 완납 확인 후 참가 확정. 개인: 무료 희망 등록 → 자격 · 편성 · 규약 확인 → 서면 조건 제시 · 보호자 동의 → 개별 선금 안내 → 입금 대조 · 정식 참가 승인 → 잔금 안내. 해외 팀: 서면으로 조건을 승인한 뒤 개별 안내. 후원 · 출점: 무료 상담 → 서면 합의 → 개별 청구 · 결제. 출연 · 기념 티셔츠: 무료 희망 등록 → 조건 확정 → 개별 안내.",
  flowSmall: "참가 · 환불 조건은 각 양식과 ", contactCta: "신청 · 결제 문의하기",
  conceptH: "콘셉트", conceptTitle: "지역과 세계가, 같은 코트에 서다.",
  conceptLead: "RIZEHOPE JAPAN 2027은 U12 국제 교류 농구 대회입니다. 일본 국내 U12 팀과, 소속 팀 그대로 참가하는 개인 참가(RBA UNITED), 그리고 해외에서 맞이하는 아이들이 시바타초 종합체육관의 같은 코트에 섭니다. 목표는 승패만으로 잴 수 없는 경험입니다. 평소와 다른 동료, 다른 상대, 다른 땅에서 뛰는 경험 그 자체가 아이를 성장시킵니다.",
  conceptPoints: [
    { title: "육성이 중심입니다", body: "RBA의 프로그램은 청소년 육성과 국제 교류를 목적으로 한 비영리 활동으로, 참가비는 실비 수준으로 억제하고 있습니다. RIZEHOPE도 같은 전제로 운영합니다." },
    { title: "팀과 개인이, 같은 코트에", body: "일본 국내 U12 팀(최대 10팀)과 도호쿠 초등학교 6학년을 중심으로 한 UNITED 개인 참가(정원 12명)가 같은 코트에 서는 형식입니다. 해외 아이들도 이 울타리 안으로 맞이합니다." },
    { title: "한 번으로 끝내지 않습니다", body: "RIZEHOPE는 도호쿠에서 여는 국제 육성 대회로서 매년 키워 가는 대회입니다. 제1회인 2027년 대회의 실적을 바탕으로 제2회 이후의 모습을 정해 갑니다." },
  ],
  unitedH: "RBA UNITED 소개",
  unitedBody: "RBA UNITED는 학교나 클럽 소속을 바꾸지 않고 참가할 수 있는 RBA의 개인 참가형 프로그램입니다. 이적도, 선발도 필요 없습니다. 참가를 희망하는 선수가 개인으로 신청하고, 그 대회만을 위해 편성되는 UNITED 선수로서 국내 대회부터 해외 국제 대회까지 출전합니다. RIZEHOPE JAPAN 2027은 그 UNITED가 세계의 팀을 일본으로 초대하는 '초대하는 측'의 대회입니다.",
  unitedPointsLine: "이적 없음／선발 없음／희망자 전원 참가／목적은 육성",
  unitedWindow: "UNITED 상담・신청 창구는 대표 니시오 마사토가 일관되게 담당합니다.",
  unitedLink: "RBA UNITED 자세히 보기",
  teamsH: "출전 팀",
  teamsLead: "출전 팀은 정식 신청과 주최자 승인을 거쳐 확정됩니다. 현재 확정 상황은 다음과 같습니다(2026년 12월 30일 기준). 최종 출전 팀은 신청 마감일인 2027년 1월 12일에 확정됩니다.",
  teamsConfirmedH: "출전이 확정된 팀", teamsAdjustingH: "참가 예정・조정 중인 팀",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "일본 국내 U12 팀" },
    { name: "나미오카미나미 미니 농구 클럽", note: "일본 국내 U12 팀(아오모리・나미오카)" },
    { name: "RBA UNITED(개인 참가)", note: "도호쿠 초등학교 5・6학년으로 편성하는 개인 참가 팀(정원 12명). 참가 확정자가 나와 있으며, 남은 자리는 2027년 1월 12일까지 접수 중입니다" },
  ],
  teamsAdjusting: [
    { name: "몽골(INJ – Center for Nomadic Knowledge)", note: "팀 참가를 향해 조정 중" },
    { name: "한국에서 온 개인 참가(RBA UNITED)", note: "참가를 향해 조정 중" },
    { name: "Passion Sports(필리핀)", note: "팀 참가를 향해 조정 중" },
    { name: "쓰루오카 바스케노히로바(야마가타)", note: "참가를 재검토 중" },
  ],
  teamsNote: "'조정 중'인 팀은 정식 신청・승인이 완료될 때까지 출전이 확정되지 않습니다. 이 외에도 대만・베트남을 포함한 해외 팀으로 초대를 넓히고 있습니다. 확정 상황은 신청 마감 후 갱신합니다.",
  metaTitle: "RIZEHOPE JAPAN 2027｜국제 유소년 농구 페스티벌 · 참가 신청 | RBA",
  metaDescription: "2027년 2월 27일 · 28일, 미야기현 시바타초. 신청 마감 2027년 1월 12일. 국내 U12 팀 신청과 선금 결제, 개인 무료 참가 희망 등록, 해외 팀 참가 상담, 기업 후원 · 출점 · 치어댄스 출연 · 기념 티셔츠 상담 창구.",
};

const zhcn: Copy = {
  date: "2月27日（周六）・28日（周日）", venue: "宫城县・柴田町综合体育馆", deadline: "报名截止：2027年1月12日（周二）",
  tagline1: "让孩子与世界相遇的舞台。", tagline2: "连接篮球、培养、国际交流与地域文化的两天。计划邀请日本国内外U12、最多10支球队。",
  chooseCta: "选择参加方式", navLabel: "大会页面导航", nav: ["概念", "参加・付款", "大会的乐趣所在", "参赛球队", "赞助・摆摊", "演出咨询", "纪念T恤", "观赛"],
  closedNote: "线上新报名已结束。详情请咨询 RBA。",
  chooseH: "选择参加方式", chooseNoteTitle: "每种参加类别的手续不同",
  chooseNote: "日本国内球队须提交正式报名表，由 RBA 发送附报名确认编号的个别通知后，缴纳33,000日元预付金；UNITED 个人参加为免费意愿登记；海外球队从免费参加咨询开始。预付金为暂时受理，正式出场将在审查后通知。个人参加仅在资格、编组与规章确认并取得书面同意后，才会收到个别付款通知。已付款者无需再次付款。",
  chooseSmall: "请选择一种符合您的参加方式。旅费不包含在参加费中。",
  audienceLabel: "参加方式",
  audience: [
    { title: "日本国内球队", sub: "U12・球队代表人", action: "预付金33,000日元 ›", href: "#domestic" },
    { title: "个人参加", sub: "东北・小学5、6年级学生的家长（小5需资格确认）", action: "免费意愿登记 ›", href: "#individual" },
    { title: "海外球队", sub: "海外U12球队代表人", action: "参加咨询 ›", href: "#international" },
  ],
  domesticH: "01 日本国内U12球队", domesticTitle: "球队两日参加", totalLabel: "两日参加费总额（含税）", domesticTotal: "66,000日元",
  depositLabel: "报名时缴纳（预付金）", balanceLabel: "正式批准后余额", fee33: "33,000日元",
  maxTeams: "计划包含日本国内、海外与 UNITED 在内最多10支球队。",
  stepLabel: "正式报名・预付金必填",
  domesticStep: "请由成年球队代表人，每队提交一次正式报名表。RBA 确认报名内容、参加条件与名额后，将附报名确认编号的个别预付金通知发送至登记邮箱。33,000日元预付金为必填。仅提交表单不会产生收费、保留名额或保证出场。",
  domesticCta: "前往日本国内U12球队正式报名（预付金33,000日元）", refUnknown: "若不知道编号，请咨询 RBA。",
  domesticAfter: "付款时请填写与报名相同的邮箱、正式球队名称，以及 RBA 通知的报名确认编号。仅缴纳预付金并不确定出场。RBA 将审查资格、名额与运营条件，正式批准后以书面形式通知余额33,000日元与付款期限。条件与全额付款确认后，参加才正式确定。请勿重复付款。",
  refundSummary: "退款・参加条件",
  domesticRefund: "若资格不符、满员、主办方原因取消、安全体制无法成立、无法同意最终规章，或在参加确定前退出，预付金全额退还。详情请确认报名表与",
  policies: "RBA参加规章",
  individualH: "02 RBA UNITED 个人参加", individualTitle: "东北的小学5、6年级学生／名额12名",
  individualIntro: "无需更换所属球队。与平时不同的伙伴组队，挑战两日国际培养交流的个人参加计划。小学5年级学生须先确认大会U12参加规定与编组条件后才正式受理。",
  individualTotalLabel: "一般参加费总额（含税）", individualTotal: "24,800日元",
  indDepositLabel: "资格・编组・规章确认并同意后的预付金", indBalanceLabel: "正式批准后余额", fee124: "12,400日元",
  individualNote: "意愿登记免费。仅登记不会产生收费或确定参加。早鸟优惠已结束。期限前已成立的既有协议与付款适用原条件，不会要求再次付款。",
  individualStep: "小学6年级学生的家长请通过正式表单登记。小学5年级学生因现行表单对象不同，请先向 RBA 咨询参加资格。RBA 确认资格、编组、规章与名额后，将以书面形式提出正式条件，并于取得家长同意后，发送个别预付金付款通知（12,400日元，与报名编号绑定）。",
  indStepLabel: "参加意愿・预付金手续", individualCta: "登记小学6年级学生的参加意愿",
  individualSmall: "小学5年级参加咨询：", mailLabel: "RBA官方邮箱",
  themesH: "大会着重的培养主题",
  themes: ["持球前的判断、空间感与与队友的配合", "攻守转换、一对一与人数优势的判断、比赛中的沟通", "赛后复盘与将课题运用于下一次进攻"],
  campH: "关于2月的事前练习",
  campBody: "计划将2月6日、7日的训练营作为希望参加选手的事前练习与组队活动。场地与实施条件确定后另行通知。训练营为自愿参加，费用不包含在大会参加费中。",
  individualAfter: "已登记或已付款者无需再次登记或付款。请确认 RBA 的个别通知。经预付金核对与正式批准后，将以书面形式通知余额与付款期限。住宿与交通费另计。",
  refund2Summary: "全额退款的情况",
  individualRefund: "资格不符、满员、无法编组、主办方原因取消、安全体制无法成立、不同意最终规章、正式批准前退出，预付金全额退还。",
  bandH: "参加者取消时的退款", bandRows: [{ when: "活动首日8天以上前", rate: "全额退款（100%）" }, { when: "活动首日7〜4天前", rate: "退款50%" }, { when: "活动首日3天前至当日", rate: "原则上不退款" }], bandNote: "主办方取消活动时，已付款项全额退还。个别类别的书面条件与RBA参加规约优先适用。",
  photosAlt: ["球员在球场上列队", "聚光灯下的球员介绍", "小球员的节庆表演"],
  overseasH: "03 海外U12球队",
  overseasBody: "请由成年代表人告知参加条件与希望人数。竞技参加费、期限与条件以书面形式确定后，再发送个别付款通知。旅费为另外的合同。",
  overseasFree: "申请免费。请使用同一球队名称及代表人邮箱申请，可索取一般费用、早鸟价与截止日期。收到 RBA 书面条件后，可回复条件；受邀后再登记或更新名单。请勿在 RBA 邀请前提交球员资料。",
  overseasCta: "海外球队参加咨询", overseasAlt: "English 页面", overseasNote: "海外球队请勿使用日本国内球队的付款链接。",
  experienceH: "在竞技之外，也有让孩子成为主角的时间。",
  experienceIntro: "以竞技为中心，计划举办不偏重胜负的培养交流节。演出以孩子的休息与安全为优先，于实施条件确认后决定。",
  expCards: [
    { kicker: "DAY 1｜2/27", title: "相遇、学习", body: "计划全队介绍・入场仪式、培养交流赛、地域表演与复盘。" },
    { kicker: "DAY 2｜2/28", title: "挑战、连接", body: "计划培养交流赛、助威体验，以及表彰全队挑战的闭幕仪式。" },
    { kicker: "FESTIVAL MARKET", title: "FESTIVAL MARKET", body: "本地餐饮・销售、体育用品、纪念商品。摊位与商品将于条件确定后公布。" },
  ],
  experienceSmall: "重视全员的出场机会、适当休息、家长同意、拍摄与音乐权利，以及安全的观众动线。参加球队、节目与演出内容仍在调整中。",
  festKicker: "RIOT BASKETBALL ACADEMY / FESTIVAL EXPERIENCE", festH: "比赛之后，下一步的成长。",
  festCards: [
    { tag: "01 / TEAMS & PROGRAM", title: "参赛球队・大会节目", body: "仅刊登已取得正式批准与刊登许可的球队，并连同赛程与场馆信息依次公布。目前准备中。" },
    { tag: "02 / GAME PRESENTATION", title: "让每位球员成为主角的大会呈现", body: "计划全队介绍、主持、地域表演、入场与闭幕呈现。将于场馆设备、安全、休息与演出条件确认后实施。" },
    { tag: "03 / MEDIA", title: "官方拍摄・参加记录", body: "计划让全体球员都有公平的拍摄机会。拍摄、限定销售、公开与广告使用，分别以家长同意管理。照片销售尚未开始。" },
    { tag: "04 / FAN ZONE", title: "给家人与地域居民", body: "正在研究地域合作商家、投篮体验、拍照点等。将于可用区域、观赛条件与安全计划确定后公布。" },
  ],
  communityKicker: "SHIBATA / SENNAN COMMUNITY FESTIVAL", communityH: "从篮球，到地域的节庆。",
  communityBody: "目标是打造不只比赛球员，家人与地域居民也能享受的两天，并准备介绍仙南的饮食、手工艺与地域文化的机会。",
  communityCards: [
    { title: "饮食与物产", body: "研究介绍或销售地域的点心、农产加工品与小吃等。" },
    { title: "文化与舞台", body: "地域啦啦队、舞蹈、音乐等演出咨询。" },
    { title: "亲子体验", body: "研究投篮体验、地域工作与手工艺介绍等。" },
    { title: "企业・团体合作", body: "现金赞助、物品・服务协作、摆摊与地域宣传咨询。" },
  ],
  communitySmall: "目前为策划阶段。摆摊、食品提供、户外使用、观赛与演出等，将于设施许可、安全计划与必要营业许可确认后决定。不以使用明火为前提，亦不保证商家、团体、大学参加或一般入场。",
  vendorCta: "地域商家・摆摊免费咨询", sponsorCta: "企业赞助・地域合作免费咨询", danceCta: "啦啦队・舞蹈演出免费咨询",
  enquiryNote: "仅咨询不会产生预约、付款或合同。正式举办内容将于确定后公布。",
  teamPlanH: "球队的预算・追加指导也可咨询",
  teamPlanBody1: "日本国内球队参加费66,000日元（含税）单纯以参加球员人数计算，8名时每名8,250日元，10名时6,600日元，12名时5,500日元。此仅为分摊金额的参考，并非参加人数规定或个人参加费用。",
  teamPlanBody2: "如有赛前或赛后训练、交流赛或体育活动支援需求，可另外提出，由 RBA 确认内容及费用后提供书面报价。",
  teamPlanSmall: "追加指导为自愿选购。住宿、交通与旅游相关服务为另外的合同与付款。报价咨询免费，不会产生预约或付款。",
  teamPlanCta: "咨询球队远征・追加指导（免费）",
  businessH: "支持宫城的青少年篮球",
  businessSponsor: "本大会专属赞助提案：主赞助伙伴 300,000日元；官方伙伴 150,000日元；地域伙伴 100,000日元。权利、税务处理、取消条件与请款方式须以书面协议确认。不保证出席人数、媒体曝光或海外球队参加。",
  businessVendor: "摊位提案：1日5,000日元／2日10,000日元，或符合条件实际销售额的10%（两者不同时收取）。须取得场馆许可并确认书面运营条件。摊位商家自行负责销售、付款与退货。",
  businessNote: "企业赞助、摊位合作及商品销售均须先确认条件及书面协议；咨询免费，不会自动收款。",
  rosterH: "名单登记与 MY HOME COURT",
  rosterBody1: "球队批准后，RBA 将向成年球队代表人说明名单登记方式。家长个别邀请与球员信息关联正在准备中。",
  rosterBody2: "请以家长的联系方式为主，而非球员本人的邮箱。既有 RBA ID 请重复使用，兄弟姐妹以每位球员分别管理。免费 RBA ID 登记为自愿选项，并非参加或出场机会的条件。",
  rosterLink: "MY HOME COURT 使用说明（日文）", rosterForm: "国际名单表单 — 仅限受邀球队",
  storeKicker: "RBA STORE / EVENT COLLECTION", storeH: "RBA直营・大会纪念商品",
  storeBody: "RIZEHOPE 是大会名称。RBA 计划制作并销售纪念T恤（预定价格3,500日元）。正式价格、规格与交期等尚未确定。现场销售与照片销售将于许可与合同等确定后公布。",
  storeCta: "登记纪念商品意愿（免费；日文表单）",
  storeSmall: "意愿登记不会保留库存、产生购买义务或收款。此商品与既有 RBA 服饰系列不同。",
  storeLink: "RBA 官方在线商店（日文）",
  festFinalSmall: "一般大会信息无需登录。未成年人的姓名、联系方式与照片不会公开（另行取得公开许可的内容除外）。",
  jaPageLink: "日语大会页面",
  partnersH: "与企业・地域共同打造的大会", sponsorH: "企业赞助",
  sponsorBody: "正在招募支持孩子参加机会与安全运营的伙伴。",
  plans: [
    { name: "主赞助伙伴", desc: "裁判・医疗・翻译等运营基础", price: "300,000日元" },
    { name: "官方伙伴", desc: "场馆运营・安全用品等", price: "150,000日元" },
    { name: "地域伙伴", desc: "地域的参加机会・安全的交流", price: "100,000日元" },
  ],
  proposal: "提案金额",
  sponsorNote: "于合同与设施许可范围内进行企业介绍与成果报告。不保证曝光量、销售成果或海外球队参加。税务区分、合同内容与取消条件达成协议后，再个别发送请款与付款通知。",
  vendorsH: "摆摊・销售伙伴", vendorsBody: "接受体育用品、地域产品等的摆摊咨询。以下为二选一的提案。",
  vendorFixed: "固定摊位费（提案）", vendorFixedNote: "1日／2日10,000日元", vendorShare: "依实际销售额（提案）", vendorShareNote: "不含税、运费与退货取消",
  vendorsNote: "固定费与销售抽成不会同时收取。区域、电源、进场、税务区分、结算与安全条件以书面形式确认后，再发送个别付款通知。餐饮摊位需另行咨询。销售、付款与退货由摊位商家负责。",
  performanceH: "啦啦队・舞蹈演出", performanceTitle: "让地域的孩子也有发表的舞台。",
  performanceBody: "以1团体5〜10分钟为基本，计划于开幕式与比赛间休息时间演出。出演登记费与出演者观赛费为免费提案。",
  performanceBody2: "演出日期、人数、音响、带队、乐曲使用权、拍摄、出演费与交通费将于个别协商后确定。仅申请并不确定出演。",
  goodsH: "大会纪念T恤", goodsTitle: "RBA原创纪念T恤（计划制作中）", goodsPriceLabel: "预定价格／1件", goodsPrice: "3,500日元",
  goodsBody: "设计、材质、尺码表、含税正式价格、交期、领取方式、运费与取消条件确定后，再开放购买。购买意愿登记免费，不产生购买义务、保留库存或付款。",
  goodsCta: "希望收到纪念T恤的优先通知（免费）",
  spectatorsH: "观赛・到场信息",
  spectatorsBody: "观赛条件、可入场人数、开场时间与观赛指南，将于设施与安全体制确认后公布。观赛票尚未开始销售。",
  lineCta: "通过 RBA 官方 LINE 接收最新信息",
  flowH: "报名后的流程",
  flowBody: "日本国内球队：正式报名 → 附报名确认编号的个别预付金通知 → 缴纳33,000日元预付金并核对 → 暂时受理・审查 → 正式批准与余额通知 → 条件与全额付款确认后参加确定。个人：免费意愿登记 → 资格・编组・规章确认 → 以书面形式提出条件・家长同意 → 个别预付金通知 → 付款核对・正式参加批准 → 余额通知。海外球队：以书面形式批准条件后个别通知。赞助・摆摊：免费咨询 → 书面协议 → 个别请款・付款。演出・纪念T恤：免费意愿登记 → 条件确定 → 个别通知。",
  flowSmall: "参加与退款条件请确认各表单与", contactCta: "咨询报名・付款",
  conceptH: "概念", conceptTitle: "地域与世界，站在同一座球场。",
  conceptLead: "RIZEHOPE JAPAN 2027 是 U12 国际交流篮球大会。日本国内 U12 球队、以原所属球队身份参加的个人参加者（RBA UNITED），以及来自海外的孩子们，将站在柴田町综合体育馆的同一座球场上。我们追求的不只是胜负——与平时不同的伙伴、不同的对手、在不同的土地上打球，这些经验本身就能让孩子成长。",
  conceptPoints: [
    { title: "以育成为中心", body: "RBA 的项目是以青少年育成与国际交流为目的的非营利活动，参加费控制在实费水平。RIZEHOPE 也以相同前提举办。" },
    { title: "球队与个人，同一座球场", body: "日本国内 U12 球队（最多 10 队名额）与以东北小学六年级为主的 UNITED 个人参加（名额 12 名）站在同一座球场上。海外的孩子们也将加入这个圈子。" },
    { title: "不是一次性的活动", body: "RIZEHOPE 将作为在东北举办的国际育成大会，逐年持续成长。以 2027 年第一届的成果为基础，决定第二届以后的形态。" },
  ],
  unitedH: "关于 RBA UNITED",
  unitedBody: "RBA UNITED 是 RBA 的个人参加型项目，参加者无需变更学校或俱乐部的所属。没有转会，也没有选拔。希望参加的选手以个人身份申请，作为仅为该大会组建的 UNITED 选手，从日本国内大会到海外的国际大会均可出场。RIZEHOPE JAPAN 2027 正是 UNITED 将世界球队邀请到日本的“邀请方”大会。",
  unitedPointsLine: "无需转会／没有选拔／希望者均可参加／目的是育成",
  unitedWindow: "UNITED 的咨询与申请窗口，由代表西尾优人统一负责。",
  unitedLink: "查看 RBA UNITED 详情",
  teamsH: "参赛球队",
  teamsLead: "参赛球队须经正式申请与主办方批准后确定。目前的确定状况如下（截至 2026 年 12 月 30 日）。最终参赛球队将于申请截止日 2027 年 1 月 12 日确定。",
  teamsConfirmedH: "已确定参赛的球队", teamsAdjustingH: "预定参加・协调中的球队",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "日本国内 U12 球队" },
    { name: "浪冈南迷你篮球俱乐部", note: "日本国内 U12 球队（青森・浪冈）" },
    { name: "RBA UNITED（个人参加）", note: "由东北小学五、六年级组成的个人参加球队（名额 12 名）。已有确定参加者，其余名额受理至 2027 年 1 月 12 日" },
  ],
  teamsAdjusting: [
    { name: "蒙古（INJ – Center for Nomadic Knowledge）", note: "球队参加协调中" },
    { name: "来自韩国的个人参加（RBA UNITED）", note: "参加协调中" },
    { name: "Passion Sports（菲律宾）", note: "球队参加协调中" },
    { name: "鹤冈篮球广场（山形）", note: "重新考虑参加中" },
  ],
  teamsNote: "“协调中”的球队，在正式申请与批准完成前，参赛尚未确定。此外，也正向包括台湾、越南在内的海外球队扩大邀请。确定状况将于申请截止后更新。",
  metaTitle: "RIZEHOPE JAPAN 2027｜国际青少年篮球节・参加报名 | RBA",
  metaDescription: "2027年2月27日、28日，宫城县柴田町。报名截止2027年1月12日。日本国内U12球队报名与预付金、个人免费参加意愿登记、海外球队参加咨询，以及企业赞助、摆摊、啦啦队舞蹈演出与纪念T恤的咨询窗口。",
};

const mn: Copy = {
  date: "2-р сарын 27 (Бямба) · 28 (Ням)", venue: "Мияги муж · Шибата хотын нэгдсэн биеийн тамирын ордон", deadline: "Өргөдөл хүлээн авах эцсийн хугацаа: 2027 оны 1-р сарын 12",
  tagline1: "Хүүхдүүд дэлхийтэй уулзах тайз.", tagline2: "Сагсан бөмбөг, хөгжил, олон улсын солилцоо, бүс нутгийн соёлыг холбосон хоёр өдөр. Япон болон гадаадын U12, нийт 10 хүртэлх багийг төлөвлөж байна.",
  chooseCta: "Оролцох аргаа сонгох", navLabel: "Тэмцээний хуудасны чиглүүлэг", nav: ["Үзэл баримтлал", "Оролцоо · төлбөр", "Тэмцээнийг үзэх арга", "Оролцох багууд", "Ивээн тэтгэлэг · худалдаа", "Үзүүлбэрийн зөвлөгөө", "Дурсгалын футболк", "Үзэгчид"],
  closedNote: "Онлайн шинэ бүртгэл хаагдсан. Дэлгэрэнгүйг RBA-аас асууна уу.",
  chooseH: "Оролцох аргаа сонгоно уу", chooseNoteTitle: "Оролцооны ангилал бүрд журам өөр",
  chooseNote: "Японы дотоодын багууд албан ёсны өргөдлийн маягтыг илгээж, RBA-аас өргөдлийн баталгаажуулалтын дугаартай тусдаа мэдэгдэл хүлээн авсны дараа 33,000 иений урьдчилгаа төлдөг; UNITED-ийн ганцаарчилсан оролцоо нь үнэгүй сонирхлын бүртгэл; гадаадын багууд үнэгүй оролцооны зөвлөгөөнөөс эхэлдэг. Урьдчилгаа нь түр хүлээн авалт бөгөөд албан ёсны оролцоог шалгалтын дараа мэдэгдэнэ. Ганцаарчилсан оролцогчдод зөвхөн шаардлага, бүрэлдэхүүн, дүрмийг шалгаж, бичгээр зөвшөөрөл авсны дараа тусдаа төлбөрийн мэдэгдэл илгээнэ. Аль хэдийн төлсөн бол дахин төлөх шаардлагагүй.",
  chooseSmall: "Танд тохирох нэг оролцооны аргыг сонгоно уу. Аяллын зардал оролцооны төлбөрт ороогүй.",
  audienceLabel: "Оролцооны аргууд",
  audience: [
    { title: "Японы дотоодын баг", sub: "U12 · багийн төлөөлөгч", action: "Урьдчилгаа 33,000 иен ›", href: "#domestic" },
    { title: "Ганцаарчилсан оролцоо", sub: "Тохоку · 5, 6-р ангийн эцэг эх (5-р ангид шаардлага шалгана)", action: "Үнэгүй сонирхлын бүртгэл ›", href: "#individual" },
    { title: "Гадаадын баг", sub: "Гадаадын U12 багийн төлөөлөгч", action: "Оролцооны зөвлөгөө ›", href: "#international" },
  ],
  domesticH: "01 Японы дотоодын U12 баг", domesticTitle: "Багаараа хоёр өдөр оролцох", totalLabel: "Хоёр өдрийн оролцооны нийт төлбөр (татвар орсон)", domesticTotal: "66,000 иен",
  depositLabel: "Өргөдөл гаргах үеийн төлбөр (урьдчилгаа)", balanceLabel: "Албан ёсоор батлагдсаны дараах үлдэгдэл", fee33: "33,000 иен",
  maxTeams: "Япон, гадаад болон UNITED-ийг оролцуулан нийт 10 хүртэлх багийг төлөвлөж байна.",
  stepLabel: "Албан ёсны өргөдөл · урьдчилгаа заавал",
  domesticStep: "Насанд хүрсэн багийн төлөөлөгч баг тус бүрд нэг удаа албан ёсны өргөдлийн маягтыг илгээнэ үү. RBA өргөдлийн агуулга, оролцооны нөхцөл, орон тоог шалгаж, бүртгэлийн и-мэйл рүү өргөдлийн баталгаажуулалтын дугаартай тусдаа урьдчилгаа төлбөрийн мэдэгдлийг илгээнэ. 33,000 иений урьдчилгаа заавал. Зөвхөн маягт илгээх нь төлбөр, орон тооны баталгаа эсвэл оролцооны баталгаа болохгүй.",
  domesticCta: "Японы дотоодын U12 багийн албан ёсны өргөдөл (урьдчилгаа 33,000 иен)", refUnknown: "Дугаараа мэдэхгүй бол RBA-аас асууна уу.",
  domesticAfter: "Төлбөр хийхдээ өргөдөлтэй ижил и-мэйл, багийн албан ёсны нэр, RBA-аас мэдэгдсэн өргөдлийн баталгаажуулалтын дугаарыг оруулна уу. Зөвхөн урьдчилгаа төлөх нь оролцоог баталгаажуулахгүй. Шаардлага, орон тоо, зохион байгуулалтын нөхцөлийг шалгаж, албан ёсоор батлагдсаны дараа үлдэгдэл 33,000 иен болон төлбөрийн хугацааг бичгээр мэдэгдэнэ. Нөхцөл болон бүрэн төлбөр баталгаажсаны дараа оролцоо эцэслэн баталгаажна. Давхар төлбөр шаардлагагүй.",
  refundSummary: "Буцаан олголт · оролцооны нөхцөл",
  domesticRefund: "Шаардлага хангахгүй, орон тоо дүүрсэн, зохион байгуулагчийн шалтгаанаар цуцлагдсан, аюулгүй байдлын тогтолцоо бүрдээгүй, эцсийн дүрэмтэй санал нийлэхгүй, эсвэл оролцоо баталгаажахаас өмнө татгалзсан тохиолдолд урьдчилгааг бүрэн буцаан олгоно. Дэлгэрэнгүйг өргөдлийн маягт болон ",
  policies: "RBA оролцооны дүрэм",
  individualH: "02 RBA UNITED ганцаарчилсан оролцоо", individualTitle: "Тохокугийн 5, 6-р ангийн сурагчид / орон тоо 12",
  individualIntro: "Харьяа багаа солих шаардлагагүй. Ердийнхөөс өөр багийн найзуудтай баг бүрдүүлж, хоёр өдрийн олон улсын хөгжлийн солилцоонд оролцох ганцаарчилсан хөтөлбөр. 5-р ангийн сурагчдыг тэмцээний U12 оролцооны дүрэм, бүрэлдэхүүний нөхцөлийг шалгасны дараа албан ёсоор хүлээн авна.",
  individualTotalLabel: "Ердийн оролцооны нийт төлбөр (татвар орсон)", individualTotal: "24,800 иен",
  indDepositLabel: "Шаардлага · бүрэлдэхүүн · дүрмийг шалгаж зөвшөөрсний дараах урьдчилгаа", indBalanceLabel: "Албан ёсоор батлагдсаны дараах үлдэгдэл", fee124: "12,400 иен",
  individualNote: "Сонирхлын бүртгэл үнэгүй. Зөвхөн бүртгүүлэх нь төлбөр эсвэл оролцооны баталгаа болохгүй. Эрт бүртгэлийн хөнгөлөлт дууссан. Хугацаанаас өмнө байгуулагдсан одоогийн гэрээ, төлбөрт анхны нөхцөл хэрэглэгдэх бөгөөд дахин төлбөр шаардахгүй.",
  individualStep: "6-р ангийн сурагчдын эцэг эх албан ёсны маягтаар бүртгүүлнэ үү. 5-р ангийн сурагчид одоогийн маягтын хамрах хүрээнээс өөр тул эхлээд RBA-аас оролцооны шаардлагыг асууна уу. RBA шаардлага, бүрэлдэхүүн, дүрэм, орон тоог шалгаж, албан ёсны нөхцөлийг бичгээр танилцуулж, эцэг эхийн зөвшөөрлийн дараа тусдаа урьдчилгаа төлбөрийн мэдэгдлийг (12,400 иен, өргөдлийн дугаартай холбогдсон) илгээнэ.",
  indStepLabel: "Оролцооны сонирхол · урьдчилгаа төлбөрийн журам", individualCta: "6-р ангийн сурагчийн оролцооны сонирхлыг бүртгүүлэх",
  individualSmall: "5-р ангийн оролцооны зөвлөгөө:", mailLabel: "RBA албан ёсны и-мэйл",
  themesH: "Тэмцээнд ажиллах хөгжлийн сэдвүүд",
  themes: ["Бөмбөг барихаас өмнөх шийдвэр, зай барих, багийн найзуудтайгаа уялдах", "Хамгаалалт-довтолгооны шилжилт, 1-ийн эсрэг 1 болон тооны давуу талын шийдвэр, тоглолтын үеийн харилцаа", "Тоглолтын дараах дүгнэлт болон дараагийн тоглолтод ашиглах даалгавар тогтоох"],
  campH: "2-р сарын урьдчилсан дасгал сургуулилтын тухай",
  campBody: "2-р сарын 6, 7-ны кэмпийг сонирхсон тоглогчдын урьдчилсан дасгал, баг бүрдүүлэхэд ашиглахаар төлөвлөж байна. Байр, хэрэгжүүлэх нөхцөл баталгаажсаны дараа тусад нь мэдэгдэнэ. Кэмп нь сайн дурын оролцоотой бөгөөд тэмцээний оролцооны төлбөрт ороогүй.",
  individualAfter: "Аль хэдийн бүртгүүлсэн эсвэл төлсөн бол дахин бүртгүүлэх, төлөх шаардлагагүй. RBA-ийн тусдаа мэдэгдлийг шалгана уу. Урьдчилгааг тулган шалгаж, албан ёсоор батлагдсаны дараа үлдэгдэл болон төлбөрийн хугацааг бичгээр мэдэгдэнэ. Байр, тээврийн зардал тусдаа.",
  refund2Summary: "Бүрэн буцаан олгох тохиолдлууд",
  individualRefund: "Шаардлага хангахгүй, орон тоо дүүрсэн, бүрэлдэхүүн бүрдэхгүй, зохион байгуулагчийн шалтгаанаар цуцлагдсан, аюулгүй байдлын тогтолцоо бүрдээгүй, эцсийн дүрэмтэй санал нийлэхгүй, албан ёсоор батлагдахаас өмнө татгалзсан тохиолдолд урьдчилгааг бүрэн буцаан олгоно.",
  bandH: "Оролцогчийн зүгээс цуцлах · буцаан олголт", bandRows: [{ when: "Эхний өдрөөс 8-аас дээш хоногийн өмнө", rate: "Бүрэн буцаан олголт (100%)" }, { when: "Эхний өдрөөс 7–4 хоногийн өмнө", rate: "50% буцаан олголт" }, { when: "Эхний өдрөөс 3 хоногийн өмнөөс өдөр хүртэл", rate: "Зарчмын хувьд буцаан олголтгүй" }], bandNote: "Зохион байгуулагчийн шалтгаанаар арга хэмжээ цуцлагдвал төлбөр бүрэн буцаан олгогдоно. Тухайн төрлийн бичгэн нөхцөл болон RBA-ийн оролцооны дүрэм давуу хэрэглэнэ.",
  photosAlt: ["Талбайд жагссан тоглогчид", "Гэрэлтүүлгийн дорх тоглогчдын танилцуулга", "Залуу тоглогчдын наадмын үзүүлбэр"],
  overseasH: "03 Гадаадын U12 баг",
  overseasBody: "Насанд хүрсэн төлөөлөгч оролцооны нөхцөл болон хүссэн хүний тоог мэдэгдэнэ үү. Тэмцээний оролцооны төлбөр, хугацаа, нөхцөлийг бичгээр эцэслэн тогтоосны дараа тусдаа төлбөрийн мэдэгдлийг илгээнэ. Аяллын зардал нь тусдаа гэрээ.",
  overseasFree: "Өргөдөл үнэгүй. Нэг багийн нэр болон насанд хүрсэн төлөөлөгчийн и-мэйлээр өргөдөл гаргана уу. Төлбөрийг иенээр, эрт бүртгэлийн үнэ болон түүний хугацааг хүсэж болно. RBA бичгэн нөхцөл илгээсний дараа нөхцөлд хариулах боломжтой; уригдсаны дараа бүрэлдэхүүнээ бүртгүүлэх эсвэл солих боломжтой. RBA бүрэлдэхүүн илгээхийг урихаас өмнө тоглогчдын мэдээллийг бүү оруулаарай.",
  overseasCta: "Гадаадын багийн оролцооны зөвлөгөө", overseasAlt: "English хуудас", overseasNote: "Японы дотоодын багийн төлбөрийн холбоосыг гадаадын багт бүү ашиглаарай.",
  experienceH: "Тэмцээнээс гадна ч хүүхэд гол дүрд байх цаг.",
  experienceIntro: "Тэмцээнийг төвд нь тавьж, зөвхөн ялалт-ялагдалд чиглээгүй хөгжлийн солилцооны наадам төлөвлөж байна. Үзүүлбэрүүд нь хүүхдийн амралт, аюулгүй байдлыг нэн тэргүүнд тавьж, хэрэгжүүлэх нөхцөл баталгаажсаны дараа шийдэгдэнэ.",
  expCards: [
    { kicker: "DAY 1｜2/27", title: "Уулзаж, суралцах", body: "Бүх багийн танилцуулга · нээлтийн ёслол, хөгжлийн солилцооны тоглолт, бүс нутгийн үзүүлбэр, дүгнэлтийг төлөвлөж байна." },
    { kicker: "DAY 2｜2/28", title: "Сорилт, холболт", body: "Хөгжлийн солилцооны тоглолт, дэмжих туршлага, бүх багийн сорилтыг үнэлэх хаалтын ёслолыг төлөвлөж байна." },
    { kicker: "FESTIVAL MARKET", title: "FESTIVAL MARKET", body: "Орон нутгийн хоол, бараа, спортын хэрэгсэл, дурсгалын бараа. Худалдаачид, барааг нөхцөл баталгаажсаны дараа зарлана." },
  ],
  experienceSmall: "Бүх тоглогчийн оролцооны боломж, зохих амралт, эцэг эхийн зөвшөөрөл, гэрэл зураг, хөгжмийн эрх, үзэгчдийн аюулгүй урсгалыг эрхэмлэдэг. Оролцогч багууд, хөтөлбөр, үзүүлбэрийн агуулга тохируулалтын шатандаа байна.",
  festKicker: "RIOT BASKETBALL ACADEMY / FESTIVAL EXPERIENCE", festH: "Тоглолтын цаана, дараагийн өсөлт.",
  festCards: [
    { tag: "01 / TEAMS & PROGRAM", title: "Оролцогч багууд · тэмцээний хөтөлбөр", body: "Зөвхөн албан ёсоор батлагдсан, нийтлэх зөвшөөрөл өгсөн багуудыг тоглолтын хуваарь, байрны мэдээлэлтэй хамт дараалан нийтэлнэ. Одоогоор бэлтгэлийн шатандаа байна." },
    { tag: "02 / GAME PRESENTATION", title: "Тоглогч бүр гол дүрд байх тэмцээний танилцуулга", body: "Бүх багийн танилцуулга, хөтлөгч, орон нутгийн үзүүлбэр, нээлт, хаалтын танилцуулгыг төлөвлөж байна. Байрны тоног төхөөрөмж, аюулгүй байдал, амралт, үзүүлбэрийн нөхцөл баталгаажсаны дараа хэрэгжинэ." },
    { tag: "03 / MEDIA", title: "Албан ёсны гэрэл зураг · оролцооны бүртгэл", body: "Бүх тоглогчид тэгш гэрэл зургийн боломж олгохоор төлөвлөж байна. Гэрэл зураг, хязгаарлагдмал худалдаа, олон нийтийн хэрэглээ, зар сурталчилгааг тус тусад нь эцэг эхийн зөвшөөрлөөр удирддаг. Гэрэл зургийн худалдаа эхлээгүй байна." },
    { tag: "04 / FAN ZONE", title: "Гэр бүл, орон нутгийн иргэдэд", body: "Орон нутгийн хамтран ажилладаг дэлгүүрүүд, шидэлтийн туршлага, гэрэл зургийн цэгийг судалж байна. Ашиглах боломжтой талбай, үзэх нөхцөл, аюулгүй байдлын төлөвлөгөө баталгаажсаны дараа нийтэлнэ." },
  ],
  communityKicker: "SHIBATA / SENNAN COMMUNITY FESTIVAL", communityH: "Сагсан бөмбөгөөс, орон нутгийн наадам руу.",
  communityBody: "Зөвхөн тоглож буй тоглогчид төдийгүй гэр бүл, орон нутгийн иргэд ч таашаал авах хоёр өдрийг зорьж, Сэннаны хоол, гар урлал, бүс нутгийн соёлыг танилцуулах боломжийг бэлтгэж байна.",
  communityCards: [
    { title: "Хоол, орон нутгийн бүтээгдэхүүн", body: "Орон нутгийн чихэр, боловсруулсан хөдөө аж ахуйн бүтээгдэхүүн, хөнгөн хоолны танилцуулга, худалдааг судалж байна." },
    { title: "Соёл, тайз", body: "Орон нутгийн чир, бүжиг, хөгжмийн үзүүлбэрийн зөвлөгөө." },
    { title: "Гэр бүлийн туршлага", body: "Шидэлтийн туршлага, орон нутгийн ажил, гар урлалын танилцуулгыг судалж байна." },
    { title: "Байгууллагын хамтын ажиллагаа", body: "Бэлэн мөнгөний ивээн тэтгэлэг, бараа · үйлчилгээний дэмжлэг, худалдаа, орон нутгийн сурталчилгааны зөвлөгөө." },
  ],
  communitySmall: "Төлөвлөлтийн шатанд байна. Худалдаа, хоолны үйлчилгээ, гадаа ашиглалт, үзэгчид, үзүүлбэр нь байгууламжийн зөвшөөрөл, аюулгүй байдлын төлөвлөгөө, шаардлагатай бизнесийн зөвшөөрлийг шалгасны дараа шийдэгдэнэ. Ил гал ашиглахыг урьдчилан таамаглахгүй бөгөөд дэлгүүр, байгууллага, их сургуулийн оролцоо эсвэл олон нийтийн элсэлтийг баталгаажуулахгүй.",
  vendorCta: "Орон нутгийн дэлгүүр · худалдааны үнэгүй зөвлөгөө", sponsorCta: "Байгууллагын ивээн тэтгэлэг · орон нутгийн хамтын ажиллагааны үнэгүй зөвлөгөө", danceCta: "Чир · бүжгийн үзүүлбэрийн үнэгүй зөвлөгөө",
  enquiryNote: "Зөвхөн зөвлөгөө нь захиалга, төлбөр, гэрээ үүсгэхгүй. Баталгаажсан агуулгыг эцэслэн тогтоосны дараа зарлана.",
  teamPlanH: "Багийн төсөв · нэмэлт дасгалжуулалтын талаар ч зөвлөгөө авах боломжтой",
  teamPlanBody1: "Японы дотоодын багийн оролцооны төлбөр 66,000 иенийг (татвар орсон) оролцогч тоглогчдын тоонд энгийнээр хуваавал 8 тоглогч бол нэг хүнд 8,250 иен, 10 бол 6,600 иен, 12 бол 5,500 иен болно. Энэ нь зөвхөн зардлын хуваалтын лавлагаа бөгөөд оролцогчдын тооны дүрэм эсвэл ганцаарчилсан оролцооны төлбөр биш юм.",
  teamPlanBody2: "Тэмцээний өмнөх эсвэл дараах нэмэлт клиник, дасгалын тоглолт, баг тус бүрийн спортын зохион байгуулалтын дэмжлэгийн талаар ч зөвлөгөө авах боломжтой. Хүссэн агуулгаас хамаарч тэмцээний оролцооны төлбөрөөс тусад нь үнийн санал гаргана.",
  teamPlanSmall: "Нэмэлт дасгалжуулалт нь сайн дурын сонголт. Байр, тээвэр, аялалтай холбоотой үйлчилгээ нь тусдаа гэрээ, тусдаа төлбөртэй. Үнийн саналын зөвлөгөө үнэгүй бөгөөд захиалга, төлбөр дагалдахгүй.",
  teamPlanCta: "Багийн аялал · нэмэлт дасгалжуулалтын зөвлөгөө (үнэгүй)",
  businessH: "Мияги дахь өсвөрийн сагсан бөмбөгийг дэмжээрэй",
  businessSponsor: "Энэ наадамд зориулсан ивээн тэтгэлэгийн санал: Үндсэн түнш 300,000 иен; Албан ёсны түнш 150,000 иен; Орон нутгийн түнш 100,000 иен. Эрх, татварын зохицуулалт, цуцлах нөхцөл, нэхэмжлэх нь бичгэн гэрээ шаардана. Оролцоо, хэвлэл мэдээллийн хүрээ, гадаадын багийн оролцоог баталгаажуулахгүй.",
  businessVendor: "Худалдааны санал: 1 өдөр 5,000 иен / 2 өдөр 10,000 иен, эсвэл шаардлага хангасан бодит борлуулалтын 10% (хоёуланд нь биш). Байрны зөвшөөрөл болон бичгэн үйл ажиллагааны нөхцөл шаардлагатай. Худалдаачид өөрийн борлуулалт, төлбөр, буцаалтад хариуцлага хүлээнэ.",
  businessNote: "Байгууллагын ивээн тэтгэлэг, худалдааны хамтын ажиллагаа, бараа борлуулалт бүгд эхлээд нөхцөл баталгаажуулалт, бичгэн гэрээ шаарддаг; зөвлөгөө үнэгүй бөгөөд автоматаар төлбөр авахгүй.",
  rosterH: "Бүрэлдэхүүний бүртгэл ба MY HOME COURT",
  rosterBody1: "Багийг баталсны дараа RBA насанд хүрсэн багийн төлөөлөгчид бүрэлдэхүүн бүртгүүлэх аргыг мэдэгдэнэ. Эцэг эхийн тусдаа урилга болон тоглогчийн мэдээллийн холболт бэлтгэлийн шатандаа байна.",
  rosterBody2: "Тоглогчийн өөрийн и-мэйл биш, эцэг эхийн холбоо барих мэдээллийг үндсэн болгоно уу. Одоо байгаа RBA ID-г дахин ашиглаж, ах дүү нарыг тоглогч тус бүрээр удирдана. Үнэгүй RBA ID бүртгэл нь сайн дурын бөгөөд оролцоо, тоглох боломжийн нөхцөл биш юм.",
  rosterLink: "MY HOME COURT ашиглах заавар (япон хэлээр)", rosterForm: "Олон улсын бүрэлдэхүүний маягт — зөвхөн уригдсан багуудад",
  storeKicker: "RBA STORE / EVENT COLLECTION", storeH: "RBA шууд борлуулалт · тэмцээний дурсгалын бараа",
  storeBody: "RIZEHOPE бол тэмцээний нэр. RBA дурсгалын футболк үйлдвэрлэж, борлуулахаар төлөвлөж байна (төлөвлөсөн үнэ 3,500 иен). Эцсийн үнэ, үзүүлэлт, хүргэх хугацаа хараахан тогтоогдоогүй байна. Газар дээрх худалдаа, гэрэл зургийн худалдааг зөвшөөрөл, гэрээ баталгаажсаны дараа зарлана.",
  storeCta: "Дурсгалын барааны сонирхлыг бүртгүүлэх (үнэгүй; япон маягт)",
  storeSmall: "Сонирхлын бүртгэл нь нөөцийг хадгалахгүй, худалдан авах үүрэг үүсгэхгүй, төлбөр авахгүй. Одоо байгаа RBA хувцасны цуглуулгаас тусдаа бараа юм.",
  storeLink: "RBA албан ёсны онлайн дэлгүүр (япон хэлээр)",
  festFinalSmall: "Ерөнхий тэмцээний мэдээлэлд нэвтрэх шаардлагагүй. Насанд хүрээгүй хүмүүсийн нэр, холбоо барих мэдээлэл, гэрэл зургийг нийтлэхгүй (тусдаа нийтлэх зөвшөөрөл авсан агуулгаас бусад).",
  jaPageLink: "Япон хэл дээрх тэмцээний хуудас",
  partnersH: "Байгууллага · орон нутагтай хамтдаа бүтээх тэмцээн", sponsorH: "Байгууллагын ивээн тэтгэлэг",
  sponsorBody: "Хүүхдийн оролцооны боломж, аюулгүй зохион байгуулалтыг дэмжих түншүүдийг хайж байна.",
  plans: [
    { name: "Үндсэн түнш", desc: "Шүүгч · эмнэлгийн тусламж · орчуулга зэрэг зохион байгуулалтын суурь", price: "300,000 иен" },
    { name: "Албан ёсны түнш", desc: "Байрны зохион байгуулалт · аюулгүй байдлын хэрэгсэл зэрэг", price: "150,000 иен" },
    { name: "Орон нутгийн түнш", desc: "Орон нутгийн оролцооны боломж · аюулгүй солилцоо", price: "100,000 иен" },
  ],
  proposal: "Санал болгосон дүн",
  sponsorNote: "Гэрээ, байгууламжийн зөвшөөрлийн хүрээнд байгууллагын танилцуулга, үр дүнгийн тайланг хийнэ. Хүрэх тоо, борлуулалтын үр дүн, гадаадын багийн оролцоог баталгаажуулахгүй. Татварын ангилал, гэрээний агуулга, цуцлах нөхцөлийг тохиролцсоны дараа тусдаа нэхэмжлэх, төлбөрийн мэдэгдэл илгээнэ.",
  vendorsH: "Худалдаа · борлуулалтын түнш", vendorsBody: "Спортын хэрэгсэл, орон нутгийн бүтээгдэхүүн зэрэг худалдааны зөвлөгөөг хүлээн авч байна. Дараах хоёроос нэгийг сонгох санал юм.",
  vendorFixed: "Тогтмол худалдааны төлбөр (санал)", vendorFixedNote: "1 өдөр / 2 өдөр 10,000 иен", vendorShare: "Бодит борлуулалтаас хамаарсан (санал)", vendorShareNote: "Татвар · хүргэлт · буцаалтын цуцлалтыг оруулахгүй",
  vendorsNote: "Тогтмол төлбөр болон борлуулалтын хувийг хамтад нь авахгүй. Талбай, цахилгаан, ачилт, татварын ангилал, тооцоо, аюулгүй байдлын нөхцөлийг бичгээр шалгасны дараа тусдаа төлбөрийн мэдэгдэл илгээнэ. Хоолны худалдаа нэмэх нь зөвлөгөө шаарддаг. Борлуулалт, төлбөр, буцаалтыг худалдаачин хариуцна.",
  performanceH: "Чир · бүжгийн үзүүлбэр", performanceTitle: "Орон нутгийн хүүхдүүдэд ч танилцуулгын тайз.",
  performanceBody: "Нэг байгууллагад 5–10 минутыг үндсэн болгож, нээлтийн ёслол эсвэл тоглолтын хоорондох завсарлагад үзүүлбэр төлөвлөж байна. Үзүүлбэрийн бүртгэлийн төлбөр, үзүүлбэр үзэгчдийн төлбөр үнэгүй гэсэн санал юм.",
  performanceBody2: "Үзүүлбэрийн өдөр, хүний тоо, дуу авиа, дагалдан явах, дууны ашиглалтын эрх, гэрэл зураг, үзүүлбэрийн төлбөр, тээврийн зардлыг тусдаа хэлэлцээрийн дараа эцэслэн тогтооно. Зөвхөн өргөдөл гаргах нь үзүүлбэрийг баталгаажуулахгүй.",
  goodsH: "Тэмцээний дурсгалын футболк", goodsTitle: "RBA анхны дурсгалын футболк (үйлдвэрлэхээр төлөвлөж байна)", goodsPriceLabel: "Төлөвлөсөн үнэ / 1 ширхэг", goodsPrice: "3,500 иен",
  goodsBody: "Загвар, материал, хэмжээний хүснэгт, татвар орсон албан ёсны үнэ, хүргэх хугацаа, хүлээн авах арга, хүргэлтийн төлбөр, цуцлах нөхцөл баталгаажсаны дараа худалдан авалтыг мэдэгдэнэ. Худалдан авах сонирхлын бүртгэл үнэгүй бөгөөд худалдан авах үүрэг, нөөцийн баталгаа, төлбөр байхгүй.",
  goodsCta: "Дурсгалын футболкны урьдчилсан мэдэгдлийг хүсэх (үнэгүй)",
  spectatorsH: "Үзэх · зочлох тухай",
  spectatorsBody: "Үзэх нөхцөл, орох боломжтой хүний тоо, нээх цаг, үзэх зааврыг байгууламж, аюулгүй байдлын тогтолцоог шалгасны дараа мэдэгдэнэ. Үзэх тасалбарын худалдаа хараахан эхлээгүй байна.",
  lineCta: "RBA албан ёсны LINE-аар хамгийн сүүлийн мэдээллийг хүлээн авах",
  flowH: "Өргөдөл гаргасны дараах урсгал",
  flowBody: "Японы дотоодын баг: албан ёсны өргөдөл → өргөдлийн баталгаажуулалтын дугаартай тусдаа урьдчилгаа мэдэгдэл → 33,000 иений урьдчилгаа төлбөр, тулгалт → түр хүлээн авалт · шалгалт → албан ёсны баталгаа, үлдэгдлийн мэдэгдэл → нөхцөл, бүрэн төлбөр баталгаажсаны дараа оролцоо эцэслэн баталгаажна. Ганцаарчилсан: үнэгүй сонирхлын бүртгэл → шаардлага · бүрэлдэхүүн · дүрмийн шалгалт → нөхцөлийг бичгээр танилцуулах · эцэг эхийн зөвшөөрөл → тусдаа урьдчилгаа мэдэгдэл → төлбөрийн тулгалт · албан ёсны оролцооны баталгаа → үлдэгдлийн мэдэгдэл. Гадаадын баг: нөхцөлийг бичгээр баталсны дараа тусдаа мэдэгдэл. Ивээн тэтгэлэг · худалдаа: үнэгүй зөвлөгөө → бичгэн гэрээ → тусдаа нэхэмжлэх · төлбөр. Үзүүлбэр · дурсгалын футболк: үнэгүй сонирхлын бүртгэл → нөхцөл эцэслэн тогтоох → тусдаа мэдэгдэл.",
  flowSmall: "Оролцоо, буцаан олголтын нөхцөлийг маягт бүр болон ", contactCta: "Өргөдөл · төлбөрийн талаар асуух",
  conceptH: "Үзэл баримтлал", conceptTitle: "Бүс нутаг ба дэлхий нэг талбайд.",
  conceptLead: "RIZEHOPE JAPAN 2027 нь U12 олон улсын солилцооны сагсан бөмбөгийн тэмцээн юм. Японы дотоодын U12 баг, өөрийн сургууль・клубтаа харьяалагдсан хэвээрээ оролцдог хувийн оролцогчид (RBA UNITED), мөн гадаадаас ирэх хүүхдүүд Шибата хотын нэгдсэн гимназиумын нэг талбайд зогсоно. Зорилго нь зөвхөн ялалт・ялагдлаар хэмжигдэхгүй туршлага юм. Өөр хамтрагчид, өөр өрсөлдөгчид, өөр газарт тоглох туршлага өөрөө хүүхдийг өсгөдөг.",
  conceptPoints: [
    { title: "Хөгжил нь төвд", body: "RBA-ийн хөтөлбөр нь залуучуудын хөгжил・олон улсын солилцоог зорилготой ашгийн бус үйл ажиллагаа бөгөөд оролцооны төлбөрийг бодит зардалд барьдаг. RIZEHOPE ч мөн адил үндсэн зарчмаар явагдана." },
    { title: "Баг ба хувь хүн нэг талбайд", body: "Японы дотоодын U12 баг (дээд тал нь 10 багийн байр) болон Тохоку бүсийн 6-р ангийн сурагчдыг төв болгосон UNITED хувийн оролцоо (12 байр) нэг талбайд зогсдог хэлбэр юм. Гадаадын хүүхдүүдийг ч мөн энэ хүрээнд угтдаг." },
    { title: "Нэг удаагийнх биш", body: "RIZEHOPE нь Тохоку бүсэд нээгддэг олон улсын хөгжлийн тэмцээн болон жил бүр өсгөж явах тэмцээн юм. 2027 оны анхны тэмцээний үр дүнд үндэслэн хоёр дахь удаагийн хэлбэрийг шийднэ." },
  ],
  unitedH: "RBA UNITED-ийн тухай",
  unitedBody: "RBA UNITED нь сургууль・клубын харьяаллаа өөрчлөхгүйгээр оролцох боломжтой RBA-ийн хувийн оролцооны хөтөлбөр юм. Шилжилт ч, шалгаруулалт ч хэрэггүй. Оролцохыг хүссэн тоглогч хувьдаа өргөдөл гаргаж, зөвхөн тэр тэмцээнд зориулан бүрдүүлсэн UNITED-ийн тоглогчийн хувиар дотоодын тэмцээнээс гадаадын олон улсын тэмцээн хүртэл оролцоно. RIZEHOPE JAPAN 2027 нь тэр UNITED дэлхийн багуудыг Японд урьдаг 'урих тал'-ын тэмцээн юм.",
  unitedPointsLine: "Шилжилтгүй／Шалгаруулалтгүй／Хүссэн хүн бүр оролцоно／Зорилго нь хөгжил",
  unitedWindow: "UNITED-ийн зөвлөгөө・өргөдлийн цонхыг төлөөлөгч Нишио Масато тогтмол хариуцдаг.",
  unitedLink: "RBA UNITED-ийн дэлгэрэнгүйг үзэх",
  teamsH: "Оролцох багууд",
  teamsLead: "Оролцох багууд нь албан ёсны өргөдөл болон зохион байгуулагчийн зөвшөөрлөөр баталгааждаг. Одоогийн баталгаажсан байдал дараах байдалтай байна (2026 оны 12-р сарын 30-ны байдлаар). Эцсийн оролцох багууд өргөдлийн эцсийн хугацаа болох 2027 оны 1-р сарын 12-нд баталгаажна.",
  teamsConfirmedH: "Оролцоо нь баталгаажсан багууд", teamsAdjustingH: "Оролцохоор төлөвлөсөн・тохиролцож буй багууд",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "Японы дотоодын U12 баг" },
    { name: "Намиока Минами мини сагсан бөмбөгийн клуб", note: "Японы дотоодын U12 баг (Аомори, Намиока)" },
    { name: "RBA UNITED (хувийн оролцоо)", note: "Тохоку бүсийн 5・6-р ангийн сурагчдаас бүрдэх хувийн оролцооны баг (12 байр). Баталгаажсан оролцогчид байгаа бөгөөд үлдсэн байрыг 2027 оны 1-р сарын 12 хүртэл хүлээн авч байна" },
  ],
  teamsAdjusting: [
    { name: "Монгол (INJ – Center for Nomadic Knowledge)", note: "Багийн оролцоог тохиролцож байна" },
    { name: "Солонгосоос ирэх хувийн оролцоо (RBA UNITED)", note: "Оролцоог тохиролцож байна" },
    { name: "Passion Sports (Филиппин)", note: "Багийн оролцоог тохиролцож байна" },
    { name: "Цүрүока Баскет-но-Хироба (Ямагата)", note: "Оролцоог дахин хэлэлцэж байна" },
  ],
  teamsNote: "'Тохиролцож буй' багууд нь албан ёсны өргөдөл・зөвшөөрөл дуусах хүртэл оролцоо нь баталгаажаагүй. Үүнээс гадна Тайвань・Вьетнамыг оролцуулсан гадаад багуудад урилгыг өргөтгөж байна. Баталгаажсан байдлыг өргөдлийн эцсийн хугацааны дараа шинэчилнэ.",
  metaTitle: "RIZEHOPE JAPAN 2027｜Олон улсын өсвөрийн сагсан бөмбөгийн наадам · Оролцооны өргөдөл | RBA",
  metaDescription: "2027 оны 2-р сарын 27, 28 · Мияги муж, Шибата хот. Өргөдөл хүлээн авах эцсийн хугацаа 2027 оны 1-р сарын 12. Японы дотоодын U12 багийн өргөдөл ба урьдчилгаа, ганцаарчилсан үнэгүй сонирхлын бүртгэл, гадаадын багийн оролцооны зөвлөгөө, байгууллагын ивээн тэтгэлэг, худалдаа, чир бүжгийн үзүүлбэр, дурсгалын футболкны зөвлөгөөний цонх.",
};

const en: Copy = {
  date: "Saturday 27 & Sunday 28 February", venue: "Shibata Town Gymnasium, Miyagi", deadline: "Applications close: Tuesday, 12 January 2027",
  tagline1: "A stage where children meet the world.", tagline2: "Two days connecting basketball, development, international exchange and local culture. Up to 10 U12 teams from Japan and overseas are planned.",
  chooseCta: "Choose how to take part", navLabel: "Event page navigation", nav: ["Concept", "Take part & pay", "Enjoying the event", "Teams", "Sponsors & vendors", "Performances", "Event T-shirt", "Spectators"],
  closedNote: "New online applications have closed. Please contact RBA for details.",
  chooseH: "Choose how to take part", chooseNoteTitle: "The procedure differs by category",
  chooseNote: "Domestic teams in Japan submit the official application form, receive an individual notice with an application confirmation number from RBA, and then pay the ¥33,000 deposit. UNITED individual entry starts with a free expression of interest. Overseas teams start with a free enquiry. The deposit is a provisional acceptance; formal participation is confirmed after review. Individual entrants receive individual payment instructions only after eligibility, squad composition and the terms are confirmed and written consent is given. If you have already paid, you do not need to pay again.",
  chooseSmall: "Please choose the one route that applies to you. Travel costs are not included in the participation fee.",
  audienceLabel: "Ways to take part",
  audience: [
    { title: "Domestic teams (Japan)", sub: "U12 · team representative", action: "¥33,000 deposit ›", href: "#domestic" },
    { title: "Individual entry", sub: "Tohoku · parents of 5th & 6th graders (5th grade: eligibility check)", action: "Free expression of interest ›", href: "#individual" },
    { title: "Overseas teams", sub: "Overseas U12 team representative", action: "Participation enquiry ›", href: "#international" },
  ],
  domesticH: "01 Domestic U12 teams (Japan)", domesticTitle: "Two days as a team", totalLabel: "Total two-day participation fee (tax incl.)", domesticTotal: "¥66,000",
  depositLabel: "Payable on application (deposit)", balanceLabel: "Balance after formal approval", fee33: "¥33,000",
  maxTeams: "Up to 10 teams in total are planned, including domestic, overseas and UNITED teams.",
  stepLabel: "Formal application · deposit required",
  domesticStep: "An adult team representative submits the official application form once per team. After RBA confirms the application details, participation conditions and places, an individual deposit notice with an application confirmation number is sent to the registered email address. The ¥33,000 deposit is required. Submitting the form alone does not create a charge, reserve a place or guarantee participation.",
  domesticCta: "Apply as a domestic U12 team (¥33,000 deposit)", refUnknown: "If you do not know your number, please contact RBA.",
  domesticAfter: "When paying, enter the same email address as the application, the official team name and the application confirmation number given by RBA. Paying the deposit alone does not confirm participation. RBA reviews eligibility, places and operating conditions, and after formal approval notifies the ¥33,000 balance and its deadline in writing. Participation is confirmed once the conditions and full payment are confirmed. Please do not pay twice.",
  refundSummary: "Refunds & participation conditions",
  domesticRefund: "The deposit is refunded in full if eligibility is not met, places are full, the organiser cancels, a safe operating structure cannot be established, the final terms cannot be agreed, or you withdraw before participation is confirmed. For details, see the application form and the ",
  policies: "RBA participation policies",
  individualH: "02 RBA UNITED individual entry", individualTitle: "Tohoku 5th & 6th graders / 12 places",
  individualIntro: "No need to change your team. An individual-entry programme where you form a team with different teammates than usual and take on two days of international development exchange. Fifth graders are formally accepted after the event's U12 participation rules and squad conditions are confirmed.",
  individualTotalLabel: "Standard total participation fee (tax incl.)", individualTotal: "¥24,800",
  indDepositLabel: "Deposit after eligibility, composition and terms are confirmed and agreed", indBalanceLabel: "Balance after formal approval", fee124: "¥12,400",
  individualNote: "Expressing interest is free. Registration alone creates no charge and no confirmed place. The early-bird offer has ended. Agreements and payments completed before the deadline keep their original conditions; no second payment will be requested.",
  individualStep: "Parents of sixth graders: please register via the official form. Fifth graders: the current form covers a different group, so please first consult RBA about eligibility. After RBA confirms eligibility, composition, terms and places, the formal conditions are presented in writing and, once a parent consents, individual deposit instructions (¥12,400, linked to the application number) are sent.",
  indStepLabel: "Expression of interest & deposit procedure", individualCta: "Register interest for a sixth grader",
  individualSmall: "Fifth-grade participation enquiries:", mailLabel: "RBA official email",
  themesH: "Development themes for the event",
  themes: ["Decision-making before catching the ball, spacing and linking with teammates", "Transition play, 1-on-1 and numbers-up decisions, communication during games", "Post-game review and setting tasks to use in the next play"],
  campH: "About the February pre-event training",
  campBody: "The 6–7 February camp is planned as pre-event training and team-building for players who wish to take part. The venue and conditions will be announced once confirmed. The camp is optional and is not included in the event participation fee.",
  individualAfter: "If you have already registered or paid, there is no need to register or pay again. Please check RBA's individual notice. After the deposit is reconciled and formal approval is given, the balance and its deadline are notified in writing. Accommodation and travel are separate.",
  refund2Summary: "Cases where a full refund applies",
  individualRefund: "The deposit is refunded in full if eligibility is not met, places are full, a squad cannot be formed, the organiser cancels, a safe operating structure cannot be established, the final terms are not agreed, or you withdraw before formal approval.",
  bandH: "Cancellation by participants & refunds", bandRows: [{ when: "8 or more days before the first day", rate: "Full refund (100%)" }, { when: "7–4 days before the first day", rate: "50% refund" }, { when: "3 days before to the day itself", rate: "No refund in principle" }], bandNote: "If the organiser cancels the event, all payments are refunded in full. The written terms for your category and the RBA participation policies take precedence.",
  photosAlt: ["Players lined up on court", "Player introductions under the spotlight", "A festival performance by young players"],
  overseasH: "03 Overseas U12 teams",
  overseasBody: "An adult representative can share your participation conditions and expected numbers. The sports participation fee, deadlines and conditions are confirmed in writing first, and individual payment instructions follow. Travel is a separate contract.",
  overseasFree: "Applying is free. Please apply with the same club name and adult representative email throughout. You can request the fee in JPY, any early-entry rate and its deadline. Once RBA sends written terms, you can respond to them; rosters can be registered or replaced after an invitation. Please do not enter player details before RBA invites your team to submit its roster.",
  overseasCta: "Enquire as an overseas team", overseasAlt: "Japanese event page", overseasNote: "Overseas teams: please do not use the domestic teams' payment links.",
  experienceH: "Beyond the games, time when the children are the stars.",
  experienceIntro: "Centred on the games, a development-exchange festival that does not lean only on winning and losing is being planned. Presentation puts children's rest and safety first and is decided once operating conditions are confirmed.",
  expCards: [
    { kicker: "DAY 1 | 27 Feb", title: "Meet and learn", body: "All-team introductions and an entrance ceremony, development exchange games, local performances and reflection are planned." },
    { kicker: "DAY 2 | 28 Feb", title: "Challenge and connect", body: "Development exchange games, a cheering experience and a closing ceremony honouring every team's challenge are planned." },
    { kicker: "FESTIVAL MARKET", title: "FESTIVAL MARKET", body: "Local food and goods, sports equipment and commemorative items. Vendors and products will be announced once conditions are confirmed." },
  ],
  experienceSmall: "Playing time for everyone, proper rest, guardian consent, photography and music rights, and safe spectator flow are all valued. Participating teams, the programme and performance content are still being arranged.",
  festKicker: "RIOT BASKETBALL ACADEMY / FESTIVAL EXPERIENCE", festH: "Beyond the game, the next growth.",
  festCards: [
    { tag: "01 / TEAMS & PROGRAM", title: "Teams and official programme", body: "Only formally accepted teams with publication permission will be listed, together with fixtures and venue details, in sequence. Now in preparation." },
    { tag: "02 / GAME PRESENTATION", title: "Every player matters", body: "Team introductions, MC, local performances and entrance and closing ceremonies are planned, subject to venue facilities, safety, rest and performance conditions." },
    { tag: "03 / MEDIA", title: "Official photos and participation records", body: "Equal opportunities for photos are planned for all players. Photography, restricted sales, public use and advertising are managed under separate guardian permissions. Photo sales have not started." },
    { tag: "04 / FAN ZONE", title: "For families and local residents", body: "Local partner shops, shooting experiences and a photo spot are being explored. Details follow once usable areas, spectator conditions and the safety plan are confirmed." },
  ],
  communityKicker: "SHIBATA / SENNAN COMMUNITY FESTIVAL", communityH: "From basketball to a community festival.",
  communityBody: "The aim is two days that not only the players but also families and local residents can enjoy, with opportunities to introduce Sennan food, crafts and local culture.",
  communityCards: [
    { title: "Food and local products", body: "Introducing and selling local sweets, processed farm products and light meals is being explored." },
    { title: "Culture and stage", body: "Enquiries for local cheer, dance and music performances." },
    { title: "Family experiences", body: "Shooting experiences and introductions to local work and crafts are being explored." },
    { title: "Company & group partnerships", body: "Enquiries for cash sponsorship, in-kind and service support, vendor stalls and local promotion." },
  ],
  communitySmall: "This is at the planning stage. Vendor stalls, food service, outdoor use, spectating and performances are decided after facility permission, the safety plan and any necessary business permits are confirmed. Open flames are not assumed, and no shop, group, university participation or general admission is guaranteed.",
  vendorCta: "Local shop / vendor enquiry (free)", sponsorCta: "Sponsorship & community partnership enquiry (free)", danceCta: "Cheer / dance performance enquiry (free)",
  enquiryNote: "An enquiry alone creates no booking, payment or contract. Confirmed event details will be announced once finalised.",
  teamPlanH: "Team budgets and extra coaching can also be discussed",
  teamPlanBody1: "Dividing the domestic team participation fee of ¥66,000 (tax incl.) simply by the number of players gives ¥8,250 per player for 8 players, ¥6,600 for 10 and ¥5,500 for 12. This is only a guide to sharing the cost; it is not a rule on player numbers or an individual participation fee.",
  teamPlanBody2: "Additional clinics before or after the event, practice games and team-level sports operations support can also be discussed. Depending on what you would like, these are quoted separately from the competition participation fee.",
  teamPlanSmall: "Extra coaching is optional. Accommodation, transport and travel services are separate contracts and payments. Quotation enquiries are free and involve no booking or payment.",
  teamPlanCta: "Discuss team travel & extra coaching (free)",
  businessH: "Support youth basketball in Miyagi",
  businessSponsor: "Festival-specific sponsorship proposals: Main Partner ¥300,000; Official Partner ¥150,000; Community Partner ¥100,000. Rights, tax treatment, cancellation terms and invoicing require a written agreement. Attendance numbers, media reach and overseas team participation are not guaranteed.",
  businessVendor: "Vendor proposal: ¥5,000 for one day / ¥10,000 for two days, or 10% of eligible actual sales (not both). Venue permission and written operating terms are required. Vendors are responsible for their own sales, payments and returns.",
  businessNote: "Corporate sponsorship, vendor partnerships and merchandise sales all require conditions to be confirmed and agreed in writing first; enquiries are free and never charged automatically.",
  rosterH: "Roster registration and MY HOME COURT",
  rosterBody1: "After a team is accepted, RBA will explain the roster registration process to the adult team representative. Individual guardian invitations and player-information linking are in preparation.",
  rosterBody2: "Please base contact details on the guardians' contacts, not the players' own email addresses. Existing RBA IDs should be reused, and siblings are managed per player. Free RBA ID registration is optional and is not a condition of participation or playing opportunities.",
  rosterLink: "MY HOME COURT information (Japanese)", rosterForm: "International roster form — invited teams only",
  storeKicker: "RBA STORE / EVENT COLLECTION", storeH: "RBA-operated event merchandise",
  storeBody: "RIZEHOPE is the event name. RBA plans to produce and sell commemorative T-shirts (indicative price ¥3,500). The final price, specifications and delivery dates are not yet fixed. On-site sales and photo sales will be announced once permissions and contracts are confirmed.",
  storeCta: "Register merchandise interest (free; Japanese form)",
  storeSmall: "Interest registration does not reserve stock, create a purchase obligation or collect payment. This item is separate from the existing RBA apparel collection.",
  storeLink: "RBA official online store (Japanese)",
  festFinalSmall: "General event information requires no login. Minors' names, contact details and photos are not published (except content published with separate permission).",
  jaPageLink: "Japanese event page",
  partnersH: "An event built with companies and the community", sponsorH: "Corporate sponsorship",
  sponsorBody: "We are looking for partners who support children's participation opportunities and safe operations.",
  plans: [
    { name: "Main Partner", desc: "Operating base: officials, medical cover, interpreters", price: "¥300,000" },
    { name: "Official Partner", desc: "Venue operations, safety equipment and more", price: "¥150,000" },
    { name: "Community Partner", desc: "Local participation opportunities and safe exchange", price: "¥100,000" },
  ],
  proposal: "Proposed amount",
  sponsorNote: "Within the contract and facility permissions, company introductions and outcome reporting are provided. Reach, sales results and overseas team participation are not guaranteed. After the tax category, contract content and cancellation terms are agreed, invoicing and payment instructions are sent individually.",
  vendorsH: "Vendor & sales partners", vendorsBody: "We accept vendor enquiries for sports equipment, local products and more. The proposal is a choice of one of the following two.",
  vendorFixed: "Fixed vendor fee (proposal)", vendorFixedNote: "1 day / ¥10,000 for 2 days", vendorShare: "Share of actual sales (proposal)", vendorShareNote: "Excluding tax, shipping and returns/cancellations",
  vendorsNote: "The fixed fee and the sales share are never charged together. After the area, power supply, load-in, tax category, settlement and safety conditions are confirmed in writing, individual payment instructions are sent. Adding food stalls requires separate consultation. Sales, payments and returns are handled by the vendor.",
  performanceH: "Cheer & dance performances", performanceTitle: "A stage for local children, too.",
  performanceBody: "Performances of about 5–10 minutes per group are planned for the opening ceremony and breaks between games. The proposal is that performance registration and performer spectator entry are free.",
  performanceBody2: "The performance date, numbers, sound, chaperones, music rights, photography, and performance fees and travel costs are fixed after individual discussion. Applying alone does not confirm a performance.",
  goodsH: "Event commemorative T-shirt", goodsTitle: "RBA original commemorative T-shirt (in production planning)", goodsPriceLabel: "Indicative price / per shirt", goodsPrice: "¥3,500",
  goodsBody: "Purchases will be announced once the design, material, size chart, final tax-inclusive price, delivery date, collection method, shipping and cancellation terms are confirmed. Registering purchase interest is free and creates no purchase obligation, stock reservation or payment.",
  goodsCta: "Request priority notice for the commemorative T-shirt (free)",
  spectatorsH: "Spectating & visiting",
  spectatorsBody: "Spectator conditions, capacity, opening times and visitor guidance will be announced once the facility and safety structure are confirmed. Spectator tickets are not yet on sale.",
  lineCta: "Get the latest updates on the RBA official LINE",
  flowH: "The flow after applying",
  flowBody: "Domestic teams: official application → individual deposit notice with an application confirmation number → ¥33,000 deposit payment and reconciliation → provisional acceptance and review → formal approval and balance notice → participation confirmed once conditions and full payment are confirmed. Individuals: free expression of interest → eligibility, composition and terms check → conditions presented in writing and guardian consent → individual deposit notice → payment reconciliation and formal participation approval → balance notice. Overseas teams: individual notice after conditions are approved in writing. Sponsorship & vendors: free enquiry → written agreement → individual invoicing and payment. Performances & T-shirts: free interest registration → conditions fixed → individual notice.",
  flowSmall: "For participation and refund conditions, please check each form and the ", contactCta: "Enquire about applications & payments",
  conceptH: "Concept", conceptTitle: "The region and the world, on the same court.",
  conceptLead: "RIZEHOPE JAPAN 2027 is a U12 international exchange basketball tournament. Domestic U12 teams, individual entrants taking part while keeping their own team (RBA UNITED), and children welcomed from overseas stand on the same court at Shibata Town Gymnasium. What we aim for cannot be measured by wins and losses alone: playing with unfamiliar teammates, against unfamiliar opponents, in an unfamiliar place is what grows a child.",
  conceptPoints: [
    { title: "Development comes first", body: "RBA's programmes are a non-profit effort for youth development and international exchange, with participation fees kept at actual-cost level. RIZEHOPE runs on the same basis." },
    { title: "Teams and individuals, one court", body: "Domestic U12 teams (up to 10 team places) share the court with UNITED individual entries (12 places, centred on Tohoku sixth-graders). Children from overseas are welcomed into the same circle." },
    { title: "Not a one-off", body: "RIZEHOPE is being grown as an annual international development tournament in Tohoku. What the first edition in 2027 achieves will shape the editions that follow." },
  ],
  unitedH: "About RBA UNITED",
  unitedBody: "RBA UNITED is RBA's individual-entry programme: players take part without changing their school or club affiliation. There is no transfer and no selection. Players who wish to join apply individually and play — as a UNITED squad formed for that event only — in events from domestic tournaments to international competitions overseas. RIZEHOPE JAPAN 2027 is the “hosting side” of UNITED: the event where UNITED invites the world's teams to Japan.",
  unitedPointsLine: "No transfer / No selection / Open to everyone who wishes to play / Purpose: development",
  unitedWindow: "Enquiries and applications for UNITED are handled consistently by RBA representative Masato Nishio.",
  unitedLink: "See more about RBA UNITED",
  teamsH: "Participating teams",
  teamsLead: "Teams are confirmed through formal application and organiser approval. The current status, as of 30 December 2026, is below. The final field will be set at the application deadline, 12 January 2027.",
  teamsConfirmedH: "Confirmed teams", teamsAdjustingH: "Expected / in discussion",
  teamsConfirmed: [
    { name: "NU.mini basketball", note: "Domestic U12 team" },
    { name: "Namioka Minami Mini Basketball Club", note: "Domestic U12 team (Namioka, Aomori)" },
    { name: "RBA UNITED (individual entries)", note: "An individual-entry team of Tohoku fifth- and sixth-graders (12 places). Confirmed participants are already in place; remaining places are open until 12 January 2027" },
  ],
  teamsAdjusting: [
    { name: "Mongolia (INJ – Center for Nomadic Knowledge)", note: "Team participation in discussion" },
    { name: "Individual entry from Korea (RBA UNITED)", note: "Participation in discussion" },
    { name: "Passion Sports (Philippines)", note: "Team participation in discussion" },
    { name: "Tsuruoka Basket no Hiroba (Yamagata)", note: "Reconsidering participation" },
  ],
  teamsNote: "Teams listed as “in discussion” are not confirmed until formal application and approval are complete. Invitations are also being extended to overseas teams including Taiwan and Vietnam. The confirmed list will be updated after the application deadline.",
  metaTitle: "RIZEHOPE JAPAN 2027 | International Youth Basketball Festival · Enter | RBA",
  metaDescription: "27–28 February 2027, Shibata Town, Miyagi. Applications close 12 January 2027. Domestic U12 team entry and deposits, free individual expressions of interest, overseas team enquiries, and sponsorship, vendor, cheer/dance performance and commemorative T-shirt enquiries.",
};

const copies: Record<RizehopeLocale, Copy> = { "zh-tw": zhtw, ko, "zh-cn": zhcn, mn, en };
const policiesHref: Record<RizehopeLocale, string> = {
  "zh-tw": "/zh-tw/policies", ko: "/ko/policies", "zh-cn": "/policies", mn: "/policies", en: "/policies",
};
const hubHref: Record<RizehopeLocale, string> = {
  "zh-tw": "/zh-tw/international", ko: "/ko/international", "zh-cn": "/zh-cn/international", mn: "/mn/international", en: "/international",
};
const unitedHref: Record<RizehopeLocale, string> = {
  "zh-tw": "/zh-tw/united", ko: "/ko/united", "zh-cn": "/zh-cn/united", mn: "/united", en: "/united",
};

export function rizehopeMetadata(locale: RizehopeLocale): Metadata {
  const c = copies[locale];
  const path = `/${locale}/international/rizehope-japan-2027`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: `https://riotbasketballacademy.com${path}`,
      languages: {
        en: "https://riotbasketballacademy.com/international/rizehope-japan-2027",
        ja: "https://riotbasketballacademy.com/ja/international/rizehope-japan-2027",
        "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/international/rizehope-japan-2027",
        "zh-Hans": "https://riotbasketballacademy.com/zh-cn/international/rizehope-japan-2027",
        ko: "https://riotbasketballacademy.com/ko/international/rizehope-japan-2027",
        mn: "https://riotbasketballacademy.com/mn/international/rizehope-japan-2027",
        ms: "https://riotbasketballacademy.com/ms/international/rizehope-japan-2027",
      },
    },
    openGraph: {
      title: c.metaTitle, description: c.metaDescription,
      url: `https://riotbasketballacademy.com${path}`,
      siteName: "Riot Basketball Academy", type: "website",
      locale: locale === "zh-tw" ? "zh_TW" : locale === "zh-cn" ? "zh_CN" : locale === "ko" ? "ko_KR" : "mn_MN",
      images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
    },
  };
}

function registrationStatus(now = Date.now()) {
  return { open: now < Date.parse("2027-02-27T00:00:00+09:00") };
}

export function RizehopeJapan2027Localized({ locale }: { locale: RizehopeLocale }) {
  const c = copies[locale];
  const { open } = registrationStatus();
  const lang = rizehopeLang[locale];
  const navHrefs = ["#concept", "#choose", "#experience", "#teams", "#partners", "#performance", "#goods", "#spectators"];
  return (
    <div className={styles.event} lang={lang}>
      <p><a className={styles.secondary} href={hubHref[locale]}>← RBA International</a></p>
      <header className={styles.hero}>
        <p className={styles.kicker}>INTERNATIONAL YOUTH BASKETBALL FESTIVAL</p>
        <h1>RIZEHOPE JAPAN 2027</h1>
        <p className={styles.date}>{c.date}</p>
        <p className={styles.meta}>{c.venue}</p>
        <p className={styles.meta}>{c.deadline}</p>
        <p className={styles.meta}>{c.tagline1}</p>
        <p className={styles.meta}>{c.tagline2}</p>
        {open && <a className={styles.primary} href="#choose">{c.chooseCta}</a>}
      </header>
      <div className={styles.grid} style={{ marginTop: 18 }} aria-hidden={false}>
        {["/media/rizehope/team-lineup.jpg", "/media/rizehope/player-intro.jpg", "/media/rizehope/festival-dance.jpg"].map((src, i) => (
          <figure key={src} style={{ margin: 0 }}>
            <Image src={src} alt={c.photosAlt[i]} width={1206} height={i === 0 ? 908 : 904} style={{ width: "100%", maxWidth: 463, height: "auto", display: "block" }} />
          </figure>
        ))}
      </div>
      <nav className={styles.nav} aria-label={c.navLabel}>{c.nav.map((label, i) => <a key={label} href={navHrefs[i]}>{label}</a>)}</nav>
      {!open && <p className={styles.note}>{c.closedNote}</p>}
      <section id="concept" className={styles.section}>
        <h2>{c.conceptH}</h2>
        <div className={styles.panel}>
          <h3>{c.conceptTitle}</h3>
          <p>{c.conceptLead}</p>
          <ul>
            {c.conceptPoints.map(p => <li key={p.title}><strong>{p.title}</strong> — {p.body}</li>)}
          </ul>
        </div>
      </section>
      <section id="choose" className={styles.section}>
        <h2>{c.chooseH}</h2>
        {(locale === "zh-tw" || locale === "ko") && <><RegistrationJourney locale={locale} programme="rizehope" /><PaymentHelp locale={locale} programme="rizehope" /></>}
        {open && <p className={styles.note}><strong>{c.chooseNoteTitle}</strong><br />{c.chooseNote}</p>}
        <p className={styles.small}>{c.chooseSmall}</p>
        <nav className={styles.audience} aria-label={c.audienceLabel}>
          {c.audience.map(a => <a key={a.href} href={a.href}><div><strong>{a.title}</strong><span>{a.sub}</span></div><b>{a.action}</b></a>)}
        </nav>
      </section>
      <section id="domestic" className={styles.section}>
        <h2>{c.domesticH}</h2>
        <div className={styles.panel}>
          <h3>{c.domesticTitle}</h3>
          <div className={styles.total}><span>{c.totalLabel}</span><strong>{c.domesticTotal}</strong></div>
          <div className={styles.fees}><div><span>{c.depositLabel}</span><strong>{c.fee33}</strong></div><div><span>{c.balanceLabel}</span><strong>{c.fee33}</strong></div></div>
          <p>{c.maxTeams}</p>
          {open && <><span className={styles.step}>{c.stepLabel}</span><p>{c.domesticStep}</p><a className={styles.primary} href={domesticApplication} target="_blank" rel="noopener noreferrer">{c.domesticCta}</a><p className={styles.small}>{c.refUnknown}</p></>}
          <p>{c.domesticAfter}</p>
          <details><summary>{c.refundSummary}</summary><p>{c.domesticRefund}<a href={policiesHref[locale]}>{c.policies}</a></p></details>
          <h4>{c.bandH}</h4>
          <div className={styles.fees}>{c.bandRows.map(r => <div key={r.when}><span>{r.when}</span><strong>{r.rate}</strong></div>)}</div>
          <p className={styles.small}>{c.bandNote}</p>
        </div>
      </section>
      <section id="united" className={styles.section}>
        <h2>{c.unitedH}</h2>
        <div className={styles.panel}>
          <p>{c.unitedBody}</p>
          <p><strong>{c.unitedPointsLine}</strong></p>
          <p>{c.unitedWindow}</p>
          <a className={styles.secondary} href={unitedHref[locale]}>{c.unitedLink}</a>
        </div>
      </section>
      <section id="individual" className={styles.section}>
        <h2>{c.individualH}</h2>
        <div className={styles.panel}>
          <h3>{c.individualTitle}</h3><p>{c.individualIntro}</p>
          <div className={styles.total}><span>{c.individualTotalLabel}</span><strong>{c.individualTotal}</strong></div>
          <div className={styles.fees}><div><span>{c.indDepositLabel}</span><strong>{c.fee124}</strong></div><div><span>{c.indBalanceLabel}</span><strong>{c.fee124}</strong></div></div>
          <p className={styles.note}>{c.individualNote}</p>
          {open && <><span className={styles.step}>{c.indStepLabel}</span><p>{c.individualStep}</p><a className={styles.primary} href={unitedInterest} target="_blank" rel="noopener noreferrer">{c.individualCta}</a><p className={styles.small}>{c.individualSmall}<a href={contactMail}>{c.mailLabel}</a></p></>}
          <h4>{c.themesH}</h4><ul>{c.themes.map(t => <li key={t}>{t}</li>)}</ul>
          <h4>{c.campH}</h4><p>{c.campBody}</p>
          <p>{c.individualAfter}</p>
          <details><summary>{c.refund2Summary}</summary><p>{c.individualRefund}</p></details>
          <h4>{c.bandH}</h4>
          <div className={styles.fees}>{c.bandRows.map(r => <div key={r.when}><span>{r.when}</span><strong>{r.rate}</strong></div>)}</div>
          <p className={styles.small}>{c.bandNote}</p>
        </div>
      </section>
      <section id="international" className={styles.section}>
        <h2>{c.overseasH}</h2>
        <div className={styles.panel}>
          <p>{c.overseasBody}</p>
          <p>{c.overseasFree}</p>
          {open && <a className={styles.primary} href={overseasForm} target="_blank" rel="noopener noreferrer">{c.overseasCta}</a>}
          <a className={styles.secondary} href="/international/rizehope-japan-2027">{c.overseasAlt}</a>
          <p>{c.overseasNote}</p>
        </div>
      </section>
      <section id="teams" className={styles.section}>
        <h2>{c.teamsH}</h2>
        <p>{c.teamsLead}</p>
        <div className={styles.panel}>
          <h3>{c.teamsConfirmedH}</h3>
          <ul>
            {c.teamsConfirmed.map(t => <li key={t.name}><strong>{t.name}</strong> — {t.note}</li>)}
          </ul>
          <h3>{c.teamsAdjustingH}</h3>
          <ul>
            {c.teamsAdjusting.map(t => <li key={t.name}><strong>{t.name}</strong> — {t.note}</li>)}
          </ul>
          <p className={styles.small}>{c.teamsNote}</p>
        </div>
      </section>
      <section id="experience" className={styles.section}>
        <h2>{c.experienceH}</h2>
        <p>{c.experienceIntro}</p>
        <div className={styles.grid}>
          {c.expCards.map(card => <article key={card.kicker} className={styles.panel}><p className={styles.kicker}>{card.kicker}</p><h3>{card.title}</h3><p>{card.body}</p></article>)}
        </div>
        <p className={styles.small}>{c.experienceSmall}</p>
      </section>
      <section id="festival-experience" className={styles.section}>
        <p className={styles.kicker}>{c.festKicker}</p>
        <h2>{c.festH}</h2>
        <div className={styles.grid}>{c.festCards.map(card => <article key={card.tag} className={styles.panel}><p className={styles.kicker}>{card.tag}</p><h3>{card.title}</h3><p>{card.body}</p></article>)}</div>
        <div className={styles.panel}>
          <p className={styles.kicker}>{c.communityKicker}</p>
          <h3>{c.communityH}</h3>
          <p>{c.communityBody}</p>
          <div className={styles.grid}>{c.communityCards.map(card => <article key={card.title} className={styles.panel}><h4>{card.title}</h4><p>{card.body}</p></article>)}</div>
          <p className={styles.small}>{c.communitySmall}</p>
          {open && <div className={styles.grid}>
            <a className={styles.primary} href={vendorForm} target="_blank" rel="noopener noreferrer">{c.vendorCta}</a>
            <a className={styles.secondary} href={sponsorForm} target="_blank" rel="noopener noreferrer">{c.sponsorCta}</a>
            <a className={styles.secondary} href={danceForm} target="_blank" rel="noopener noreferrer">{c.danceCta}</a>
          </div>}
          <p className={styles.small}>{c.enquiryNote}</p>
        </div>
        <div className={styles.panel}>
          <p className={styles.kicker}>TEAM PLANNING / RBA SPORTS SUPPORT</p>
          <h3>{c.teamPlanH}</h3>
          <p>{c.teamPlanBody1}</p>
          <p>{c.teamPlanBody2}</p>
          <p className={styles.small}>{c.teamPlanSmall}</p>
          {open && <a className={styles.primary} href={teamPlanningForm} target="_blank" rel="noopener noreferrer">{c.teamPlanCta}</a>}
        </div>
        <div className={styles.panel}>
          <p className={styles.kicker}>PARTNERSHIPS / FESTIVAL COMMUNITY</p>
          <h3>{c.businessH}</h3>
          <p>{c.businessSponsor}</p>
          <p>{c.businessVendor}</p>
          <p>{c.businessNote}</p>
          {open && <div className={styles.grid}>
            <a className={styles.primary} href={sponsorForm} target="_blank" rel="noopener noreferrer">{c.sponsorCta}</a>
            <a className={styles.secondary} href={vendorForm} target="_blank" rel="noopener noreferrer">{c.vendorCta}</a>
            <a className={styles.secondary} href={danceForm} target="_blank" rel="noopener noreferrer">{c.danceCta}</a>
          </div>}
          <p><a className={styles.secondary} href={`${locale === "en" ? "" : `/${locale}`}/international/rizehope-japan-2027/sponsors`}>{sponsorPageLabel[locale]}</a></p>
        </div>
        <div className={styles.panel}>
          <h3>{c.rosterH}</h3>
          <p>{c.rosterBody1}</p>
          <p>{c.rosterBody2}</p>
          <a className={styles.secondary} href="/ja/my-homecourt/participants">{c.rosterLink}</a>
          {open && <p><a href={overseasForm} target="_blank" rel="noopener noreferrer">{c.rosterForm}</a></p>}
        </div>
        <div className={styles.panel}>
          <p className={styles.kicker}>{c.storeKicker}</p>
          <h3>{c.storeH}</h3>
          <p>{c.storeBody}</p>
          {open && <a className={styles.primary} href={shirtForm} target="_blank" rel="noopener noreferrer">{c.storeCta}</a>}
          <p className={styles.small}>{c.storeSmall}</p>
          <a className={styles.secondary} href="/ja/store">{c.storeLink}</a>
        </div>
        <p className={styles.small}>{c.festFinalSmall}</p>
        <p><a href="/ja/international/rizehope-japan-2027">{c.jaPageLink}</a></p>
      </section>
      <section id="partners" className={styles.section}>
        <h2>{c.partnersH}</h2>
        <div className={styles.panel}>
          <h3>{c.sponsorH}</h3><p>{c.sponsorBody}</p>
          <div className={styles.group}>
            {c.plans.map(plan => <div key={plan.name} className={styles.plan}><div><strong>{plan.name}</strong><span className={styles.time}>{plan.desc}</span></div><div className={styles.price}><strong>{plan.price}</strong></div><span className={styles.small}>{c.proposal}</span></div>)}
          </div>
          <p>{c.sponsorNote}</p>
          {open && <a className={styles.primary} href={sponsorForm} target="_blank" rel="noopener noreferrer">{c.sponsorCta}</a>}
        </div>
        <div className={styles.panel} id="vendors">
          <h3>{c.vendorsH}</h3><p>{c.vendorsBody}</p>
          <div className={styles.fees}><div><span>{c.vendorFixed}</span><strong>5,000</strong><p>{c.vendorFixedNote}</p></div><div><span>{c.vendorShare}</span><strong>10%</strong><p>{c.vendorShareNote}</p></div></div>
          <p>{c.vendorsNote}</p>
          {open && <a className={styles.primary} href={vendorForm} target="_blank" rel="noopener noreferrer">{c.vendorCta}</a>}
        </div>
      </section>
      <section id="performance" className={styles.section}>
        <h2>{c.performanceH}</h2>
        <div className={styles.panel}><h3>{c.performanceTitle}</h3><p>{c.performanceBody}</p><p>{c.performanceBody2}</p>{open && <a className={styles.primary} href={danceForm} target="_blank" rel="noopener noreferrer">{c.danceCta}</a>}</div>
      </section>
      <section id="goods" className={styles.section}>
        <h2>{c.goodsH}</h2>
        <div className={styles.panel}><h3>{c.goodsTitle}</h3><div className={styles.total}><span>{c.goodsPriceLabel}</span><strong>{c.goodsPrice}</strong></div><p>{c.goodsBody}</p>{open && <a className={styles.primary} href={shirtForm} target="_blank" rel="noopener noreferrer">{c.goodsCta}</a>}</div>
      </section>
      <section id="spectators" className={styles.section}>
        <h2>{c.spectatorsH}</h2>
        <div className={styles.panel}><p>{c.spectatorsBody}</p><a className={styles.secondary} href={lineLink} target="_blank" rel="noopener noreferrer">{c.lineCta}</a></div>
      </section>
      <section className={styles.section}>
        <h2>{c.flowH}</h2>
        <p>{c.flowBody}</p>
        <p className={styles.small}>{c.flowSmall}<a href={policiesHref[locale]}>{c.policies}</a></p>
        <a className={styles.secondary} href={contactMail}>{c.contactCta}</a>
      </section>
    </div>
  );
}
