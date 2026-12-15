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
