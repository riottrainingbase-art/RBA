import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

const path="/ja/events/chiba-development-league-2027";
const terms="chiba-development-league-2027-v1";
const event={date:"2027年1月24日（日）",time:"9:00〜13:00",venue:"神崎町立神崎中学校",price:3000} as const;
const groups=["U12","U10"] as const;
const divisions=["男子","女子","男女混合"] as const;
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"RBA千葉 育成リーグ プレ開催｜2027年1月24日",description:"全選手の出場機会を大切にするU12・U10の育成リーグ。主催：RBA千葉・HBC。神崎町立神崎中学校。",alternates:{canonical:path}};
function open(){return process.env.CHIBA_LEAGUE_APPLICATION_ENABLED==="true"&&process.env.CHIBA_LEAGUE_TERMS_VERSION===terms&&!!(process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL)&&!!process.env.SUPABASE_SERVICE_ROLE_KEY&&Date.now()<Date.parse("2027-01-24T09:00:00+09:00");}
const schema=z.object({team:z.string().trim().min(1).max(100),representative:z.string().trim().min(1).max(100),email:z.string().trim().email().max(254),phone:z.string().trim().min(8).max(30).regex(/^[0-9+()\-\s]+$/),group:z.enum(groups),division:z.enum(divisions),players:z.coerce.number().int().min(4).max(20),referee:z.enum(["yes","consult"]),note:z.string().trim().max(500),agreement:z.literal("yes"),website:z.literal("")}).superRefine((v,ctx)=>{if(v.group==="U12"&&v.players<5)ctx.addIssue({code:"custom",path:["players"],message:"U12は5名以上"});if(v.players>(v.group==="U12"?20:16))ctx.addIssue({code:"custom",path:["players"],message:"1ピリオド出場可能な人数を超えています"});});
async function apply(data:FormData){
 "use server";
 if(!open())redirect(path+"?status=closed#entry");
 const checked=schema.safeParse(Object.fromEntries(data));
 if(!checked.success)redirect(path+"?status=invalid#entry");
 const v=checked.data;
 const db=createClient((process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL)!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{persistSession:false,autoRefreshToken:false}});
 const {error}=await db.from("chiba_league_applications").insert({team:v.team,representative:v.representative,email:v.email.toLowerCase(),phone:v.phone,category:v.group,division:v.division,player_count:v.players,referee:v.referee,note:v.note,terms_version:terms,fee_jpy:event.price});
 if(error){if(error.code==="23505")redirect(path+"?status=duplicate#entry");redirect(path+"?status=error#entry");}
 redirect(path+"?status=received#entry");
}
const rules=["登録した全選手が原則として1ピリオド以上出場する（体調不良・負傷等の場合は安全を優先）。","オールコートプレスDFは禁止（ダブルチームを含む）。","指導者は怒号・罵声など、選手を萎縮させる言動を行わない。","相手チームを侮辱するヤジを行わない。","応援者は相手チーム・選手個人に対する暴言や侮辱行為を行わない。"];
export default async function Page({searchParams}:{searchParams:Promise<{status?:string}>}){
 const {status}=await searchParams;const accepting=open();
 const messages:Record<string,string>={received:"申込を受け付けました。参加枠・お支払い方法は主催者の確認後にご案内します。現時点では参加確定・決済完了ではありません。",duplicate:"同一チーム・区分のお申し込みがすでに存在します。変更はお問い合わせください。",invalid:"入力内容をご確認ください。",closed:"現在、新規受付は停止しています。",error:"受付できませんでした。時間をおいて再試行するかお問い合わせください。"};
 const field="mt-1 block w-full rounded border border-neutral-400 bg-white px-3 py-3 text-black";
 return <SiteFrame locale="ja"><main className="bg-[#f6f1e7] text-black">
 <header className="bg-[#ff6500] px-5 py-12"><div className="mx-auto max-w-5xl"><a href="/ja/schedule" className="font-bold underline">← 開催日程</a><div className="mt-5 flex items-center gap-4"><Image src="/rba-logo-original.jpg" width={65} height={90} alt="RBAロゴ"/><p className="font-black tracking-wide">RBA CHIBA × HBC<br/>DEVELOPMENT LEAGUE / PRE-EVENT</p></div><h1 className="my-6 text-[clamp(2.5rem,8vw,5.5rem)] font-black leading-none">全員が出る。<br/>全員が育つ。</h1><p className="border-y-4 border-black py-4 text-2xl font-black">RBA千葉 育成リーグ プレ開催</p><p className="mt-5 text-xl font-black">{event.date}　{event.time}<br/>{event.venue}</p><p className="mt-4 bg-white p-4 text-xl font-black">U12・U10 ／ 1チーム 3,000円</p><p className="mt-4 font-bold">主催：RBA千葉・HBC　監修：Riot Basketball Academy</p><a className="mt-5 inline-block bg-black px-5 py-4 font-black text-white" href="#entry">{accepting?"チーム参加申込へ":"受付状況を見る"} →</a></div></header>
 <section className="mx-auto max-w-5xl px-5 py-10"><h2 className="text-3xl font-black">育成のためのリーグ</h2><p className="mt-4 leading-7">全選手に一定の出場機会を設け、実戦を通じた成長を目指します。勝敗だけでなく、挑戦・判断・協力を大切にします。</p><h2 className="mt-8 text-2xl font-black">開催概要・競技規則</h2><dl className="mt-4 grid gap-2 sm:grid-cols-2">{[["U12","男女各3チーム募集／5対5（想定）／6分×4、間1分・ハーフタイム5分"],["U10","男女各3チーム募集／4対4（想定）／4分×4、間1分・ハーフタイム3分"],["参加費","1チーム3,000円（運営費）。U12とU10の両方に参加する場合は6,000円。男女混合可。"],["競技規則","リーグ戦方式。JBAルールを基礎とし育成目的の特別ルールを適用可。リング3.05m（開催要項記載）。"],["審判","原則帯同審判（ライセンス不問）。難しい場合は申込時に相談。"],["保険","全員スポーツ傷害保険加入。事故・けがは各チームで対応し、主催者も必要な救護・安全対応を行う。"]].map(([k,v])=><div key={k} className="border-2 border-black bg-white p-4"><dt className="font-black">{k}</dt><dd className="mt-2">{v}</dd></div>)}</dl><p className="mt-3 text-sm">混合チームの枠配分、試合順、支払方法などは主催者確認後に案内します。</p><h2 className="mt-8 text-2xl font-black">参加条件</h2><ol className="mt-4 list-decimal space-y-3 pl-6">{rules.map(r=><li key={r}>{r}</li>)}</ol></section>
 <section id="entry" className="mx-auto max-w-3xl px-5 py-10"><h2 className="text-3xl font-black">チーム参加申込</h2>{status&&Object.hasOwn(messages,status)&&<p role="status" className="mt-4 border-2 border-black bg-white p-4">{messages[status]}</p>}{accepting?<form action={apply} className="mt-5 grid gap-4 border-2 border-black bg-white p-5"><p>チーム代表者が1カテゴリーにつき1回お申し込みください。参加枠確認後に支払方法をご案内します。</p><label>チーム名<input required name="team" maxLength={100} className={field}/></label><label>代表者氏名<input required name="representative" maxLength={100} className={field}/></label><label>メールアドレス<input required type="email" name="email" maxLength={254} className={field}/></label><label>電話番号<input required type="tel" name="phone" maxLength={30} className={field}/></label><label>カテゴリー<select required name="group" className={field}>{groups.map(g=><option key={g}>{g}</option>)}</select></label><label>区分<select required name="division" className={field}>{divisions.map(g=><option key={g}>{g}</option>)}</select></label><label>登録選手数<input required type="number" name="players" min={4} max={20} className={field}/></label><label>帯同審判<select name="referee" className={field}><option value="yes">帯同可能</option><option value="consult">相談希望</option></select></label><label>連絡事項（任意・選手個人情報や健康情報は記載しないでください）<textarea name="note" maxLength={500} className={field}/></label><div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off"/></div><label className="flex gap-2"><input required type="checkbox" name="agreement" value="yes"/>参加条件・全員の保険加入・個人情報の取扱いを確認し同意します。</label><p>1チーム 3,000円。送信時の課金はありません。</p><button className="bg-black p-4 font-black text-white" type="submit">参加希望を送信する</button></form>:<p className="mt-5 border-2 border-black bg-white p-5">受付準備中です。正式な参加申込・支払いはまだ開始していません。</p>}<p className="mt-5 flex flex-wrap gap-4"><a className="underline" href="/ja/contact">お問い合わせ</a><a className="underline" href="/ja/policies">参加規約・安全方針</a><a className="underline" href="/ja/privacy">プライバシー</a><a className="underline" href="/ja/cancellation">キャンセル・返金条件</a></p></section>
 </main></SiteFrame>;
}
