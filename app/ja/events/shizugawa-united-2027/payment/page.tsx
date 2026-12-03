import type { Metadata } from "next";
import { getShizugawaHostedCheckout } from "@/lib/miyagi-united-payments";
import { SiteFrame } from "@/components/site-frame";
import { miyagiPath } from "@/components/united-miyagi";
import styles from "@/components/united-miyagi.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {title:"RBA UNITED｜申込・お支払い",robots:{index:false,follow:true}};

export default async function Page({searchParams}:{searchParams:Promise<{programme?:string;status?:string}>}){
 const params=await searchParams;
 const choices=(["shizugawa","rizehope"] as const).filter(x=>!params.programme||params.programme===x);
 return <SiteFrame locale="ja"><div className={styles.page}><section className={styles.section}>
   <a href={miyagiPath}>← 企画詳細へ</a>
   <h1>参加希望・お支払いのご案内</h1>
   <p>会員登録やログインは不要です。志津川は申込情報を入力してそのままお支払いいただけます。RIZEHOPEは公式大会ページから申込と前金決済を行えます。</p>
   {params.status==="cancelled"&&<p className={styles.notice}>お支払い画面を閉じました。既に決済済みの場合は再決済不要です。未決済の申込についてはRBAにご連絡ください。</p>}
   {choices.map(programme=>{
     if(programme==="shizugawa"){
       const hosted=getShizugawaHostedCheckout();
       return <article key={programme} className={styles.bridge}><h2>志津川育成合宿</h2>
         <p>2027年2月6日〜7日｜小4〜中3｜募集定員30名（選手1名につき1回）</p>
         <p>早期29,800円（税込）／通常33,000円（税込）。早期価格は2026年12月6日23:59（日本時間）まで。</p>
         <p className={styles.notice}>施設側の了承を得ています（主催者確認）。実技会場名・集合解散などの詳細は個別にご案内します。すでにお支払い済みの方は再決済不要です。主催者都合の中止・受入不可・最終確定前の辞退・最終条件に同意できない場合は、既存の受付条件に従い全額返金します。</p>
         {hosted.open?<><p>現在の参加費：<strong>{hosted.amount.toLocaleString("ja-JP")}円（税込）</strong>／選手1名。Stripe画面で保護者・選手情報を入力してお支払いください。</p><a className={styles.button} href={hosted.url}>{hosted.amount.toLocaleString("ja-JP")}円で申込・決済へ →</a></>:<p>新規受付は終了しました。</p>}
       </article>;
     }
     return <article key={programme} className={styles.bridge}><h2>RIZEHOPE JAPAN 2027</h2><p>国内チーム・東北の小学6年生個人参加・海外チームは、公式募集ページで対象条件と前金・正式承認後の残金をご確認ください。国内チーム・個人参加は申込時に前金を決済できます。正式出場は審査後にご案内します。</p><a className={styles.button} href="/ja/international/rizehope-japan-2027">公式参加申込・決済のご案内 →</a></article>;
   })}
   {!choices.length&&<a href={miyagiPath+"/payment"}>企画を選び直す</a>}
   <p><a href="/ja/legal">特商法表記</a>　<a href="/ja/privacy">プライバシーポリシー</a>　<a href="/ja/policies#cancellation">参加規約</a>　<a href="mailto:riot.training.base@gmail.com">RBAへのご相談</a></p>
 </section></div></SiteFrame>;
}
