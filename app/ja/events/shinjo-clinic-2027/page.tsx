import type { Metadata } from "next";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SiteFrame } from "@/components/site-frame";

const canonical = "https://riotbasketballacademy.com/ja/events/shinjo-clinic-2027";
const registrationForm = "https://form.jotform.com/263327163227051";

export const metadata: Metadata = {
  title: "新庄クリニック｜RBA × NEW DIRECTIONS｜2027年2月14日（日）",
  description: "2027年2月14日（日）、新庄市立萩野学園体育館で開催するRBA × NEW DIRECTIONSの育成クリニック。午前U12（9:00〜12:00）・午後U15（13:00〜16:00）。対象はNEW DIRECTIONS所属選手（BLAZE NIGHTS／INFINITY）。参加費は各部・選手1名につき3,850円（税込・全額前払い）。参加希望登録後に、専用決済ページをメールでご案内します。",
  alternates: { canonical },
  openGraph: {
    title: "新庄クリニック｜2027年2月14日（日）",
    description: "RBA × NEW DIRECTIONS。午前U12・午後U15。新庄市立萩野学園体育館。参加費3,850円（税込）。",
    url: canonical,
    locale: "ja_JP",
    type: "website",
    siteName: "Riot Basketball Academy",
  },
};

const facts = [
  ["開催日", "2027年2月14日（日）"],
  ["時間", "午前 U12（男女）9:00〜12:00／午後 U15（男女）13:00〜16:00"],
  ["会場", "新庄市立萩野学園体育館（山形県新庄市）"],
  ["対象", "NEW DIRECTIONS所属選手（BLAZE NIGHTS／INFINITY・男女）"],
  ["参加費", "各部・選手1名につき3,850円（税込・全額前払い）"],
  ["決済", "参加希望登録後、申込確認番号と専用決済ページをメールで個別にご案内"],
  ["運営", "Riot Basketball Academy（RBA）× NEW DIRECTIONS"],
] as const;

const themes = [
  ["01", "見る", "味方・相手・空いているスペースを認識する。"],
  ["02", "選ぶ", "状況に応じてシュート、パス、ドライブを判断する。"],
  ["03", "試す", "1対1や少人数ゲームで技術と判断をつなげる。"],
  ["04", "振り返る", "次の練習で意識することを持ち帰る。"],
] as const;

const steps = [
  ["01", "参加希望を登録", "登録フォームから、選手1名ずつ参加希望をお送りください。"],
  ["02", "専用決済ページをご案内", "登録した保護者メールアドレスへ、申込確認番号と専用決済ページ（Stripe）をお送りします。"],
  ["03", "お支払いで参加確定", "入金と申込内容を確認した後に、参加確定と当日のご案内をお送りします。"],
] as const;

export default function ShinjoClinicPage() {
  return (
    <SiteFrame locale="ja">
      <main className="bg-[#f6f2ec] text-[#121110]">
        <header className="bg-[#121110] px-5 py-14 text-[#f5f2ea] sm:py-20">
          <div className="mx-auto max-w-5xl">
            <a className="text-sm font-bold underline underline-offset-4" href="/ja/schedule">← 開催日程</a>
            <p className="mt-8 text-xs font-black tracking-[.2em] text-[#c9a86a]">RBA × NEW DIRECTIONS / SHINJO CLINIC</p>
            <h1 className="mt-3 text-[clamp(2.5rem,7vw,5rem)] font-black leading-tight">新庄クリニック</h1>
            <p className="mt-5 border-y border-[#c9a86a] py-4 text-xl font-black">
              2027年2月14日（日）<br />午前 U12 9:00〜12:00／午後 U15 13:00〜16:00
            </p>
            <p className="mt-5 max-w-3xl text-base font-medium leading-8">
              所属チームでの実戦に活かすことができる判断・技術を、選手の年代や習熟度に応じて指導します。
              対象はNEW DIRECTIONS所属選手（BLAZE NIGHTS／INFINITY）です。参加費は各部・選手1名につき3,850円（税込・全額前払い）。正式受付中です。
            </p>
            <a href="#entry" className="mt-6 inline-block bg-[#e76d30] px-5 py-4 font-black text-white">参加方法・お支払い →</a>
          </div>
        </header>

        <section className="mx-auto max-w-5xl px-5 py-12" aria-labelledby="shinjo-facts">
          <h2 id="shinjo-facts" className="text-3xl font-black">開催概要</h2>
          <dl className="mt-6 grid gap-px border border-black/15 bg-black/15 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div className="bg-white p-5" key={label}>
                <dt className="text-xs font-bold text-neutral-600">{label}</dt>
                <dd className="mt-2 font-black leading-7">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-white px-5 py-12">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-black">クリニックの育成テーマ</h2>
            <p className="mt-3 leading-7">所属チームに関わらず、普段の練習や試合につなげられる学びを。対象年代・参加人数に応じて内容を調整します。</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {themes.map(([n, title, body]) => (
                <article className="border border-neutral-300 p-5" key={n}>
                  <p className="text-xs font-black">{n} / DEVELOPMENT</p>
                  <h3 className="mt-2 text-xl font-black">{title}</h3>
                  <p className="mt-2 leading-7">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-12" id="entry">
          <h2 className="text-3xl font-black">参加申込・お支払い</h2>
          <p className="mt-4 font-bold">参加希望登録の後に、専用決済ページをメールでご案内します。このページから直接の決済は行いません。</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {steps.map(([n, title, body]) => (
              <article className="border border-neutral-300 bg-white p-5" key={n}>
                <p className="text-xs font-black">{n} / STEP</p>
                <h3 className="mt-2 text-lg font-black">{title}</h3>
                <p className="mt-2 text-sm leading-7">{body}</p>
              </article>
            ))}
          </div>
          <a className="mt-6 inline-flex min-h-12 items-center bg-[#121110] px-5 py-3 font-bold text-white" href={registrationForm} target="_blank" rel="noopener noreferrer">参加希望登録フォームへ →</a>
          <p className="mt-3 text-sm leading-7">選手1名ずつお申し込みください。すでに登録・お支払い済みの方は、再登録・再決済は不要です。</p>
          <p className="mt-5 text-sm">
            <a href="/ja/policies" className="underline">参加規約・取消条件</a>　<a href="/ja/cancellation" className="underline">キャンセル・返金条件</a>　<a href="/ja/contact" className="underline">お問い合わせ</a>
          </p>
        </section>

        <section className="border-t border-[#c9a86a] bg-white px-5 py-10" aria-labelledby="shinjo-faq">
          <div className="mx-auto max-w-5xl">
            <h2 id="shinjo-faq" className="text-2xl font-black">よくあるご質問</h2>
            <div className="mt-5 grid gap-3">
              <details className="border border-neutral-300 p-4"><summary className="cursor-pointer font-bold">誰が参加できますか？</summary><p className="mt-3">NEW DIRECTIONS所属の選手（BLAZE NIGHTS／INFINITY・男女）が対象です。午前はU12、午後はU15の部です。</p></details>
              <details className="border border-neutral-300 p-4"><summary className="cursor-pointer font-bold">所属チームを変える必要はありますか？</summary><p className="mt-3">いいえ。所属を問わず、普段の練習や試合につながる学びを持ち帰るためのクリニックです。</p></details>
              <details className="border border-neutral-300 p-4"><summary className="cursor-pointer font-bold">支払い方法を教えてください。</summary><p className="mt-3">参加希望登録の後、登録した保護者メールアドレスへ申込確認番号と専用決済ページ（Stripe）をご案内します。参加費は各部・選手1名につき3,850円（税込）で、全額前払いです。決済画面では、申込確認番号と選手氏名をご確認のうえお手続きください。</p></details>
              <details className="border border-neutral-300 p-4"><summary className="cursor-pointer font-bold">兄弟で参加する場合はどうすればよいですか？</summary><p className="mt-3">選手1名ずつ、参加希望登録と決済のお手続きをお願いします。</p></details>
              <details className="border border-neutral-300 p-4"><summary className="cursor-pointer font-bold">すでに個別案内の決済リンクを利用しました。</summary><p className="mt-3">お支払い済みの方は、そのままお越しください。入金と申込内容の確認後に、参加確定のご案内をお送りします。不明な場合は<a className="underline" href="/ja/contact">RBAへお問い合わせください</a>。</p></details>
            </div>
          </div>
        </section>

        <MobileCtaBar note="新庄クリニック｜RBA × NEW DIRECTIONS" label="参加方法・お支払いへ" href="#entry" />
      </main>
    </SiteFrame>
  );
}
