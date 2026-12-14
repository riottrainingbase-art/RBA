import type { Metadata } from "next";
import Image from "next/image";
import {SiteFrame,localePath} from "./site-frame";
import {cancellationCopy,type CancellationLocale} from "@/lib/cancellation-locales";
import styles from "../app/ja/support/support.module.css";
type Locale=Exclude<CancellationLocale,"ms">;
const base="https://riotbasketballacademy.com";
export const cancellationLanguages={en:base+"/cancellation",ja:base+"/ja/cancellation","zh-Hant-TW":base+"/zh-tw/cancellation",ko:base+"/ko/cancellation",ms:base+"/ms/cancellation","x-default":base+"/cancellation"};
export function cancellationMetadata(locale:Locale):Metadata{
 const c=cancellationCopy[locale];return {title:c.title+" | RBA",description:c.intro,alternates:{canonical:base+localePath(locale,"cancellation"),languages:cancellationLanguages}};
}
export function LocalizedCancellation({locale}:{locale:Locale}){
 const c=cancellationCopy[locale];return <SiteFrame locale={locale} languagePage="cancellation"><article className={styles.page}><section className={styles.section}><div className={styles.documentBrand}><Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={48} height={67}/><div><strong>Riot Basketball Academy</strong><span>{c.audience}</span></div></div><h1>{c.title}</h1><p>{c.intro}</p>{c.sections.map(([title,body])=><section key={title}><h2 style={{fontSize:23}}>{title}</h2><p>{body}</p></section>)}<h2 style={{fontSize:23}}>{c.contact}</h2><p>{c.contactBody} <a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p><p className={styles.small}>{c.legal}</p><a href={localePath(locale,"policies")}>{c.policies} →</a></section></article></SiteFrame>;
}
