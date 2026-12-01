import type { Metadata } from "next";
import Link from "next/link";
import { RTBCommerceFrame } from "../commerce-frame";
import { rtbForms, rtbMonthlyPlans, rtbFormatYen } from "../catalog";
import { approvedRtbTerms, verifiedRtbCheckout } from "../checkout";
import styles from "../commerce.module.css";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:{absolute:"メンバーシップ｜RIOT TRAINING BASE"},alternates:{canonical:"https://riotbasketballacademy.com/ja/rtb/membership"}};
export default async function Membership(){const terms=approvedRtbTerms();const urls=await Promise.all(rtbMonthlyPlans.map(verifiedRtbCheckout));return <RTBCommerceFrame><header className={styles.hero}><p className={styles.kicker}>MEMBERSHIP / CONTINUOUS DEVELOPMENT</p><h1>継続的な身体づくり。</h1><p>指導者との定期的な確認と、運動を継続する環境を大切にします。</p></header><section className={styles.section}><h2>月額プラン</h2><div className={styles.plans}>{rtbMonthlyPlans.map((plan,i)=><article key={plan.id}><p className={styles.kicker}>{urls[i]?"受付中":"先行案内"}</p><h3>{plan.name}</h3><p className={styles.amount}>{rtbFormatYen(plan.amount)}<small> / 月・税込{urls[i]?"":"（予定）"}</small></p><ul>{plan.features.map(f=><li key={f}>{f}</li>)}</ul>{urls[i]&&terms?<><p>月額自動更新。{terms.startRule}</p><p>{terms.cancelRule}</p><a href={terms.url}>契約条件を確認 ↗</a><Link className={styles.button} href={"/ja/rtb/payment?plan="+plan.id}>支払条件を確認して進む ↗</Link></>:<><p>現在は先行登録のみ。正式な提供内容・料金・開始時期をご案内するまで契約・課金は発生しません。</p><a className={styles.button} href={rtbForms.member}>先行案内に登録する ↗</a></>}</article>)}</div><aside className={styles.notice}><h3>既存会員の方へ</h3><p>既存の契約・課金・予約条件は変更しません。現在ご利用中の方は重複登録せず、変更や休会の希望を受付窓口へご相談ください。RBAのMY HOME COURT・D-HUBとは別のサービスです。</p><a href="mailto:riot.training.base@gmail.com">会員サポートへ連絡 ↗</a></aside></section></RTBCommerceFrame>}
