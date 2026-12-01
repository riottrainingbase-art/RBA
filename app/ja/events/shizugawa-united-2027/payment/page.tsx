import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { getShizugawaHostedCheckout } from "@/lib/miyagi-united-payments";
import { miyagiPath } from "@/components/united-miyagi";
import styles from "@/components/united-miyagi.module.css";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"東北育成合宿・RIZEHOPE｜公式受付",robots:{index:false,follow:true}};
export default async function Page({searchParams}:{searchParams:Promise<{programme?:string;status?:string}>}){
 const params=await searchParams;
 const showCamp=!params.programme||params.programme==="shizugawa";
 const showRizehope=!params.programme||params.programme==="rizehope";
 const hosted=getShizugawaHostedCheckout();
 return <SiteFrame locale="ja"><div className={styles.page}><section className={styles.section}>
 <a href={miyagiPath}>← 企画詳細へ</a><h1>申込・お支払い</h1><p>企画ごとに正式受付の条件が異なります。既に申込・決済済みの方は再手続き不要です。</p>
 {params.status==="cancelled"&&<p className={styles.notice}>決済画面を閉じました。支払状況が不明の場合はRBAにお問い合わせください。</p>}
 {showCamp&&<article className={styles.bridge}><h2>東北育成合宿</h2><p>2月6・7日／小4〜中3。通常33,000円、早期29,800円（税込、12月6日23:59まで）。正式申込は全額前払いです。</p>{hosted.open?<><p>現在の参加費：{hosted.amount.toLocaleString("ja-JP")}円。<a href="/ja/policies">参加条件・取消規定</a>を確認してください。入金照合後に正式受付をご案内します。</p><p>RBAの都合で中止する場合は、対象となる参加費を全額返金するか、希望に応じて別企画への振替をご案内します。</p><a className={styles.button} href={hosted.url}>{hosted.amount.toLocaleString("ja-JP")}円でStripe申込・決済へ</a></>:<><p className={styles.notice}>会場・受入条件・正式受付を確認中です。無料希望登録のみでは早割・参加枠は保証されません。</p><a className={styles.button} href="https://form.jotform.com/263298832487069">無料参加希望を登録する</a></>}</article>}
 {showRizehope&&<article className={styles.bridge}><h2>RIZEHOPE JAPAN 2027</h2><p>東北の小学6年生・定員12名。通常総額24,800円／前金12,400円。12月6日23:59までの早期価格は総額22,000円／前金11,000円（すべて税込）。</p><p>編成・出場資格・定員・規約の確認後に個別の前金案内をお送りします。希望登録は無料で、参加確約ではありません。</p><a className={styles.button} href="/ja/international/rizehope-japan-2027#individual">個人参加の条件・希望登録へ</a></article>}
 {!showCamp&&!showRizehope&&<a href={miyagiPath+"/payment"}>企画を選び直す</a>}
 <p><a href="/ja/policies">規約・返金方針</a>　<a href="/ja/privacy">プライバシー</a>　<a href="mailto:riot.training.base@gmail.com">RBAへのご相談</a></p>
 </section></div></SiteFrame>;
}
