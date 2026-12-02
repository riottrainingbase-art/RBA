import type { Metadata } from "next";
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
   <p>会員登録やログインは不要です。志津川は会場調整中のため無料参加意向受付、RIZEHOPEは条件確認後の個別案内です。</p>
   {params.status==="cancelled"&&<p className={styles.notice}>お支払い画面を閉じました。既に決済済みの場合は再決済不要です。未決済の申込についてはRBAにご連絡ください。</p>}
   {choices.map(programme=>{
     if(programme==="shizugawa"){
       return <article key={programme} className={styles.bridge}><h2>志津川育成合宿</h2>
         <p>2027年2月6日〜7日｜小4〜中3｜募集定員30名（選手1名につき1回）</p>
         <p>早期29,800円（税込）／通常33,000円（税込）。早期価格は2026年12月6日23:59（日本時間）まで。</p>
         <p className={styles.notice}>会場・受入条件が確定するまで新規決済は案内しません。無料の参加意向登録をご利用ください。すでにお支払い済みの方は再決済不要です。主催者都合の中止・受入不可・最終確定前の辞退・最終条件に同意できない場合は、既存の受付条件に従い全額返金します。</p>
         <a className={styles.button} href="https://form.jotform.com/263298832487069">無料参加意向登録へ →</a>
       </article>;
     }
     return <article key={programme} className={styles.bridge}><h2>RIZEHOPE JAPAN 2027</h2><p>国内チーム・東北の小学6年生個人参加・海外チームは、公式募集ページで対象条件と前金・正式承認後の残金をご確認ください。決済は申込・条件確認後の個別案内です。</p><a className={styles.button} href="/ja/international/rizehope-japan-2027">公式参加申込・決済のご案内 →</a></article>;
   })}
   {!choices.length&&<a href={miyagiPath+"/payment"}>企画を選び直す</a>}
   <p><a href="/ja/legal">特商法表記</a>　<a href="/ja/privacy">プライバシーポリシー</a>　<a href="/ja/policies#cancellation">参加規約</a>　<a href="mailto:riot.training.base@gmail.com">RBAへのご相談</a></p>
 </section></div></SiteFrame>;
}
