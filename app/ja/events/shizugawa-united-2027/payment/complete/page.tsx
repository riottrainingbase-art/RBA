import {SiteFrame} from "@/components/site-frame";
import styles from "@/components/united-miyagi.module.css";

export default function Page(){return <SiteFrame locale="ja"><div className={styles.page}><section className={styles.section}><h1>お支払い手続きありがとうございます</h1><p>Stripeで入金と参加情報を確認したのち、会場・受入条件の最終照合を経てRBAから正式受付をご案内します。決済だけでは参加枠の最終確定にはなりません。</p><p>決済控えをご確認ください。メールが届かなくても、二重決済はせず <a href="mailto:riot.training.base@gmail.com">RBA</a> へお問い合わせください。</p></section></div></SiteFrame>;}
