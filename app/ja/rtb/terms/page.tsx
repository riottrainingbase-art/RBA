import type { Metadata } from "next";
import Link from "next/link";
import { RTBCommerceFrame } from "../commerce-frame";
import { rtbMonthlyPlans, rtbFormatYen } from "../catalog";
import { privateOffer } from "../private-invoice-policy";
import styles from "../commerce.module.css";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:{absolute:"新規契約・お支払いのご案内｜RIOT TRAINING BASE"},robots:{index:false,follow:true}};
export default function Terms(){
 const approved=process.env.RTB_TERMS_APPROVED==="true";
 const startRule=process.env.RTB_APPROVED_SERVICE_START_TEXT?.trim();
 const cancelRule=process.env.RTB_APPROVED_CANCELLATION_TEXT?.trim();
 const ready=approved&&!!startRule&&!!cancelRule;
 return <RTBCommerceFrame><header className={styles.hero}><p className={styles.kicker}>RTB / SERVICE &amp; PAYMENT INFORMATION</p><h1>ご契約・お支払いのご案内</h1><p>既存会員の契約は変更しません。新規サービスの正式な条件は契約前に確認できるようご案内します。</p></header><section className={styles.section}>
 {!ready&&<aside className={styles.notice}><h2>新規オンライン契約は準備中です</h2><p>このページは契約前のご案内です。新しい料金プランの登録・支払いは、受入枠・提供内容・正式な契約条件の確認後に開始します。フォーム送信だけで契約や課金は発生しません。</p></aside>}
 <h2>事業者・お問い合わせ</h2><p>Riot Training Base（RTB）／決済名義：Riot Basketball Academy（RBA）</p><p>仙台市若林区大和町4丁目23-33 栄福興産ビル103（予約制施設）</p><p>受付：<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p><p><Link href="/ja/legal">販売者情報・法定表示のご案内 ↗</Link>　<Link href="/ja/rtb/privacy">個人情報の取扱い ↗</Link></p>
 <h2>単発サービス</h2><div className={styles.rows}>{["sendai-day","move-check","team-check"].map(id=>{const p=privateOffer(id);return p?<article className={styles.row} key={p.id}><div><h3>{p.name}</h3><p>予約日時・実施条件を確認後にご案内</p></div><strong>{rtbFormatYen(p.amount)}（税込）{id==="sendai-day"?"・新規募集準備中":""}</strong></article>:null;})}</div>
 <h2 className={styles.spaced}>月額サービス</h2><p>下記は新規登録用の料金です。契約開始前に実施頻度、提供範囲、月額、次回更新日、解約・休会・振替・返金条件をご案内します。新規申込のみを対象とし、既存契約には適用しません。</p><div className={styles.rows}>{rtbMonthlyPlans.map(p=><article className={styles.row} key={p.id}><div><h3>{p.name}</h3><p>{p.features.join("、")}</p></div><strong>{rtbFormatYen(p.amount)}／月（税込）</strong></article>)}</div>
 <h2 className={styles.spaced}>開始・更新・解約・返金</h2>{ready?<><p>{startRule}</p><p>{cancelRule}</p></>:<><p>単発・月額それぞれの実施開始日、キャンセル・返金、振替・休会、次回請求日前の解約期限は、正式な予約・契約案内で明示します。新規月額契約は条件が確定するまで開始しません。</p><p>既存の予約・会員契約は従来の条件を優先します。</p></>}
 <h2 className={styles.spaced}>安全と個人情報</h2><p>未成年の方は保護者の同意が必要です。運動経験・身体状況に応じて提供内容を確認します。医療診断・治療や特定の成果を保証するものではありません。カード情報は決済事業者の画面で扱い、メールではお預かりしません。</p><p>法令に基づく権利を妨げません。契約・返金・支払いのお問い合わせはRTB受付へご連絡ください。</p><Link className={styles.button} href="/ja/rtb/reserve">予約・申込へ ↗</Link></section></RTBCommerceFrame>;
}
