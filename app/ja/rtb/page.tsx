import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";

export const metadata: Metadata = {title:"Riot Training Base｜仙台のS&C・トレーニング相談",alternates:{canonical:"https://riotbasketballacademy.com/ja/rtb"}};
const services=[
 {title:"個人・月額トレーニング相談",body:"競技者、一般の方、運動を再開したい方。見学と15分無料相談から、目標と利用方法を整理します。",url:"https://form.jotform.com/262724288973067",cta:"見学・15分無料相談"},
 {title:"チームS&C・施設利用相談",body:"クラブ、学校、競技団体の身体づくりやコンディショニング。施設利用、指導・時間枠は個別に確認します。",url:"https://form.jotform.com/262771319888069",cta:"チーム向け無料相談"},
 {title:"法人・組織向け",body:"従業員の運動・健康づくり、福利厚生を対象とする支援。人数・目的・実施条件からご提案します。",url:"https://form.jotform.com/262771366417059",cta:"法人向け無料相談"},
] as const;
export default function RTBPage(){return <SiteFrame locale="ja"><main id="main-content" className="mx-auto max-w-5xl px-5 py-12"><p className="text-xs font-black tracking-widest">RIOT TRAINING BASE / SENDAI</p><h1 className="mt-3 text-4xl font-black">身体づくりを、次の成長へ。</h1><p className="mt-4 text-lg leading-8">仙台市のRiot Training Base。選手・地域・チームのストレングス＆コンディショニングをサポートします。</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{services.map(s=><article key={s.title} className="border border-neutral-300 p-6"><h2 className="text-xl font-bold">{s.title}</h2><p className="mt-3 leading-7">{s.body}</p><a className="mt-5 inline-block bg-neutral-900 px-5 py-3 font-bold text-white" href={s.url} target="_blank" rel="noopener noreferrer">{s.cta} ↗</a></article>)}</div><p className="mt-8 leading-7">相談送信は無料です。利用日時、正式な料金、契約・キャンセル条件は確認後に個別でご案内します。相談だけで予約や決済は成立しません。</p><p className="mt-4"><a className="underline" href="/ja/start">RBA・RTBの活動一覧へ</a></p></main></SiteFrame>;}
