import type {Metadata} from "next";
import {SiteFrame} from "@/components/site-frame";
import {isRegistrationEntryVisible} from "@/lib/rba-registration-directory";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"BACKBONE CHIBA 2027 ROUND 1｜参加希望受付",description:"2027年2月21日、千葉・神崎。育成クリニックと3×3。無料参加希望受付。"};
export default function Page(){const open=isRegistrationEntryVisible("backbone");return <SiteFrame locale="ja"><div className="mx-auto max-w-4xl px-5 py-10">
<header className="rounded-xl bg-[#10233f] p-8 text-white"><p className="text-xs font-bold tracking-widest">RBA × HBC WOLVES</p><h1 className="mt-4 text-4xl font-black">BACKBONE CHIBA<br/>2027 ROUND 1</h1><p className="mt-4 text-lg font-bold">2月21日（日）9:00〜16:00</p><p className="mt-2">千葉県神崎町・小1〜中3の男女・個人参加</p></header>
<section className="my-8"><h2 className="text-2xl font-black">学んだことを、ゲームの中で。</h2><p className="mt-3 leading-7">午前は育成クリニック、午後は3×3。全員に出場機会があります。主催：HBC Wolves／指導・監修：Riot Basketball Academy。</p></section>
<section className="rounded-lg border border-slate-300 p-6"><h2 className="text-xl font-black">参加希望受付</h2><p className="mt-3 leading-7">参加費6,600円（税込）・定員60名は前回基準の予定です。正式料金・定員・参加条件は承認後にご案内します。希望登録は無料で、参加確約・決済ではありません。</p>{open?<a className="mt-5 inline-flex min-h-12 items-center rounded bg-[#10233f] px-5 py-3 font-bold text-white" href="https://form.jotform.com/263337712679063">保護者から無料参加希望を登録する →</a>:<p className="mt-4 font-bold">新規希望受付の案内は終了しました。</p>}<p className="mt-4 text-sm">既に申し込んだ方は再登録不要です。<a className="underline" href="/ja/registration">RBA公式受付窓口へ</a></p></section>
</div></SiteFrame>;}
