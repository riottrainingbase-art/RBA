import Link from "next/link";

const clubs = [
  { region: "CHIBA / KOZAKI", name: "HBC WOLVES", description: "千葉県神崎町の小・中学生を中心としたバスケットボールクラブ。RBAと育成リーグ、BACKBONE、育成キャンプを企画しています。", profile: "/ja/network/hbc-wolves", website: "https://www.instagram.com/hbcwolves/", label: "公式Instagram・体験相談" },
  { region: "IWATE / MIYAKO", name: "BiiLDact Basketball Academy", description: "岩手県宮古市で身体の使い方とバスケットボールのスキルをつなぐ地域アカデミー。2026年10月31日にRBAと共同クリニックを開催しました。", profile: "/ja/network/biildact", website: "https://biildact.com/", label: "アカデミー公式サイト" },
] as const;

export function RegionalClubNetwork() {
  return <section id="regional-club-network" aria-labelledby="regional-club-network-heading" className="mx-auto my-8 w-full max-w-[1140px] rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 sm:p-8">
    <p className="text-xs font-bold tracking-[.17em] text-[#2454D8]">RBA / LOCAL DEVELOPMENT NETWORK</p>
    <h2 id="regional-club-network-heading" className="mt-2 text-2xl font-black sm:text-3xl">地域で育成を支える協力チーム</h2>
    <p className="mt-3 text-sm leading-7 text-slate-600">地域の指導者と協力し、子どもたちが地元で学び、地域を越えて挑戦できる機会をつくります。</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {clubs.map(club => <article key={club.profile} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-xs font-bold tracking-widest text-[#2454D8]">{club.region}</p><h3 className="text-xl font-black">{club.name}</h3><p className="grow text-sm leading-7 text-slate-600">{club.description}</p>
        <Link href={club.profile} className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#2454D8] px-4 py-3 text-sm font-bold text-white" style={{color:"#fff"}}>チーム・活動紹介を見る →</Link>
        <a href={club.website} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center text-sm font-bold underline underline-offset-4">{club.label} ↗</a>
      </article>)}
    </div>
    <p className="mt-4 text-xs leading-6 text-slate-600">各団体は独立運営です。所属・体験・会費は各団体へ直接ご確認ください。共同企画はRBAの開催案内をご確認ください。</p>
  </section>;
}
