import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { regionalHostEnquiryUrl } from "./contact-form";

const routes = [
  { icon: Users, label: "主催者・指導者・地域の協力者", title: "自分の地域で開催したい", detail: "チーム訪問・地域合同・継続開催。日程・人数・体育館が未定でも相談できます。", action: "希望日を選んで無料相談", href: regionalHostEnquiryUrl, status: "相談無料・予約未確定", primary: true },
  { icon: CalendarDays, label: "選手・保護者", title: "開催予定のクリニックに参加したい", detail: "開催日、対象年代、会場、受付状況、参加費を確認して各イベントの正式案内へ進みます。", action: "開催予定・参加申込を見る", href: "/ja/opportunities", status: "各イベントの条件に従う", primary: false },
  { icon: MapPin, label: "近くに開催予定がない方", title: "自分の街で開催してほしい", detail: "地域・年代・希望時期を登録。会場や主催者の手配をお願いする申込ではありません。", action: "無料で開催希望を登録", href: "/ja/clinic-interest", status: "希望登録・参加義務なし", primary: false },
] as const;

export function ClinicEntryGuide() {
  return (
    <section className="border-y border-[#dedbd5] bg-[#f6f5f2] px-5 py-9 text-[#151719] sm:px-9 sm:py-14" aria-label="クリニックの申込・開催相談の入口">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold tracking-widest text-[#94501d]">RBA NATIONAL CLINIC TOUR</p>
        <h2 className="mt-2 text-2xl font-black leading-tight sm:text-4xl">あなたは、何を希望しますか？</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-neutral-700">開催依頼、正式な参加申込、地域の開催希望は別の受付です。目的に合った入口を選んでください。</p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {routes.map(({icon: Icon, ...item}) => (
            <article key={item.href} className="flex min-w-0 flex-col rounded-xl border border-neutral-300 bg-white p-5">
              <Icon size={25} className="text-[#94501d]" aria-hidden="true"/>
              <p className="mt-3 text-xs font-bold text-neutral-600">{item.label}</p>
              <h3 className="mt-2 text-lg font-black leading-7">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-neutral-700">{item.detail}</p>
              <a href={item.href} className={`mt-5 flex min-h-12 items-center justify-between gap-2 rounded-lg px-4 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#94501d] ${item.primary ? "bg-[#a53d0c] text-white hover:bg-[#80300b]" : "border border-neutral-400 bg-white text-neutral-900 hover:bg-neutral-100"}`}>
                <span>{item.action}</span><ArrowRight size={17} className="shrink-0" aria-hidden="true"/>
              </a>
              <p className="mt-2 text-xs leading-5 text-neutral-600">{item.status}</p>
            </article>
          ))}
        </div>
        <div className="mt-5 rounded-xl border border-neutral-300 bg-white p-5 sm:p-6">
          <h3 className="text-lg font-black">開催依頼は、まず4つだけ。</h3>
          <p className="mt-2 text-sm leading-7">成人担当者氏名・返信先メール・都道府県／地域・同意事項が必須です。希望日、対象年代、人数、相談内容は分かる範囲でご入力ください。</p>
          <p className="mt-3 text-sm leading-7 text-neutral-700">フォームには2027年上半期の開催相談候補日があります。「別の日を希望」「日程は相談して決めたい」も選択できます。候補日は空き保証ではなく、既存予定と施設条件を確認してから日程を確定します。</p>
          <p className="mt-3 text-sm leading-7 text-neutral-700">送信後はRBAからメールでご連絡します。相談時点の支払いは不要です。お子さまの氏名・医療情報・写真は入力しないでください。</p>
          <a href={regionalHostEnquiryUrl} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#a53d0c] px-5 py-3 text-sm font-black text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#94501d] sm:w-auto">開催相談フォームへ <ArrowRight size={18} aria-hidden="true"/></a>
        </div>
      </div>
    </section>
  );
}
