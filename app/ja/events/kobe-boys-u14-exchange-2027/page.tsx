import type { Metadata } from "next";
import Image from "next/image";

const domestic = "https://form.jotform.com/263188088558069?utm_source=rba_site&utm_medium=event_page&utm_campaign=kobe_boys_u14_2027";
const checkout = "/ja/events/kobe-boys-u14-exchange-2027/checkout";
const united = "/ja/events/kobe-boys-u14-exchange-2027/united";
const overseas = "https://form.jotform.com/263187713938065?utm_source=rba_site&utm_medium=event_page&utm_campaign=kobe_boys_u14_2027";

export const metadata: Metadata = {
  title: "神戸国際男子U14交流 2027｜スケジュール公開・1/5クリニック申込受付中｜RBA",
  description: "2027年1月5日（火）神戸市内の会場で新春クリニック（14:30〜17:00、U12・U15、一般参加費3,850円・申込受付中）。1月6日（水）〜8日（金）はRBA UNITEDが報徳学園を中心に、オーストラリア・フィリピン・グアムの育成チームと交流します。日程の詳細を公開しました。",
  alternates: { canonical: "/ja/events/kobe-boys-u14-exchange-2027", languages: { "ja-JP": "/ja/events/kobe-boys-u14-exchange-2027", "en": "/events/kobe-boys-u14-exchange-2027" } },
  openGraph: { title: "神戸で、世界と同じコートへ。男子U14 国際交流 2027｜RBA", description: "1/5 神戸新春クリニック（神戸市内の会場）｜1/6〜8 RBA UNITED国際交流（報徳学園ほか）。スケジュール公開中。", url: "/ja/events/kobe-boys-u14-exchange-2027", images: ["/rba-logo-original.jpg"] },
};

const clinicHref = "https://buy.stripe.com/14A6oJ1TVh242QtdwH7ER0Z";

const schedule = [
  ["JAN 05 / TUE", "神戸新春クリニック／海外チーム来日", "14:30〜17:00、神戸市内の会場で育成クリニックを開催します（U12・U15、一般参加費3,850円・申込受付中）。会場は申込完了後にご案内します。テーマは「技術を、試合につなげる」。海外チームは関西空港に到着し、移動・休息を優先します。同日の交流試合は実施しません。"],
  ["JAN 06 / WED", "合同練習・交流／夜は報徳学園で交流試合", "午後は神戸市内の会場で合同練習と交流を行います。夜は報徳学園で交流試合（19:15開始）を実施します。"],
  ["JAN 07 / THU", "交流試合（午後）／夜は報徳学園で交流試合を予定", "午後は神戸市内の会場で交流試合を実施します。夜は報徳学園で交流試合を予定しています（詳細は調整中です）。"],
  ["JAN 08 / FRI", "報徳学園で交流試合を予定", "日中は休息をはさみ、夜は報徳学園で交流試合を予定しています（詳細は調整中です）。"],
  ["JAN 09 / SAT", "フリー日", "試合は行いません。海外チームは神戸で自由に過ごします。"],
  ["JAN 10 / SUN", "海外チーム帰国日", "海外チームは関西空港から出発します。"],
];

const faqs = [
  ["会場は決まっていますか？", "1月5日のクリニックの会場は、申込完了後にご案内します。1月6日〜8日の交流試合は報徳学園を中心に実施します。一部の交流試合の詳細は調整中で、決まり次第このページでお知らせします。"],
  ["グアムチームの来日は確定していますか？", "確定しています。グアムの育成チームは1月5日に関西国際空港へ到着し、1月10日に出発します。競技日は1月6日〜8日です。"],
  ["対象は男子だけですか？", "今回の募集対象は男子U14チーム・男子U14の個人選手のみです。正確な生年月日による年齢基準は各国関係者との合意後に最終募集要項で明示します。"],
  ["RBA UNITED JAPANのヘッドコーチと1月5日の予定は？", "RBA代表・西尾優人が男子U14チームのヘッドコーチを務めます。1月5日は事前練習ではなく、神戸市内の会場でU12・U15対象の神戸新春クリニック（14:30〜17:00）を開催します。一般参加費3,850円（税込）で申込受付中です。"],
  ["1月7日は学校が始まりますが？", "神戸市立小中学校の3学期始業日に当たるため、学校に支障のない参加時間を優先して調整します。1月6日の単日参加希望も受け付けます。"],
  ["先行受付で支払いは発生しますか？", "発生しません。これは参加意向を確認する無料フォームです。場所・日程・最終参加費・中止返金条件を確定し、改めて参加意思を確認するまで請求しません。"],
  ["国内チームと個人を両方申し込む必要は？", "ありません。チーム単位の申込には選手10〜15名を含みます。選手個人へ同じ参加日分の料金を重複請求しない設計です。"],
  ["海外チームには宿泊・送迎が付きますか？", "航空券、宿泊、食事、送迎は参加条件の確認後に各団体と別途調整します。無償提供や日本側の全額負担を約束するものではありません。"],
];

export default function KobeBoysU14InterestPage() {
  return <main className="min-h-screen bg-[#f6f2e9] text-[#111]">
    <div className="border-b border-black/20 bg-[#fff9f0]"><div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-5 py-4 sm:px-8">
      <a href="/ja" className="flex items-center gap-3" aria-label="RBA日本語トップ"><Image src="/rba-logo-original.jpg" alt="RBA公式ロゴ" width={47} height={59} className="h-14 w-12 object-contain"/><span className="text-xs font-black leading-5">RIOT BASKETBALL<br/>ACADEMY</span></a>
      <nav className="flex gap-4 text-xs font-bold sm:text-sm"><a href="/ja/schedule" className="underline underline-offset-4">活動予定</a><a href="/events/kobe-boys-u14-exchange-2027" className="underline underline-offset-4" lang="en">ENGLISH</a></nav>
    </div></div>
    <header className="bg-[#ff6709] px-5 py-14 sm:px-8 sm:py-20"><div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center gap-3"><span className="border-2 border-black px-3 py-1 text-xs font-black tracking-wider">BOYS U14 ONLY</span><span className="border-2 border-black px-3 py-1 text-xs font-black tracking-wider">スケジュール公開／1.5クリニック申込受付中</span></div>
      <h1 className="mt-6 text-4xl font-black sm:text-6xl">神戸・男子U14国際交流</h1>
      <p className="mt-4 text-xl font-bold">1月5日（火）は神戸新春クリニック、1月6日（水）〜8日（金）はRBA UNITEDが報徳学園を中心に、オーストラリア・フィリピン・グアムの育成チームと交流します。</p>
      <dl className="mt-5 space-y-3 border-l-4 border-black bg-white p-5">
        <div><dt className="font-bold">1月5日（火）神戸新春クリニック</dt><dd>14:30〜17:00、神戸市内の会場で開催します（会場は申込完了後にご案内）。U12・U15対象、一般参加費3,850円（税込）で申込受付中です。RBA UNITED神戸参加者は追加料金なしで参加できます。</dd></div>
        <div><dt className="font-bold">1月6日（水）〜8日（金）RBA UNITED国際交流</dt><dd>報徳学園を中心に交流試合・合同練習を実施します。日ごとの予定は下のスケジュールをご覧ください。</dd></div>
        <div><dt className="font-bold">一般交流の個人参加費（税込・予定）</dt><dd>1日8,800円、6・7日の両日15,400円。交通・宿泊・食事は含みません。</dd></div>
      </dl>
      <p className="mt-5">一般交流・選抜育成への参加希望は無料で受け付けています。1月5日のクリニックは下のボタンから直接お申し込みいただけます。</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="border-2 border-black bg-white p-5"><h2 className="font-black">決まっていること</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7"><li>海外チームは1月5日に関西空港へ到着し、1月10日に出発します。競技日は1月6日〜8日です。</li><li>1月5日のクリニックは神戸市内の会場（14:30〜17:00）で開催が決まっています。会場は申込完了後にご案内します。</li><li>1月6日夜の交流試合は報徳学園で実施します（19:15開始）。</li><li>RBA UNITED JAPAN男子U14のヘッドコーチは、RBA代表・西尾優人が務めます。</li></ul></div>
        <div className="border-2 border-black bg-white p-5"><h2 className="font-black">これから決まること</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7"><li>1月7日夜・1月8日の交流試合の詳細（対戦相手・最終時刻）</li><li>1月6日午後の合同練習の集合・解散の案内</li><li>一般交流の最終参加費と年齢基準</li></ul><p className="mt-3 text-sm leading-7">決まり次第、このページでお知らせします。</p></div>
      </div>
      <a className="mt-4 inline-flex min-h-14 items-center bg-black px-6 py-4 font-bold text-white" href={domestic}>一般交流の参加希望を登録する（無料） ↗</a>
      <p className="mt-4"><a className="font-bold underline" href="/ja/my-homecourt">無料のRBA IDを作る・ログインする →</a><br/>IDは活動や成長の記録に使う会員アカウントです。神戸への参加希望は上のフォームで受け付けます。</p>
      <nav aria-label="その他の参加方法" className="mt-5 flex flex-wrap gap-5 text-sm underline"><a href={checkout}>一般交流の料金・決済手順</a><a href={united}>選抜育成の詳細</a><a href={overseas} lang="en">Overseas team enquiries</a></nav>
    </div></header>
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8"><h2 className="text-3xl font-black">一般交流と選抜育成の違い</h2><p className="mt-3 leading-7">国際交流を経験したい方は一般交流へ。個人の課題設定から振り返りまで継続指導を希望する方は選抜育成をご検討ください。</p><div className="mt-6 grid gap-4 md:grid-cols-2"><article className="border-2 border-black bg-white p-6"><h3 className="text-xl font-black">一般交流｜優先案内</h3><p className="mt-3 text-3xl font-black">8,800円〜</p><p className="mt-1 text-sm">税込予定・個人1日。6日＋7日15,400円</p><ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7"><li>選抜審査を必要としない交流参加</li><li>国際交流試合・合同練習を中心に実施予定</li><li>希望日に合わせた参加・保護者同意後に正式申込</li><li>お支払いは正式申込時に一括でご案内します</li></ul><a href={domestic} className="mt-6 inline-flex min-h-14 items-center bg-[#ff6709] px-5 py-3 font-black">一般交流の参加希望を登録 ↗</a></article><article className="border border-black/30 bg-[#fff4e3] p-6"><h3 className="text-xl font-black">選抜育成｜希望者のみ</h3><p className="mt-3 text-3xl font-black">書面で個別にご案内</p><p className="mt-1 text-sm">参加費は提供内容とあわせて正式案内で提示・選手1名</p><ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7"><li>選考と個人評価を経た育成プログラム</li><li>事前の課題設定・戦術準備、現地実践、事後フィードバックを計画</li><li>指導・評価の内容で差別化。出場時間の優遇はなし</li><li>お支払いは正式条件への同意後、書面のご案内どおりに進めます</li></ul><a href={united} className="mt-6 inline-flex min-h-14 items-center border border-black bg-white px-5 py-3 font-black">育成内容・選考の詳細 →</a></article></div><p className="mt-4 text-sm leading-7">いずれも会場・対象年齢・安全体制・取消返金条件・最終料金の確定前は無料の参加意向登録です。一般交流と選抜育成の同一活動を二重に請求しません。</p></section>
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8"><p className="text-xs font-black tracking-[.25em] text-[#9b3907]">WHY WE MEET</p><h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">勝つためだけに、<br/>集まるわけじゃない。</h2><p className="mt-5 max-w-4xl text-base leading-9">普段と異なる守り方。初めて会う仲間。言葉が通じなくても伝わる判断。1対1、スペーシング、相手を見て選ぶプレーを、試合と合同練習で試します。勝敗だけでなく、交流と学びを中心に設計します。</p>
    <div className="mt-9 grid gap-4 md:grid-cols-3">{[["01","国際交流試合","海外・国内男子U14チームが試合の中で互いを知る。"],["02","合同練習","単なる試合消化にせず、違う考え方や技術を持ち寄る。"],["03","文化と指導者交流","選手・指導者がバスケットボールを越えてつながる。"]].map(([n,title,body])=><article key={n} className="border border-black/20 bg-white p-6"><p className="text-2xl font-black text-[#9b3907]">{n}</p><h3 className="mt-4 text-xl font-black">{title}</h3><p className="mt-3 text-sm leading-7">{body}</p></article>)}</div></section>
    <section className="bg-black px-5 py-14 text-white sm:px-8"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold tracking-[.24em] text-[#ff9a59]">PROGRAMME / SCHEDULE</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">1月5日〜10日、<br/>神戸の6日間。</h2><div className="mt-8 grid gap-3 md:grid-cols-2">{schedule.map(([day,title,note])=><article key={day} className="border border-white/30 p-6"><p className="text-sm font-black text-[#ff9a59]">{day}</p><h3 className="mt-3 text-xl font-black">{title}</h3><p className="mt-4 text-sm leading-7 text-[#e6e6e6]">{note}</p></article>)}</div><p className="mt-6 text-xs leading-7 text-neutral-300">到着日（1月5日）の午前に試合は設定しません。1月7日夜・1月8日の交流試合は詳細を調整中で、決まり次第このページでお知らせします。</p></div></section>
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8"><p className="text-xs font-black tracking-[.25em] text-[#9b3907]">JAN 05 CLINIC / NOW OPEN</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">神戸新春クリニック、<br/>申込受付中。</h2><p className="mt-5 max-w-4xl leading-8">1月5日（火）14:30〜17:00、神戸市内の会場で開催します。テーマは「技術を、試合につなげる」。基礎技術、認知と判断、少人数ゲームを通じて、状況を読む力を実戦につなげます。指導はRBA代表・西尾優人が担当します。</p><div className="mt-8 grid gap-4 md:grid-cols-2">
      <article className="border-2 border-black bg-white p-6"><h3 className="text-2xl font-black">一般参加 / U12・U15</h3><p className="mt-4 text-3xl font-black">¥3,850 <span className="text-sm font-medium">税込・1名</span></p><p className="mt-5 text-sm leading-7">年齢・経験に応じた練習を行います。お申し込みとお支払いはStripeの決済ページで完了します。RBA UNITED神戸参加者は追加料金なしで参加できます。</p><a href={clinicHref} className="mt-6 inline-flex min-h-14 items-center bg-[#ff6709] px-5 py-3 font-black text-black">クリニックに申し込む（Stripe） →</a></article>
      <article className="border border-black/30 bg-white p-6"><h3 className="text-2xl font-black">当日の案内</h3><ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-7"><li>会場：申込完了後にご案内します</li><li>室内シューズ、飲み物、着替えをお持ちください</li><li>キャンセル・返金条件は決済ページとRBAの取消返金方針をご確認ください</li></ul></article>
    </div></section>
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8"><p className="text-xs font-black tracking-[.25em] text-[#9b3907]">DOMESTIC / FEES UNDER REVIEW</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">一般交流を、まずご案内。</h2><p className="mt-4 max-w-4xl leading-8">以下は現在の予算上の予定価格です（税込）。正式参加が可能となった場合、参加費は正式申込時に一括でお支払いいただく形でご案内します。競技の実施日・時間、使用会場、最低開催条件が確定した後に最終案内します。</p><div className="mt-8 grid gap-4 md:grid-cols-2">
      <article className="border-2 border-black bg-white p-6"><h3 className="text-2xl font-black">個人参加 / BOYS U14</h3><p className="mt-4 text-3xl font-black">¥8,800 <span className="text-sm font-medium">1日・予定</span></p><p className="mt-2 text-3xl font-black">¥15,400 <span className="text-sm font-medium">1/6＋1/7・予定</span></p><p className="mt-5 text-sm leading-7">選抜への応募・合格は不要です。一般交流として人数・年齢資格・希望日を確認して編成します。通常の試合・合同練習が中心です。高額な育成コースへの加入は不要で、出場時間や参加枠は確約しません。</p></article>
      <article className="border-2 border-black bg-white p-6"><h3 className="text-2xl font-black">チーム参加 / BOYS U14</h3><p className="mt-4 text-3xl font-black">¥77,000 <span className="text-sm font-medium">1日・予定</span></p><p className="mt-2 text-3xl font-black">¥143,000 <span className="text-sm font-medium">1/6＋1/7・予定</span></p><p className="mt-5 text-sm leading-7">男子U14選手10〜15名のチーム単位で参加意向を受付。料金は1チームあたり。チーム枠の選手に個人参加費を重複して請求しません。</p></article>
    </div><p className="mt-5 text-sm font-bold leading-7">※RBAのキャンセル・返金方針は /ja/cancellation をご確認ください。主催者都合で開催前に中止する場合は、受領済み参加費を全額返金します。宿泊・交通・食事等は含みません。1/5のクリニックは別料金です（一般参加3,850円）。1/8は追加交流の調整段階であり、現在の料金には含まれません。</p><div className="mt-7 flex flex-wrap gap-3"><a href={domestic} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center bg-[#ff6709] px-7 py-4 font-black text-black">一般交流の参加希望を無料登録する ↗</a><a href={checkout} className="inline-flex min-h-14 items-center justify-center border-2 border-black bg-white px-7 py-4 font-black text-black">一般交流の料金・決済手順を確認 →</a></div></section>
    <section className="border-y-2 border-black bg-[#fff4e3] px-5 py-12 sm:px-8"><div className="mx-auto max-w-6xl"><p className="text-xs font-black tracking-[.24em] text-[#9b3907]">RBA UNITED JAPAN / SELECTED BOYS U14</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">選抜チームとして、世界と同じコートへ。</h2><p className="mt-5 max-w-4xl leading-8">国内一般交流参加とは別に、RBA代表・西尾優人が率いる男子U14選抜プログラムを企画しています。選抜枠の参加費は、選考通過後、会場・提供内容・年齢基準・返金条件の正式提示とあわせて書面でご案内します。金額が確定するまで請求は行いません。一般交流に追加で申し込む必要はありません。選抜の独自価値は試合数や出場時間の優遇ではなく、事前準備・個別評価・事後支援を一貫させる育成設計です。提供内容は現在調整中です。</p><p className="mt-3 max-w-4xl text-sm leading-7">宿泊・移動はスポンサー企業との協議中です。協賛・現物提供は未決定で、交通・宿泊・食事は現時点で別途負担です。選抜枠に一般参加料金を二重請求しません。</p><a href={united} className="mt-6 inline-flex min-h-14 items-center bg-black px-7 py-4 font-black text-white">選抜プログラムの詳細を確認 →</a></div></section>
    <section className="bg-[#eee4d9] px-5 py-14 sm:px-8"><div className="mx-auto max-w-6xl"><p className="text-xs font-black tracking-[.24em] text-[#873504]">INTERNATIONAL TEAMS</p><h2 className="mt-3 text-3xl font-black sm:text-5xl">海外男子U14チームも、<br/>参加意向を募集。</h2><p className="mt-5 max-w-4xl leading-8">グアムとの交流を軸に、アジア各国・地域の育成クラブにも参加の可能性を確認しています。グアム以外の海外チームの参加は未確定であり、団体名・国旗を確定参加として表示しません。航空券や宿泊は各団体のご判断で、参加・施設条件が確定する前の返金不可予約はお勧めしません。</p><a href={overseas} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-14 items-center bg-black px-7 py-4 font-black text-white" lang="en">OVERSEAS BOYS U14 TEAM INTEREST FORM ↗</a></div></section>
    <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8"><h2 className="text-3xl font-black">参加前のよくある質問</h2><div className="mt-6 divide-y divide-black/20 border-y border-black/20">{faqs.map(([q,a])=><details key={q} className="py-5"><summary className="cursor-pointer pr-5 font-black">{q}</summary><p className="mt-3 text-sm leading-8">{a}</p></details>)}</div></section>
    <footer className="bg-black px-5 py-12 text-white sm:px-8"><div className="mx-auto max-w-6xl"><p className="text-xs font-black tracking-[.25em] text-[#ff9a59]">RIOT BASKETBALL ACADEMY</p><h2 className="mt-4 text-3xl font-black">国内も、海外も。次のコートで。</h2><div className="mt-7 flex flex-wrap gap-3"><a className="bg-[#ff6709] px-6 py-4 font-black text-black" href={domestic} target="_blank" rel="noopener noreferrer">日本国内・無料先行受付 ↗</a><a className="border border-white px-6 py-4 font-black" href={overseas} target="_blank" rel="noopener noreferrer">OVERSEAS / EN ↗</a></div><p className="mt-6 text-sm text-neutral-300">主催予定：Riot Basketball Academy（RBA）</p><a className="mt-3 inline-block text-sm underline underline-offset-4" href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></div></footer>
  </main>;
}
