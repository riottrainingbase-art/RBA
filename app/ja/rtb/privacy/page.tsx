import type { Metadata } from "next";
import { RTBCommerceFrame } from "../commerce-frame";
import styles from "../commerce.module.css";
export const metadata:Metadata={title:{absolute:"申込時の個人情報の取扱い｜RIOT TRAINING BASE"},alternates:{canonical:"https://riotbasketballacademy.com/ja/rtb/privacy"}};
export default function Privacy(){return <RTBCommerceFrame><header className={styles.hero}><p className={styles.kicker}>PRIVACY / RTB</p><h1>申込時の個人情報の取扱い</h1></header><section className={styles.section}><h2>申込・相談に必要な情報</h2><p>連絡先、希望日時、運動目的など、各フォームで求める情報は、RTBへの申込・相談、連絡、指導の安全確認に必要な範囲で入力してください。未成年の申込は保護者が確認してください。</p><p>RTBのフォームは外部フォームサービスJotformを使用します。カード番号や医療記録の画像などは一般問い合わせ欄に記載しないでください。決済時のカード情報は決済事業者の画面で取り扱います。</p><h2>お問い合わせ</h2><p>情報の利用目的・訂正・削除・連絡停止などについては、RTB窓口へお問い合わせください。RBAの活動申込とは別の窓口です。</p><a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></section></RTBCommerceFrame>}
