import type { Metadata } from "next";
import Link from "next/link";
import { RTBCommerceFrame } from "../commerce-frame";
import { rtbMonthlyPlans,rtbFormatYen } from "../catalog";
import { approvedRtbTerms,verifiedRtbCheckout } from "../checkout";
import styles from "../commerce.module.css";
import { PrivateInvoiceList } from "../private-invoice-list";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:{absolute:"お支払い｜RIOT TRAINING BASE"},robots:{index:false,follow:true}};
export default async function Payment({searchParams}:{searchParams:Promise<{plan?:string|string[]}>}){
 const raw=(await searchParams).plan;const plan=typeof raw==="string"?rtbMonthlyPlans.find(p=>p.id===raw):undefined;
 const terms=approvedRtbTerms(),url=plan?await verifiedRtbCheckout(plan):null;
 return <RTBCommerceFrame><header className={styles.hero}><p className={styles.kicker}>PAYMENT / CONTRACT INFORMATION</p><h1>お支払い・契約</h1><p>決済名義はRiot Basketball Academy（RBA）です。RTBのサービス契約・料金はRBAの参加費・会費と区別してご案内します。</p></header><section className={styles.section}>{plan&&url&&terms?<article className={styles.checkout}><h2>{plan.name}</h2><p className={styles.amount}>{rtbFormatYen(plan.amount)}<small> / 月・税込</small></p><dl><dt>支払頻度</dt><dd>初回決済時、その後は毎月自動更新</dd><dt>提供開始</dt><dd>{terms.startRule}</dd><dt>変更・解約・返金</dt><dd>{terms.cancelRule}</dd><dt>提供内容</dt><dd>{plan.features.join("、")}</dd></dl><a href={terms.url}>契約条件・販売者情報を確認 ↗</a><p>お支払い前に決済画面の総額・更新条件をご確認ください。予約枠の確保とは別の契約です。</p><a className={styles.button} href={url}>Stripeの決済画面で契約内容を確認 ↗</a></article>:<><h2>ご予約済み・ご契約済みのお客様</h2><p>MOVE CHECK 90は日時・契約条件の確定後、正式に合意したお支払い方法・期限をご案内します。お支払い済みの方は、もう一度払う必要はありません。その他のサービスはRTBからご案内した支払方法・支払期限をご確認ください。</p><p>月額会員のオンライン決済は、対象プランの正式な受付と決済環境が確認できる場合のみ表示されます。こちらから案内するまでは、カード情報を入力しないでください。</p><Link className={styles.button} href="/ja/rtb/membership">会員プランを確認する ↗</Link></>}<PrivateInvoiceList/><aside className={styles.notice}><h3>予約・決済状況の確認</h3><p>お支払いのあとも、日時はRTBからの確定連絡で決まります。カード情報をメールや問い合わせフォームに記入しないでください。決済状況・領収書・契約変更・解約はRTB受付へご連絡ください。</p><a href="mailto:riot.training.base@gmail.com">お支払いに関するお問い合わせ ↗</a></aside><p><Link href="/ja/rtb/terms">契約・支払条件のご案内 ↗</Link></p><Link href="/ja/rtb/reserve">予約・申込に戻る ↗</Link></section></RTBCommerceFrame>
}
