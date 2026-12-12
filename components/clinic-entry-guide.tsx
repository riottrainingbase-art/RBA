import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { regionalHostEnquiryUrl } from "./contact-form";

const routes = [
  { icon: Users, label: "チームの指導者・地域の主催者の方", title: "自分の地域で開催したい", detail: "いつもの練習にRBAを呼ぶことも、近隣のチームと一緒に開催することもできます。日程や体育館が決まっていなくても大丈夫です。", action: "開催について無料で相談する", href: regionalHostEnquiryUrl, status: "ご相談は無料です。まだ予約は確定しません。", primary: true },
  { icon: CalendarDays, label: "選手・保護者", title: "クリニックに参加したい", detail: "お子さまの年代やお住まいの地域に合わせて、参加できるクリニックをお探しください。日程・会場・参加費は各開催の詳細ページでご確認いただけます。", action: "開催予定・申込方法を見る", href: "/ja/opportunities", status: "お申し込みは各開催の案内から。", primary: false },
  { icon: MapPin, label: "近くでの開催を希望する方", title: "自分の街で開催してほしい", detail: "お住まいの地域やお子さまの年代をお知らせください。皆さまの声を今後の開催計画に生かします。体育館を探していただく必要はありません。", action: "近くでの開催を希望する（無料）", href: "/ja/clinic-interest", status: "登録は無料です。参加する義務はありません。", primary: false },
] as const;

export function ClinicEntryGuide() {
  return (
    <section className="border-y border-[#dedbd5] bg-[#f6f5f2] px-5 py-9 text-[#151719] sm:px-9 sm:py-14" aria-label="クリニックの申込・開催相談の入口">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold tracking-widest text-[#94501d]">RBA NATIONAL CLINIC TOUR</p>
        <h2 className="mt-2 text-2xl font-black leading-tight sm:text-4xl">ご希望に合わせてお選びください。</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-neutral-700">RBAを招いて開催したい方、参加したい方、お近くでの開催を希望する方。それぞれ専用の窓口をご用意しています。</p>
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
          <h3 className="text-lg font-black">開催について、まずは気軽にご相談ください。</h3>
          <p className="mt-2 text-sm leading-7">成人のご担当者のお名前、メールアドレス、開催希望地域をご入力のうえ、同意事項をご確認ください。希望日や対象年代、人数などは、分かる範囲で構いません。</p>
          <p className="mt-3 text-sm leading-7 text-neutral-700">フォームから2027年1〜6月の候補日を選べます。「別の日を希望」「日程は相談して決めたい」でも構いません。候補日の空き状況や会場の利用条件を確認し、ご相談のうえ日程を決めます。</p>
          <p className="mt-3 text-sm leading-7 text-neutral-700">ご相談を受け付けた後、RBAからメールでご連絡します。ご相談や初回のお見積もりに費用はかかりません。この段階でお支払いいただく必要はありません。お子さまのお名前や医療情報、写真は送らないでください。</p>
          <a href={regionalHostEnquiryUrl} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#a53d0c] px-5 py-3 text-sm font-black text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#94501d] sm:w-auto">開催相談フォームへ <ArrowRight size={18} aria-hidden="true"/></a>
        </div>
      </div>
    </section>
  );
}
