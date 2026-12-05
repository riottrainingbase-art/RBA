import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { visibleRegistrationEntries, registrationModeLabels, type EntryMode } from "@/lib/rba-registration-directory";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"RBA公式｜申込・お支払い窓口",description:"クリニック、キャンプ、国際交流、スクール、指導者教育の公式受付窓口。",alternates:{canonical:"https://riotbasketballacademy.com/ja/registration"}};
const sections:{title:string;intro:string;modes:EntryMode[]}[]=[
 {title:"クリニック・キャンプ",intro:"日程・対象・参加費を確認し、各開催ページからお申し込みください。申込とお支払いを一度に行える企画もあります。",modes:["event"]},
 {title:"国際交流・遠征・個別サービス",intro:"参加資格、編成、会場、日程、見積などを確認してから正式申込へ進みます。希望登録だけでは課金されません。",modes:["review"]},
 {title:"体験・開催相談",intro:"まず無料でご相談ください。正式契約前に料金が発生することはありません。",modes:["interest"]},
 {title:"会員・教材・公式ストア",intro:"サービスごとに料金・契約・提供条件をご確認ください。",modes:["membership","support","shop"]},
];
export default function RegistrationPage(){const entries=visibleRegistrationEntries();return <SiteFrame locale="ja"><div className="mx-auto max-w-5xl px-5 py-12">
 <header className="rounded-xl bg-[#121110] p-7 text-white sm:p-12"><p className="text-xs font-bold tracking-widest">RIOT BASKETBALL ACADEMY</p><h1 className="mt-4 text-3xl font-black sm:text-5xl">申込・お支払い</h1><p className="mt-4 leading-7">参加したい活動をお選びください。料金、募集状況、お申し込み・お支払い方法は各開催ページでご案内しています。</p></header>
 <aside className="my-6 rounded-lg border border-slate-300 p-5"><h2 className="text-lg font-bold">すでにお申し込み・お支払い済みの方</h2><p className="mt-2 leading-7">再度お申し込みやお支払いをする必要はありません。確認が必要な方は、活動名と申込確認番号（お持ちの場合）を添えてお問い合わせください。カード番号は送らないでください。</p><a className="mt-3 inline-block font-bold underline" href="https://form.jotform.com/262590542634055">申込・決済の問い合わせ →</a></aside>
 {sections.map(section=><section key={section.title} className="my-10"><h2 className="text-2xl font-black text-[#121110]">{section.title}</h2><p className="mt-2 leading-7">{section.intro}</p><div className="mt-4 grid gap-3 sm:grid-cols-2">{entries.filter(item=>section.modes.includes(item.mode)).map(item=><article key={item.id} className="flex flex-col rounded-lg border border-slate-300 p-5"><h3 className="text-lg font-bold">{item.title}</h3><p className="my-2 flex-1 text-sm leading-6">{item.detail}</p><a className="mt-3 flex min-h-12 items-center justify-center rounded bg-[#A64A12] hover:bg-[#843B0E] px-4 py-3 text-center font-bold text-white" href={item.href}>{registrationModeLabels[item.mode]} →</a></article>)}</div></section>)}
 <p className="leading-7"><a className="font-bold underline" href="/ja/schedule">その他の開催日程</a> ・ <a className="font-bold underline" href="/ja/opportunities">地域・年代から探す</a> ・ <a className="font-bold underline" href="/ja/policies">参加規約・返金条件</a></p>
 </div></SiteFrame>;}
