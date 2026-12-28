import type { Metadata } from "next";
import {SiteFrame} from "./site-frame";
import {MalayPublicSite} from "./malay-public-site";
import {dhubPublicCopy,type DHubPublicLocale} from "@/lib/dhub-public-locales";
import styles from "@/components/event-registration.module.css";
type Kind="coaches"|"players";
const base="https://riotbasketballacademy.com";
const programme=(k:Kind)=>k==="coaches"?"COACH LAB":"PLAYERS";
const route=(l:string,k:Kind)=>(l==="en"?"":"/"+l)+"/d-hub/"+k;
export const dhubPublicLanguages=(k:Kind)=>({en:base+route("en",k),ja:base+route("ja",k),"zh-Hant-TW":base+route("zh-tw",k),"zh-Hans-CN":base+route("zh-cn",k),ko:base+route("ko",k),ms:base+route("ms",k),"x-default":base+route("en",k)});
export function dhubPublicMetadata(l:DHubPublicLocale,k:Kind):Metadata{const c=dhubPublicCopy[l],p=k==="coaches"?c.coach:c.player;return {title:"D-HUB "+programme(k)+" | RBA",description:p.intro,alternates:{canonical:base+route(l,k),languages:dhubPublicLanguages(k)}}}
function Cards({items}:{items:readonly (readonly [string,string])[]}){return <div className={styles.grid}>{items.map(([h,b])=><article className={styles.panel} key={h}><h3>{h}</h3><p>{b}</p></article>)}</div>}
function Programme({locale,kind}:{locale:DHubPublicLocale;kind:Kind}){
 const {coach,player,labels:l}=dhubPublicCopy[locale];const isCoach=kind==="coaches";const p=isCoach?coach:player;
 const member=isCoach?"/ja/d-hub/coaches/member":"/d-hub/players/member";
 const verify="/d-hub/access-request?program="+(isCoach?"coach_lab":"players");
 const form=isCoach?"https://form.jotform.com/262498803883068":"https://form.jotform.com/262501513246044";
 const contact=locale==="en"?"/contact":"/"+locale+"/contact";
 const safe=({en:"Check court safety, space, numbers and load. Stop if there is pain or excessive fatigue. These are original RBA examples, not guest-instructor materials; extra training is not compulsory.","zh-tw":"請確認場地安全、空間、人數及負荷。若有疼痛或過度疲勞應停止。這是RBA原創練習範例，並非客座講師教材，也不要求額外訓練。","zh-cn":"请确认场地安全、空间、人数及负荷。若有疼痛或过度疲劳应停止。这是RBA原创练习范例，并非客座讲师教材，也不要求额外训练。",ko:"코트 안전, 공간, 인원 및 부하를 확인하고 통증이나 지나친 피로가 있으면 중단하세요. RBA 자체 실천 예시이며 초청 강사의 자료가 아닙니다. 추가 훈련을 의무화하지 않습니다.",ms:"Semak keselamatan gelanggang, ruang, bilangan pemain dan beban. Hentikan jika sakit atau terlalu letih. Contoh ini ialah bahan asal RBA, bukan bahan pengajar jemputan; latihan tambahan tidak diwajibkan."})[locale];
 const memberLanguage=isCoach?"日本語":"English";
 return <div className={styles.event}><header className={styles.hero}><p className={styles.kicker}>RIOT BASKETBALL ACADEMY / D-HUB {programme(kind)}</p><h1>{p.title}</h1><p className={styles.meta}>{p.intro}</p><p className={styles.meta}><strong>{l.fee}</strong></p><a className={styles.primary} href={form}>{isCoach?l.join:l.guardian}</a><a className={styles.secondary} href={member}>{l.member} ({memberLanguage})</a><a className={styles.secondary} href={verify}>{l.verify} (English)</a><p>{isCoach?l.noPay:l.playerPay}</p><p>{l.language}</p></header>
 {isCoach?<><section className={styles.section}><h2>{coach.benefitsTitle}</h2><Cards items={coach.benefits}/></section>
 <section className={styles.section}><h2>{l.curriculum}</h2><div className={styles.grid}>{coach.modules.map((v,i)=><div className={styles.panel} key={v}><p className={styles.kicker}>MODULE {String(i+1).padStart(2,"0")}</p><h3>{v}</h3></div>)}</div></section>
 <section className={styles.section}><h2>{l.month}</h2><Cards items={coach.month}/></section>
 <section id="free-sample" className={styles.section}><p className={styles.kicker}>FREE PRACTICE / RBA ORIGINAL</p><h2>{coach.sampleTitle}</h2><Cards items={coach.sample}/><p>{coach.sample2}</p><p className={styles.note}>{safe}</p></section>
 <section className={styles.section}><h2>{l.faculty}</h2><p>{coach.faculty}</p><a className={styles.secondary} href="/events/torsten-loibl-online-clinic">{l.clinic} (English)</a><h2>{l.evidence}</h2><p>{coach.evidence}</p><a className={styles.secondary} href="https://about.fiba.basketball/en/wabc-documents">{l.official} (English)</a></section>
 <section className={styles.section}><h2>{l.network}</h2><p>{coach.network}</p><a className={styles.secondary} href={contact}>{l.contact}</a></section>
 <section className={styles.section}><h2>{l.premium}</h2><p>{coach.premium}</p></section><section className={styles.section}><h2>{l.faq}</h2>{coach.faq.map(([h,b])=><details key={h}><summary>{h}</summary><p>{b}</p></details>)}</section></>:<>
 <section className={styles.section}><h2>{player.benefitsTitle}</h2><div className={styles.grid}>{player.benefits.map((v,i)=><article className={styles.panel} key={v}><p className={styles.kicker}>{String(i+1).padStart(2,"0")}</p><h3>{v}</h3></article>)}</div></section>
 <section className={styles.section}><h2>{l.cycle}</h2><ol>{player.cycle.map(v=><li key={v}>{v}</li>)}</ol></section>
 <section id="free-sample" className={styles.section}><p className={styles.kicker}>FREE PLAYER PRACTICE / ONE WEEK</p><h2>{player.sampleTitle}</h2><Cards items={player.sample}/><p className={styles.note}>{player.safety}</p></section>
 <section className={styles.section}><h2>{l.gream}</h2><p>{player.gream}</p><a className={styles.secondary} href={verify}>{l.verify} (English)</a></section><section className={styles.section}><h2>{l.approach}</h2><p>{player.approach}</p></section></>}
 <section className={styles.section}><p className={styles.note}>{isCoach?l.noPay:l.playerPay}</p><a className={styles.primary} href={form}>{isCoach?l.join:l.guardian}</a><a className={styles.secondary} href={contact}>{l.contact}</a><a className={styles.secondary} href={route("ja",kind)} hrefLang="ja">{l.jp}</a></section></div>;
}
export function LocalizedDHubPublic({locale,kind}:{locale:DHubPublicLocale;kind:Kind}){if(locale==="ms"){const c=dhubPublicCopy.ms,p=kind==="coaches"?c.coach:c.player;return <MalayPublicSite page={"d-hub/"+kind} override={{title:p.title,eyebrow:"D-HUB "+programme(kind),intro:p.intro,primary:{label:c.labels.contact,href:"/ms/contact"},sections:[]}}><Programme locale={locale} kind={kind}/></MalayPublicSite>;}return <SiteFrame locale={locale} languagePage={kind==="coaches"?"d-hub/coaches":"d-hub/players"}><Programme locale={locale} kind={kind}/></SiteFrame>}
