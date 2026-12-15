import {unitedEvents} from "@/lib/united-2027";
import {entryPath,quickEntries} from "@/lib/united-entry";
import {getShizugawaHostedCheckout} from "@/lib/miyagi-united-payments";

const yen=(n:number)=>n.toLocaleString("ja-JP")+"円";
export function UnitedQuickEntry({id="united-quick-entry",heading="参加したい大会を選ぶ"}:{id?:string;heading?:string}){
 const now=new Date();
 const choices=quickEntries(unitedEvents,now);
 const shizugawa=getShizugawaHostedCheckout(now);
 return <section id={id} aria-labelledby={id+"-heading"} className="scroll-mt-24 bg-[#F6F5F1] px-5 py-8 text-[#111211] sm:px-8 sm:py-12">
  <div className="mx-auto max-w-5xl">
   <h2 id={id+"-heading"} className="text-2xl font-black sm:text-4xl">{heading}</h2>
   <p className="mt-2 max-w-2xl text-sm leading-7 sm:text-base">今の所属チームのまま、1大会から。保護者の方が希望する活動を選んでください。無料希望登録は申込時の決済・参加確約ではありません。</p>
   <div className="mt-5 grid gap-3 sm:grid-cols-2">
    {choices.map(({event,route})=><article key={event.id} className="flex flex-col rounded-xl border border-black/15 bg-white p-5">
      <p className="text-sm font-bold text-[#2454D8]">{event.date}｜{event.place}</p>
      <h3 className="mt-2 text-xl font-black">{event.title}</h3>
      <p className="mt-1 text-sm">{event.category}</p>
      <div className="mt-4 rounded-lg bg-[#F6F5F1] p-3"><span className="text-xs font-bold">{route.kind==="full"?"通常参加費（税込）":"希望登録"}</span>
       <p className="mt-1 text-2xl font-black tabular-nums">{route.kind==="full"?yen(shizugawa.amount):"無料"}</p>
       {route.kind==="full"?<p className="mt-1 text-xs leading-6">全額事前決済。宿泊・4食・指導等の計画。実技会場など詳細は個別案内。</p>:event.id==="rizehope"&&event.estimate?<p className="mt-1 text-xs leading-6">通常総額 {yen(event.estimate.total)}。選考・条件同意後の前金 {yen(event.estimate.advance)}・残金 {yen(event.estimate.balance)}。</p>:event.id==="kansai-guam"?<p className="mt-1 text-xs leading-6">一般1日8,800円・2日15,400円の参考案。選抜は別条件。今の支払いは不要。</p>:<p className="mt-1 text-xs leading-6">正式参加費・条件は後日ご案内。今の支払いは不要。</p>}
      </div>
      <p className="mt-3 flex-1 text-xs leading-6">{route.kind==="full"?"受付・開催条件と取消条件を公式ページで確認し、選手・保護者情報を入力して決済へ。":"会場や参加条件が調整中の場合は正式案内をお待ちください。希望登録による予約・請求はありません。"}</p>
      <a href={route.href!} aria-label={event.title+" "+(route.kind==="full"?"公式申込・決済へ":"無料参加希望登録へ")} className="mt-4 flex min-h-[48px] items-center justify-center rounded-lg bg-[#2454D8] px-4 py-3 text-center font-bold text-white">{route.kind==="full"?"公式申込・"+yen(shizugawa.amount)+"の決済へ":"無料で参加希望を登録する"} →</a>
      <a href={entryPath(event.id)} className="mt-3 flex min-h-[44px] items-center justify-center text-sm font-bold text-[#2454D8] underline">日程・参加費・条件を詳しく見る</a>
    </article>)}
   </div>
   {choices.length===0&&<p className="mt-5 rounded-lg bg-white p-4 text-sm">現在、新規受付中の大会はありません。調整中の企画は年間計画をご確認ください。</p>}
   <p className="mt-4 text-sm leading-7">まだ参加日が決まっていない方は、<a href="https://form.jotform.com/263263903074052" className="font-bold text-[#2454D8] underline">全国・国際交流メンバーの無料登録</a>からご希望をお知らせください。</p>
   <p className="mt-2 text-sm leading-7">登録済み・お支払い済みの方は再登録・再決済不要です。個別に案内された専用URLをご利用ください。<a href="/ja/contact" className="font-bold text-[#2454D8] underline">ご質問・案内の再確認</a></p>
   <p className="mt-2 text-xs leading-6"><a href="/ja/policies" className="underline">参加・取消条件</a>　<a href="/ja/privacy" className="underline">個人情報保護方針</a></p>
  </div>
 </section>;
}
