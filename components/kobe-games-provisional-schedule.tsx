import plan from "@/lib/kobe-games-2027-plan.json";

export default function KobeGamesProvisionalSchedule({ locale }: { locale: "ja" | "en" }) {
  const ja = locale === "ja";
  const teams: Record<string, { ja: string; en: string }> = plan.teams;
  const label = (id: string) => ja ? teams[id].ja : teams[id].en;
  return <section aria-labelledby="kobe-fixtures-title" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
    <p className="text-xs font-black tracking-[.2em] text-[#b74600]">KOBE / KANSAI GAMES · {plan.version} · PROVISIONAL</p>
    <h2 id="kobe-fixtures-title" className="mt-3 text-3xl font-black sm:text-5xl">{ja ? "年代別・仮組み合わせ" : "Provisional age-group fixtures"}</h2>
    <p role="status" className="mt-5 border-l-4 border-black bg-white p-4 text-sm font-bold leading-7">{ja ? "会場・参加・全組み合わせ・時刻は未確定です。以下は関西の2面候補を使用できる場合の内部計画に基づく仮枠であり、参加確約・公式大会・決済案内ではありません。時刻は日本時間。大阪開催時は開催地表記を訂正します。" : "All venues, participants, pairings and times are provisional. These are planning slots for a possible two-court Kansai venue, not confirmed fixtures, an official tournament or a payment request. Japan time (JST). Location wording will be revised if the event takes place in Osaka."}</p>
    {plan.days.map(day => <article key={day.date} className="mt-8 border border-black/20 bg-white p-4 sm:p-6">
      <h3 className="text-xl font-black">{ja ? day.labelJa : day.labelEn} · {day.start}–{day.end} JST</h3>
      <div className="mt-4 grid gap-3 md:grid-cols-2">{plan.matches.filter(match => match.date === day.date).map(match => <div key={match.id} className="border border-black/20 p-4">
        <p className="text-xs font-bold text-neutral-700">{match.id} · {match.start}–{match.end} · {ja ? "コート" : "Court"} {match.court} · {match.category}</p>
        <p className="mt-2 text-base font-black leading-7">{label(match.home)} <span className="text-sm font-normal">vs</span> {label(match.away)}</p>
        <p className="mt-2 text-xs font-bold text-[#984000]">{ja ? "仮枠・双方の合意待ち" : "Provisional · both teams pending"} · {match.priority === "core" ? (ja ? "基本案" : "Core plan") : (ja ? "追加／条件付き" : "Optional / conditional")}</p>
      </div>)}</div>
      <p className="mt-4 text-sm leading-7 text-neutral-700">{ja ? day.notesJa : day.notesEn}</p>
    </article>)}
    <div className="mt-6 border-2 border-black bg-[#fff4e3] p-5 text-sm leading-7">
      <h3 className="text-lg font-black">{ja ? "育成交流の競技条件（提案）" : "Proposed development-game format"}</h3>
      <p className="mt-3">{ja ? "5対5は6分×4Qの交流用ルール案（公式大会規則ではありません）。40分枠内で実施、連戦間は実際の終了から最低20分休息、1チーム1日最大2試合。健康状態・年齢資格・競技水準・安全を確認し、全員の実質的な出場機会を設計します。豪州U13と男子U14は別カテゴリー。U11は適正リング高・安全・指導者を確保した別プログラムのみ。U11/U13の一般募集をこのU14フォームで開始するものではありません。" : "Proposed friendly 5v5 format: four six-minute quarters within a 40-minute slot; not an official competition rule. At least 20 minutes recovery after the actual final whistle; up to two games per team per day. Meaningful minutes for every eligible, healthy player, subject to workload, safety and appropriate matching. U13 and boys U14 remain separate. U11 only in a separately approved programme with suitable hoops and staff. This U14 form does not open general U11/U13 registration."}</p>
      <p className="mt-3 font-bold">{ja ? "対戦相手が確定しない枠は削除、または双方の書面合意後に合同練習へ変更。追加料金・順位表・決勝戦・参加国数は確定していません。無料の参加意向登録のみ。決済は停止中です。" : "Unconfirmed opponents will be removed or replaced by joint practice only after written agreement. No confirmed extra fee, standings, final or country count. Free interest only; payments remain disabled."}</p>
    </div>
  </section>;
}
