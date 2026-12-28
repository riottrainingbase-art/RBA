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
   <p>会員登録やログインは不要です。2月6日〜7日の志津川育成合宿は会場申請を見送ったため、新規申込・決済は受け付けていません。RIZEHOPEは参加区分により受付条件が異なります。個人の希望登録は無料で、条件確認前の支払いは不要です。</p>
   {params.status==="cancelled"&&<p className={styles.notice}>お支払い画面を閉じました。未決済の申込についてはRBAにご連絡ください。</p>}
   {choices.map(programme=>{
     if(programme==="shizugawa"){
       const hosted=getShizugawaHostedCheckout();
       return <article key={programme} className={styles.bridge}><h2>志津川育成合宿</h2>
         <p>旧開催案：2027年2月6日〜7日｜小4〜中3｜定員30名（新規受付停止）</p>
         <p>旧案の参加費：早割29,800円（税込）／通常33,000円（税込）。現在はお支払いできません。</p>
         <p className={styles.notice}>2月の志津川施設申請は見送りました。代替日程・会場は未確定です。お支払い済みの方は再決済不要です。既存のお申し込み・お支払いについてはRBAから個別にご案内します。主催者都合の中止・受入不可・最終確定前の辞退・最終条件に同意できない場合は、既存の受付条件に従い全額返金します。</p>
         {hosted.open?<><p>現在の参加費：<strong>{hosted.amount.toLocaleString("ja-JP")}円（税込）</strong>／選手1名。Stripe画面で保護者・選手情報を入力してお支払いください。</p><a className={styles.button} href={hosted.url}>{hosted.amount.toLocaleString("ja-JP")}円で申込・決済へ →</a></>:<p>新規受付は終了しました。</p>}
       </article>;
     }
     return <article key={programme} className={styles.bridge}><h2>RIZEHOPE JAPAN 2027</h2><p>国内チームは総額66,000円・前金33,000円、審査後に正式出場をご案内します。東北の小学6年生の個人参加は希望登録が無料で、資格・編成・規約の確認と保護者の書面同意後に個別の前金案内を行います。海外チームは料金・条件の書面合意前に支払いは不要です。</p><a className={styles.button} href="/ja/international/rizehope-japan-2027">公式の参加区分・受付条件を確認する →</a></article>;
   })}
   {!choices.length&&<a href={miyagiPath+"/payment"}>企画を選び直す</a>}
   <p><a href="/ja/legal">特商法表記</a>　<a href="/ja/privacy">プライバシーポリシー</a>　<a href="/ja/policies#cancellation">参加規約</a>　<a href="mailto:riot.training.base@gmail.com">RBAへのご相談</a></p>
 </section></div></SiteFrame>;
}
