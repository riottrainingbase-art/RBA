import Link from "next/link";
import Image from "next/image";
import { isProgrammeActive, programmeById } from "./programme-data";

export const FUKUOKA_U13_PATH = "/ja/my-homecourt/fukuoka-u13-2027";
const ENTRY_URL = "https://rba-fukuoka-global-youth-cup-2027.riot-training-base.chatgpt.site/#teams"; const PARTNER_URL = "https://rba-fukuoka-global-youth-cup-2027.riot-training-base.chatgpt.site/#partners";
const roles = [
  { id:"player", label:"選手・保護者", title:"同世代とプレーしたい", body:"2014年生まれの選手を中心に、今の所属チームのまま参加を検討できます。合同練習や親善試合を通じて、新しい仲間と一緒に学びましょう。保護者から正式見積をご依頼ください。" },
  { id:"coach", label:"チーム・指導者", title:"チームで交流したい", body:"福岡・佐賀・鹿児島をはじめ、九州のU13年代のチーム・指導者を歓迎します。対戦、合同練習、指導者同士の意見交換などを一緒に検討します。" },
  { id:"partner", label:"開催協力者", title:"九州で交流を支えたい", body:"会場やチームの紹介、地域団体との連携、受付・運営、通訳など、得意なことでご協力いただける成人の方・団体を募集します。" },
] as const;

export function FukuokaU13Recruitment({source="public"}:{source?:"public"|"member"|"catalog"|"calendar"}) {
  if (!isProgrammeActive(programmeById["fukuoka-u13-2027"])) return null;
  return <section aria-label="福岡U13国際交流の有料参加案内" className="mx-auto my-6 max-w-5xl rounded-lg border border-[#2454D8] bg-[#F6F5F1] p-5 text-[#111211] sm:p-8">
    <div className="flex items-center gap-3"><Image src="/rba-logo-original.jpg" width={44} height={56} alt="RBA公式ロゴ" className="h-14 w-11 object-contain"/><p className="text-xs font-black tracking-wide text-[#2454D8]">RBA UNITED / JAPAN × PHILIPPINES<br/>前金制・開催調整中</p></div>
    <h2 className="mt-4 text-2xl font-black leading-tight sm:text-3xl">九州から、世界とつながる。<br/>福岡U13国際交流 2027</h2>
    <p className="mt-3 text-sm leading-7">4月24・25日を第一候補に、フィリピンの2014年生まれの選手との親善試合・合同クリニックを検討中。参加を希望する選手やチーム、指導者、開催にご協力いただける方を募集しています。</p>
    <p className="mt-2 text-xs leading-6">チーム参加費は国内早割66,000円／通常88,000円。前金・残金は書面でご案内します。会場・参加資格・開催条件は調整中です。</p>
    <Link href={FUKUOKA_U13_PATH} data-growth-id={"fukuoka-u13-"+source} className="mt-4 inline-flex min-h-12 items-center rounded bg-[#2454D8] px-5 py-3 text-sm font-bold text-white">選手・協力者・指導者の募集詳細へ →</Link>
  </section>;
}

export function FukuokaU13Landing() {
  return <main className="min-h-screen bg-[#F6F5F1] text-[#111211]">
    <header className="border-b border-black/15 bg-white"><div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4"><Link href="/ja/my-homecourt" className="flex items-center gap-3"><Image src="/rba-logo-original.jpg" width={44} height={56} alt="RBA公式ロゴ" className="h-14 w-11 object-contain"/><span className="text-xs font-black">RBA<br/>MY HOME COURT</span></Link><Link href="/ja/my-homecourt" className="text-sm font-bold underline">MY HOME COURTへ</Link></div></header>
    <section className="bg-[#2454D8] px-5 py-10 text-white sm:py-16"><div className="mx-auto max-w-5xl"><p className="text-xs font-black tracking-widest">RBA UNITED / JAPAN × PHILIPPINES / 2027</p><h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">九州から、<br/>世界とつながる。</h1><p className="mt-5 text-lg font-bold">福岡 U13 国際バスケットボール交流</p><p className="mt-3 max-w-2xl leading-8">フィリピン Pilipinas JSkills Elite から福岡での交流希望が届きました。今いるチームの枠を越え、同世代の選手とプレーし、互いの文化やバスケットボールを学ぶ機会をつくります。</p><p className="mt-4 inline-block rounded bg-white px-4 py-2 text-sm font-bold text-[#2454D8]">条件付き前金制 ／ 開催調整中</p></div></section>
    <div className="mx-auto max-w-5xl space-y-8 px-5 py-8 sm:py-12">
      <section className="rounded-lg border border-black/15 bg-white p-5 sm:p-7"><h2 className="text-2xl font-black">開催候補</h2><dl className="mt-4 grid gap-4 sm:grid-cols-2"><div><dt className="text-xs font-bold text-[#2454D8]">日程</dt><dd className="mt-1 font-bold">2027年4月24日（土）・25日（日）</dd></div><div><dt className="text-xs font-bold text-[#2454D8]">地域</dt><dd className="mt-1 font-bold">福岡市周辺（会場調整中）</dd></div><div><dt className="text-xs font-bold text-[#2454D8]">対象</dt><dd className="mt-1 font-bold">2014年生まれを中心としたU13世代</dd></div><div><dt className="text-xs font-bold text-[#2454D8]">費用</dt><dd className="mt-1 font-bold">国内チーム早割66,000円／通常88,000円</dd></div></dl><p className="mt-4 text-sm leading-7">日本では2014年生まれは2027年4月時点で新中学1〜2年生に該当します。年齢・男女構成・対戦条件はチームとの調整後に確定します。学校行事や大会との重複を確認中です。</p></section>
      <section><h2 className="text-2xl font-black">あなたの立場から参加する</h2><p className="mt-2 text-sm leading-7">公式大会ページで参加費・前金方式・成立条件をご確認ください。個人参加の料金は別途書面でご案内します。</p><div className="mt-4 grid gap-4 md:grid-cols-3">{roles.map(role=><article key={role.id} className="flex flex-col rounded-lg border border-black/15 bg-white p-5"><p className="text-xs font-black tracking-widest text-[#2454D8]">{role.label}</p><h3 className="mt-3 text-xl font-black">{role.title}</h3><p className="mt-3 flex-1 text-sm leading-7">{role.body}</p><a href={role.id==="partner"?PARTNER_URL:ENTRY_URL} data-growth-id={"fukuoka-u13-interest-"+role.id} className="mt-5 inline-flex min-h-12 items-center justify-center rounded bg-[#2454D8] px-3 py-3 text-center text-sm font-bold text-white">{role.id==="partner"?"開催協力のご相談":"参加費・前金の正式案内を見る"}</a></article>)}</div></section>
      <section className="rounded-lg bg-[#111211] p-6 text-white"><h2 className="text-xl font-black">RBAが大切にすること</h2><p className="mt-3 leading-7">勝敗だけを目的とせず、学びと挑戦の機会を全選手に届けることを目指します。参加チームの競技レベルに応じて、親善試合・合同練習・振り返りを構成します。具体的な出場方式、引率・安全体制は正式開催前に案内します。</p></section>
      <section className="rounded-lg border border-black/15 bg-white p-5"><h2 className="text-xl font-black">参加・前金の流れ</h2><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7"><li>成人代表者・保護者が正式見積を依頼</li><li>RBAが人数、希望日、大会日程、会場、受入条件を調整</li><li>参加資格・成立条件・前金額・返金条件を書面で案内</li><li>条件に同意して前金決済。正式開催確定後に残金を案内</li></ol><p className="mt-4 text-xs leading-6">条件付き前金だけでは正式出場を確約しません。主催者都合の不成立・開催前中止時は全額返金します。返金不可の交通・宿泊予約は確定案内までお控えください。協力条件・役割は個別に相談します。未成年者の氏名、詳細な生年月日、健康情報、写真はこの段階では不要です。<Link href="/ja/policies" className="underline">安全・参加方針</Link></p></section>
    </div>
  </main>;
}
