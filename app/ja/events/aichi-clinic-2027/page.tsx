import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { ClinicDaySchedule } from "@/components/clinic-day-schedule";
import { aichiDaySchedule } from "@/lib/clinic-day-standard";
import type { Metadata } from "next";
import { aichiRegistrationReady } from "@/lib/aichi-clinic-server";
import { AichiClinicFees } from "@/components/aichi-clinic-fees";
import { SiteFrame } from "@/components/site-frame";
import { LocationHeader, locationVisuals } from "@/components/location-header";
import { aichiClinic as event, aichiFee, isAichiEarlyCheckoutOpen } from "@/lib/aichi-clinic-2027";
export const metadata:Metadata={
 title:"RBA 愛知 1DAY クリニック｜2027年2月23日（火・祝）",
 description:"愛知県豊田市で2027年2月23日9:00〜17:00に開催予定の育成クリニック。会場は後日案内。早期割引・事前決済制。",
 alternates:{canonical:event.path},
};
const themes=[["01","見る","味方・相手・空いているスペースを認識する。"],["02","選ぶ","状況に応じてシュート、パス、ドライブを判断する。"],["03","試す","1対1や少人数ゲームで技術と判断をつなげる。"],["04","振り返る","次の練習で意識することを持ち帰る。"]];
export const dynamic="force-dynamic";
export default async function Page(){
 const payable = isAichiEarlyCheckoutOpen() || await aichiRegistrationReady();
 const early=aichiFee("full")===event.fees.full.early;
 return <SiteFrame locale="ja"><main className="bg-[#F6F1E7] text-[#121110]">
  <LocationHeader {...locationVisuals.aichi}/>
  <header className="bg-[#121110] text-[#F6F1E7] px-5 py-14 sm:py-20"><div className="mx-auto max-w-5xl">
   <a className="text-sm font-bold underline" href="/ja/schedule">← 開催日程</a>
   <p className="mt-8 text-xs font-black tracking-widest">RBA / AICHI DEVELOPMENT CLINIC</p>
   <h1 className="mt-3 text-[clamp(2.5rem,7vw,5rem)] font-black leading-tight">技術を、<br/>試合で使える力へ。</h1>
   <h2 className="mt-5 text-2xl font-black">{event.title}</h2>
   <p className="mt-4 border-y border-[#C9A86A] py-4 text-xl font-black">{event.dateLabel}<br/>{event.time}</p>
   <p className="mt-5 text-sm font-bold">会場は豊田市内（使用許可取得済み）。会場名は決まり次第、このページと申込者へのメールでお知らせします。{early?"早割あり":"通常料金"}・事前決済制。{payable?"正式受付中です。":"正式募集と決済は開始していません。"}</p>
   {early&&<p className="mt-5 border border-[#C9A86A] p-4 text-lg font-black">1月31日23:59までのお支払いで、最大2,200円の早割が適用されます</p>}
   <a href="#entry" className="mt-6 inline-block bg-[#A64A12] px-5 py-4 font-black text-white">参加方法・受付状況 →</a>
  </div></header>
  <section className="mx-auto max-w-5xl px-5 py-12"><AichiClinicFees/><h2 className="text-3xl font-black">開催概要</h2>
   <dl className="mt-6 grid gap-px border border-black/15 bg-black/15 sm:grid-cols-2">{[["開催日",event.dateLabel],["時間",event.time],["会場",event.place],["対象・定員",event.audience+"／"+event.capacity+"名"],["参加費",`${early?"早割":"通常"}：半日${aichiFee("half").toLocaleString("ja-JP")}円／終日${aichiFee("full").toLocaleString("ja-JP")}円（税込）`],["決済","事前決済制"],["運営","Riot Basketball Academy（RBA）"]].map(([label,value])=><div className="bg-white p-5" key={label}><dt className="text-xs font-bold text-neutral-600">{label}</dt><dd className="mt-2 font-black">{value}</dd></div>)}</dl>
  </section>
  <section className="bg-white px-5 py-12"><div className="mx-auto max-w-5xl"><h2 className="text-3xl font-black">クリニックの育成テーマ（予定）</h2><p className="mt-3 leading-7">所属チームに関わらず、普段の練習や試合につなげられる学びを。対象年代・参加人数に応じて内容を調整します。</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{themes.map(([n,title,body])=><article className="border border-neutral-300 p-5" key={n}><p className="text-xs font-black">{n} / DEVELOPMENT</p><h3 className="mt-2 text-xl font-black">{title}</h3><p className="mt-2 leading-7">{body}</p></article>)}</div></div></section>
  <ClinicDaySchedule blocks={aichiDaySchedule} splitSessions/>
  <section className="mx-auto max-w-5xl px-5 py-12" id="entry"><h2 className="text-3xl font-black">参加申込・お支払い</h2><p className="mt-4 font-bold">{payable?"午前・午後・終日からお選びください。適用料金は申込画面でご確認ください。":"現在、受付準備中です。開始日はこのページと公式LINEでお知らせします。現在は参加枠の予約・課金はありません。"}</p>
   <a className="mt-6 inline-flex min-h-12 items-center bg-[#121110] px-5 py-3 font-bold text-white" href={event.path+"/apply"}>{payable?"参加申込・Stripe決済へ →":"受付状況を見る →"}</a><p className="mt-2 text-sm"><a href="/ja/contact" className="underline">お問い合わせ</a>　<a href="/ja/cancellation" className="underline">キャンセル・返金条件</a></p>
   <p className="mt-5 text-sm"><a className="underline" href="/ja/policies">参加規約・安全方針</a>　<a className="underline" href="/ja/privacy">プライバシーポリシー</a>　<a className="underline" href="/ja/legal">特商法表記</a></p>
  </section>
  <section className="border-t border-[#C9A86A] bg-white px-5 py-10" aria-labelledby="aichi-faq"><div className="mx-auto max-w-5xl">
   <h2 id="aichi-faq" className="text-2xl font-black">よくあるご質問</h2>
   <div className="mt-5 grid gap-3">
    <details className="border border-neutral-300 p-4"><summary className="cursor-pointer font-bold">所属チームを変える必要はありますか？</summary><p className="mt-3">いいえ。所属を問わず、普段の練習や試合につながる学びを持ち帰るためのクリニックです。</p></details>
    <details className="border border-neutral-300 p-4"><summary className="cursor-pointer font-bold">午前・午後・終日、どれを選べばよいですか？</summary><p className="mt-3">午前は9:00〜12:00、午後は13:30〜17:00。終日は両方に参加でき、昼食と休息の時間もあります。早割では半日2枠を別々に購入する必要はありません。</p></details>
    <details className="border border-neutral-300 p-4"><summary className="cursor-pointer font-bold">保護者向けの内容はありますか？</summary><p className="mt-3">昼休憩中に任意参加の動きづくりの解説を予定しています。選手の90分の休息は確保します。</p></details>
    <details className="border border-neutral-300 p-4"><summary className="cursor-pointer font-bold">すでに個別案内の決済リンクを利用しました。</summary><p className="mt-3">お支払い済みの方は、そのままお越しください。Stripeの領収書とRBAの参加確定案内をご確認ください。不明な場合は<a className="underline" href="/ja/contact">RBAへお問い合わせください</a>。</p></details>
   </div>
  </div></section>
  <section className="mx-auto max-w-5xl px-5 py-10" aria-labelledby="aichi-next"><h2 id="aichi-next" className="text-2xl font-black">愛知で、学びを続ける。</h2><p className="mt-3">クリニック参加とは別に、選手・指導者・地域の企業向けの継続サービスがあります。必要なものだけをお選びください。</p>
   <div className="mt-5 grid gap-3 md:grid-cols-3">
    <article className="border border-neutral-300 bg-white p-5"><p className="text-xs font-bold">選手・保護者</p><h3 className="mt-2 font-black">MY HOME COURT</h3><p className="mt-2 text-sm">学んだことを記録し、次の練習へ。無料登録と任意の有料プランは別です。</p><a className="mt-4 inline-block font-bold underline" href="/ja/homecourt-plus">内容と利用条件を見る →</a></article>
    <article className="border border-neutral-300 bg-white p-5"><p className="text-xs font-bold">指導者</p><h3 className="mt-2 font-black">D-HUB COACH LAB</h3><p className="mt-2 text-sm">練習設計や判断の育成を継続して学ぶ。既存会員は再契約不要です。</p><a className="mt-4 inline-block font-bold underline" href="/ja/d-hub/coaches">指導者向けの学びを見る →</a></article>
    <article className="border border-neutral-300 bg-white p-5"><p className="text-xs font-bold">地域チーム・企業</p><h3 className="mt-2 font-black">開催相談・地域連携</h3><p className="mt-2 text-sm">地域での育成機会や企業支援をご相談いただけます。相談だけでは契約・課金されません。</p><a className="mt-4 inline-block font-bold underline" href="/ja/services">公式サービスと相談窓口 →</a></article>
   </div>
  </section>
 <MobileCtaBar note="愛知・豊田 1DAYクリニック" label={payable?"参加申込・決済へ":"受付状況を見る"} href="#entry" />
 </main></SiteFrame>;
}
