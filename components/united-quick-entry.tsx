import {unitedEvents} from "@/lib/united-2027";
import {entryPath,paymentPriority,quickEntries} from "@/lib/united-entry";
import {getShizugawaHostedCheckout} from "@/lib/miyagi-united-payments";

const yen=(n:number)=>n.toLocaleString("ja-JP")+"円";
export function UnitedQuickEntry({id="united-quick-entry",heading="大会の申込・お支払い"}:{id?:string;heading?:string}){
 const now=new Date();
 const choices=quickEntries(unitedEvents,now);
 const shizugawa=getShizugawaHostedCheckout(now);
 const immediate=choices.filter(({event,route})=>paymentPriority(event,route)==="pay-now");
 const quotes=choices.filter(({event,route})=>paymentPriority(event,route)==="quote-deposit");
 const pending=choices.filter(({event,route})=>paymentPriority(event,route)==="pending");
 return <section id={id} aria-labelledby={id+"-heading"} className="scroll-mt-24 bg-[#F6F5F1] px-5 py-8 text-[#111211] sm:px-8 sm:py-12">
  <div className="mx-auto max-w-5xl">
   <h2 id={id+"-heading"} className="text-2xl font-black sm:text-4xl">{heading}</h2>
   <p className="mt-2 max-w-2xl text-sm leading-7 sm:text-base">今の所属チームのまま、1大会から。参加費・日程を確認し、保護者の方がお申し込みください。別途のメンバー登録は不要です。</p>
   {immediate.length>0&&<section className="mt-6" aria-labelledby={id+"-pay"}><h3 id={id+"-pay"} className="text-lg font-black">今すぐ申込・決済できる活動</h3>{immediate.map(({event,route})=><article key={event.id} className="mt-3 rounded-xl bg-white border-2 border-[#2454D8] p-5 sm:p-6">
      <p className="text-sm font-bold text-[#2454D8]">{event.date}｜{event.place}</p><h4 className="mt-2 text-2xl font-black">{event.title}</h4><p className="mt-1 text-sm">{event.category}</p>
      <p className="mt-4 text-xs font-bold">通常参加費（税込・全額事前決済）</p><p className="text-3xl font-black tabular-nums">{yen(shizugawa.amount)}</p><p className="mt-2 text-sm leading-6">宿泊・4食・指導等の計画。実技会場等の詳細・取消条件を公式受付ページで確認してお進みください。</p>
      <a href={route.href!} className="mt-4 flex min-h-[52px] items-center justify-center rounded-lg bg-[#2454D8] px-4 py-3 text-center font-bold text-white">公式申込・{yen(shizugawa.amount)}の決済へ →</a>
      <a href={entryPath(event.id)} className="mt-3 block text-center text-sm font-bold text-[#2454D8] underline">日程・参加条件を確認する</a>
   </article>)}</section>}
   {quotes.length>0&&<section className="mt-7" aria-labelledby={id+"-quote"}><h3 id={id+"-quote"} className="text-lg font-black">参加希望・個別前金のご案内</h3><p className="mt-1 text-sm leading-6">一度の希望登録から、資格・提供条件・保護者同意の確認後、専用の前金決済へ。希望登録時の課金はありません。</p><div className="mt-3 grid gap-3 sm:grid-cols-2">
    {quotes.map(({event,route})=><article key={event.id} className="flex flex-col rounded-xl border border-black/15 bg-white p-5">
      <p className="text-sm font-bold text-[#2454D8]">{event.date}｜{event.place}</p><h4 className="mt-2 text-xl font-black">{event.title}</h4><p className="mt-1 text-sm">{event.category}</p>{event.id==="kansai-guam"&&<p className="mt-2 text-sm font-bold">日本側男子U14個人12名を目安に編成（残枠・参加確約ではありません）</p>}{event.id==="rizehope"&&<p className="mt-2 text-xs leading-6">小学5年生は現時点では情報提供・相談のみ。正式参加資格は確認後にご案内します。</p>}
      <div className="mt-4 rounded-lg bg-[#F6F5F1] p-3">{event.id==="rizehope"&&event.estimate?<><span className="text-xs font-bold">通常前金（条件同意後・税込）</span><p className="mt-1 text-2xl font-black tabular-nums">{yen(event.estimate.advance)}</p><p className="mt-1 text-sm">総額 {yen(event.estimate.total)}／残金 {yen(event.estimate.balance)}</p></>:<><span className="text-xs font-bold">一般交流1日・参考（税込）</span><p className="mt-1 text-2xl font-black tabular-nums">8,800円</p><p className="mt-1 text-xs leading-6">2日総額15,400円。正式申込時に一括でご案内します。3日22,000円は正式条件確定後の参考案で、現段階では決済不可。選抜プログラムの参加費は書面で個別にご案内します。</p></>}</div>
      <p className="mt-3 flex-1 text-xs leading-6">{event.id==="rizehope"?"資格・編成・規約確認後に個別決済をご案内。登録だけでは参加確定しません。":"会場・参加条件・価格の正式確定後に個別見積をご案内。現段階では請求しません。"}</p>
      <a href={route.href!} className="mt-4 flex min-h-[48px] items-center justify-center rounded-lg bg-[#2454D8] px-4 py-3 text-center font-bold text-white">{event.id==="rizehope"?"前金12,400円の参加希望へ":"参加希望・個別見積へ"} →</a>
      <a href={entryPath(event.id)} className="mt-3 block text-center text-sm font-bold text-[#2454D8] underline">日程・参加費・条件を詳しく見る</a>
    </article>)}</div></section>}
   {pending.length>0&&<details className="mt-7 rounded-xl border border-black/15 bg-white p-4"><summary className="cursor-pointer font-bold">開催・費用調整中の活動</summary><div className="mt-3 grid gap-3 sm:grid-cols-2">{pending.map(({event,route})=><article key={event.id} className="rounded-lg border border-black/15 p-4"><p className="text-xs font-bold text-[#2454D8]">{event.date}｜{event.place}</p><h4 className="mt-2 font-black">{event.title}</h4><p className="mt-1 text-xs">{event.category}｜費用未確定</p><p className="mt-2 text-xs leading-6">開催条件の調整中。希望登録で予約・課金されません。</p><a href={route.href!} className="mt-3 inline-block font-bold text-[#2454D8] underline">{route.label} →</a></article>)}</div></details>}
   {choices.length===0&&<p className="mt-5 rounded-lg bg-white p-4 text-sm">現在、新規受付中の大会はありません。調整中の企画は年間計画をご確認ください。</p>}
   <p className="mt-4 text-sm leading-7">既に登録・支払・専用案内済みの方は再登録・再決済不要です。個別に案内された専用URLをご利用ください。<a href="/ja/contact" className="font-bold text-[#2454D8] underline">案内の再確認</a></p>
   <details className="mt-3 text-sm"><summary className="cursor-pointer">まだ参加大会を決めていない方</summary><p className="mt-2"><a href="/ja/my-homecourt" className="font-bold text-[#2454D8] underline">MY HOME COURT（無料RBA ID登録・ログイン）</a>で次の活動を探せます。既存会員は再登録不要です。大会参加に会員登録や有料加入は必要ありません。</p></details>
   <p className="mt-2 text-xs leading-6"><a href="/ja/policies" className="underline">参加・取消条件</a>　<a href="/ja/privacy" className="underline">個人情報保護方針</a></p>
  </div>
 </section>;
}
