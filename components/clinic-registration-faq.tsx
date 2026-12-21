/**
 * Keep the event overview and application instructions aligned.
 * Guardian consent and player information are distinct from the actual payer.
 */
const questions = [
  {
    question: "チームの指導者や代表者が代理で支払うことはできますか？",
    answer: "はい。保護者の参加同意を得たうえで、指導者・チーム代表者などが参加費を立て替えることは可能です。保護者欄には実際の保護者の情報を入力し、決済時に支払者情報を求められた場合は実際に支払う方の情報を入力してください。",
  },
  {
    question: "申込フォームの保護者氏名・電話番号は誰の情報を入力しますか？",
    answer: "参加同意や緊急時の連絡のため、選手本人の実際の保護者（または法定代理人）の氏名・連絡先を入力してください。指導者が立て替える場合でも、保護者欄を指導者の情報に置き換える必要はありません。参加規約への同意は保護者本人にお願いします。",
  },
  {
    question: "兄弟・チームの複数選手が参加する場合はどう申し込みますか？",
    answer: "選手1名ごとに、希望する参加区分を選び、お申し込みと事前決済をお願いします。保護者が同じ兄弟の場合も、選手氏名と学年はそれぞれ入力してください。異なる年代でも対象学年内であれば参加できます。複数名の支払いを一括にしたい場合は、決済前にRBAへご相談ください。",
  },
  {
    question: "申込者と支払者の名前が違う場合や、支払済みか分からない場合は？",
    answer: "お支払い後、申込確認番号（お持ちの場合）、選手氏名、実際の支払者氏名、参加区分、決済日時と金額をRBA公式窓口へお知らせください。入金と参加条件を照合後、正式な参加案内をお送りします。すでにお支払い済みの場合は、再申込・再決済は不要です。カード番号・認証コード・決済URLは送らないでください。",
  },
] as const;

export function ClinicRegistrationFaq() {
  return <>
    {questions.map(({ question, answer }) => (
      <details key={question} className="border border-neutral-300 bg-white p-4">
        <summary className="cursor-pointer font-bold">{question}</summary>
        <p className="mt-3 leading-7">{answer}</p>
      </details>
    ))}
    <p className="text-sm leading-6">
      ご不明点は<a className="font-bold underline" href="/ja/contact">RBA公式お問い合わせ窓口</a>へご相談ください。
    </p>
  </>;
}
