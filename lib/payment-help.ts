export const paymentDesk = "riot.training.base@gmail.com";

// Only static, public labels go into the mail client. No reference, name or session URL.
const programmes = {
  saga: "佐賀 WINTER CLINIC 2026",
  backbone: "BACKBONE CHIBA 2027 ROUND 1",
  aichi: "愛知・豊田 2027",
  rizehope: "RIZEHOPE JAPAN 2027",
} as const;
export type HelpProgramme = keyof typeof programmes;

export const paymentHelpCopy = {
  ja: {
    title: "決済案内が届かない・お支払いの確認",
    prompt: "状況を選ぶと、公式窓口宛てのメールが開きます。申込時のアドレスから、企画名と申込確認番号（お持ちの場合）をお知らせください。",
    issues: [
      ["案内メールが届かない", "迷惑メールも確認し、見当たらなければ再申込をせずにご連絡ください。"],
      ["リンクが開かない・金額が違う", "決済を進めず、希望のプランと画面に表示された内容をお知らせください。"],
      ["支払済み・支払状況が分からない", "ご家族が支払った可能性も含め、再決済は不要です。分かる範囲で決済日時と金額をお知らせください。"],
    ],
    email: "メールで問い合わせる",
    note: "カード情報・認証コード・決済URLは送らないでください。",
  },
  en: {
    title: "Missing instructions or a payment issue?",
    prompt: "Choose an issue to open an email to RBA. Write from your registration address and include the programme and reference, if available.",
    issues: [
      ["Instructions not received", "Check your spam folder. Contact us without registering again."],
      ["Link unavailable or amount incorrect", "Stop before paying. Tell us your plan and what appeared on screen."],
      ["Paid or unsure", "Do not pay again, even if a family member may have paid. Include the payment time and amount if known."],
    ],
    email: "Email RBA",
    note: "Never send card details, verification codes or checkout links.",
  },
  "zh-tw": {
    title: "未收到付款通知或需要確認付款？",
    prompt: "選擇問題即可開啟郵件。請使用報名時的信箱，註明活動名稱及報名編號（如有）。",
    issues: [
      ["未收到付款通知", "請先查看垃圾郵件匣，無須重複報名。"],
      ["連結無法開啟或金額有誤", "請暫停付款，告知所選方案及畫面顯示的內容。"],
      ["已付款或不確定是否付款", "如家人可能已代付，請勿再次付款。如知道付款時間和金額，請一併告知。"],
    ],
    email: "寄信給 RBA",
    note: "請勿傳送信用卡資料、驗證碼或付款連結。",
  },
  "zh-cn": {
    title: "未收到付款通知或需要确认付款？",
    prompt: "选择问题即可打开邮件。请使用报名时的信箱，注明活动名称及报名编号（如有）。",
    issues: [
      ["未收到付款通知", "请先查看垃圾邮件文件夹，无须重复报名。"],
      ["链接无法打开或金额有误", "请暂停付款，告知所选方案及画面显示的内容。"],
      ["已付款或不确定是否付款", "如家人可能已代付，请勿再次付款。如知道付款时间和金额，请一并告知。"],
    ],
    email: "给RBA发邮件",
    note: "请勿发送信用卡数据、验证码或付款链接。",
  },
  ko: {
    title: "결제 안내를 받지 못하셨거나 결제 확인이 필요하신가요?",
    prompt: "항목을 선택하면 RBA로 보낼 메일이 열립니다. 신청하신 이메일 주소로 행사명과 신청 번호(있는 경우)를 알려 주세요.",
    issues: [
      ["결제 안내 미수신", "스팸함을 확인한 뒤 다시 신청하지 말고 문의해 주세요."],
      ["링크 오류 또는 금액 불일치", "결제를 중단하고 선택한 프로그램과 화면에 표시된 내용을 알려 주세요."],
      ["결제 완료 또는 결제 여부 불명", "가족이 결제했을 수도 있으니 다시 결제하지 마세요. 결제 일시와 금액을 아시면 알려 주세요."],
    ],
    email: "이메일로 문의하기",
    note: "카드 정보, 인증번호, 결제 링크는 보내지 마세요.",
  },
  ms: {
    title: "Arahan belum diterima atau perlu semak bayaran?",
    prompt: "Pilih isu untuk membuka e-mel kepada RBA. Gunakan alamat e-mel pendaftaran dan sertakan nama program serta nombor rujukan jika ada.",
    issues: [
      ["Arahan belum diterima", "Semak folder spam. Hubungi kami tanpa mendaftar semula."],
      ["Pautan tidak berfungsi atau jumlah salah", "Jangan teruskan bayaran. Beritahu kami pelan pilihan dan mesej pada skrin."],
      ["Sudah bayar atau tidak pasti", "Jangan bayar lagi jika ahli keluarga mungkin sudah membayar. Sertakan waktu dan jumlah bayaran jika diketahui."],
    ],
    email: "E-mel RBA",
    note: "Jangan hantar butiran kad, kod pengesahan atau pautan pembayaran.",
  },
} as const;

export type HelpLocale = keyof typeof paymentHelpCopy;
export function paymentHelpHref(locale: HelpLocale, issue: number, programme?: HelpProgramme) {
  const label = paymentHelpCopy[locale].issues[issue][0];
  const subject = [programme ? programmes[programme] : "RBA", label].join(" / ");
  return "mailto:" + paymentDesk + "?subject=" + encodeURIComponent(subject);
}

// A single public registration journey; financial and eligibility gates stay in each event's existing server route.
export const paymentJourney = {
  saga: "individual",
  rizehope: "review",
  backbone: "individual",
  aichi: "official",
} as const satisfies Record<HelpProgramme, "individual" | "review" | "official">;
export const journeyCopy = {
  ja: {
    title: "申込から参加確定まで",
    steps: ["選手・プラン・規約を確認", "指定の方法でStripe決済", "入金・参加条件を照合後、正式案内"],
    individual: "個別案内方式の場合は、正式申込後に空き枠と既払いを確認し、選手別の決済案内をお送りします。",
    review: "参加資格・編成・枠・規約を審査します。国内チームは承認対象の前金、個人・海外は条件確認後の案内のみ。前金だけで参加は確約されません。",
    official: "この公式ページで受付中のプランと金額を確認し、表示された申込・決済手順に従ってください。",
    restricted: "新庄はNEW DIRECTIONS所属選手限定。一般受付はありません。登録済みの方は所属先の案内、または公式窓口をご利用ください。",
  },
  en: {
    title: "Registration to confirmed participation",
    steps: ["Check player, plan and terms", "Pay via the designated Stripe route", "Receive confirmation after payment and eligibility checks"],
    individual: "When individual payment instructions are used, RBA checks the application, availability and prior payments before sending a player-specific link.",
    review: "Eligibility, roster, capacity and terms are reviewed first. Domestic team deposits do not guarantee entry; individual and overseas payments require separate confirmation.",
    official: "Check available plans and prices on the official event page and follow its current application and payment instructions.",
    restricted: "Shinjo is restricted to NEW DIRECTIONS players. No public registration. Registered families can use their team instructions or contact RBA.",
  },
  "zh-tw": {
    title: "從報名到正式確認參加",
    steps: ["確認球員、方案及規定", "透過指定 Stripe 方式付款", "核對款項與參加條件後正式通知"],
    individual: "採個別付款通知時，RBA 會先確認正式報名、名額及既有付款，再寄送球員專屬付款通知。",
    review: "先審核資格、名單、名額及規定。國內隊伍訂金不保證參加；個人及海外隊伍需另行確認條件。",
    official: "請在活動官方頁面確認開放方案與價格，依目前公布的報名及付款流程辦理。",
    restricted: "新庄僅限 NEW DIRECTIONS 所屬球員，不對外招募。已報名家庭請依所屬隊伍通知或聯絡 RBA。",
  },
  "zh-cn": {
    title: "从报名到正式确认参加",
    steps: ["确认球员、方案及规定", "通过指定 Stripe 方式付款", "核对款项与参加条件后正式通知"],
    individual: "采个别付款通知时，RBA 会先确认正式报名、名额及既有付款，再寄送球员专属付款通知。",
    review: "先审核资格、名单、名额及规定。国内队伍订金不保证参加；个人及海外队伍需另行确认条件。",
    official: "请在活动官方页面确认开放方案与价格，依目前公布的报名及付款流程办理。",
    restricted: "新庄仅限 NEW DIRECTIONS 所属球员，不对外招募。已报名家庭请依所属队伍通知或联系 RBA。",
  },
  ko: {
    title: "신청부터 참가 확정까지",
    steps: ["선수·옵션·규정 확인", "지정된 Stripe 결제 진행", "입금 및 참가 조건 확인 후 공식 안내"],
    individual: "개별 결제 안내 방식인 경우 정식 신청 후 정원과 기존 결제를 확인하고 선수별 전용 링크를 보내 드립니다.",
    review: "자격·선수단·정원·규정 심사가 먼저입니다. 국내 팀의 계약금은 참가를 보장하지 않으며 개인과 해외 팀은 별도 확인이 필요합니다.",
    official: "공식 행사 페이지에서 접수 중인 옵션과 금액을 확인하고 안내된 절차를 따라 주세요.",
    restricted: "신조는 NEW DIRECTIONS 소속 선수만 참가할 수 있으며 일반 모집은 없습니다. 등록한 가족은 소속 팀 안내 또는 RBA 공식 창구를 이용해 주세요.",
  },
  ms: {
    title: "Daripada pendaftaran hingga pengesahan penyertaan",
    steps: ["Semak pemain, pelan dan terma", "Bayar melalui laluan Stripe yang ditetapkan", "Terima pengesahan selepas semakan bayaran dan kelayakan"],
    individual: "Jika arahan bayaran individu digunakan, RBA menyemak permohonan, kekosongan dan bayaran terdahulu sebelum menghantar pautan khusus pemain.",
    review: "Kelayakan, senarai pemain, kapasiti dan terma mesti disemak dahulu. Deposit pasukan tempatan tidak menjamin penyertaan; individu dan pasukan luar negara memerlukan pengesahan berasingan.",
    official: "Semak pelan yang dibuka dan harga pada halaman acara rasmi, kemudian ikuti arahan pendaftaran dan bayaran semasa.",
    restricted: "Shinjo hanya untuk pemain NEW DIRECTIONS; tiada pendaftaran umum. Keluarga berdaftar boleh mengikuti arahan pasukan atau menghubungi RBA.",
  },
} as const satisfies Record<HelpLocale, {title:string;steps:readonly string[];individual:string;review:string;official:string;restricted:string}>;
export function getPaymentJourney(programme: string, locale: HelpLocale) {
  if (!Object.hasOwn(paymentJourney, programme)) return null;
  return journeyCopy[locale][paymentJourney[programme as HelpProgramme]];
}
