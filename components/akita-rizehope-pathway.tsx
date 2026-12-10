import styles from "@/components/event-registration.module.css";
import {registrationOpen} from "@/lib/rizehope-public-register";

const interest = "https://form.jotform.com/263243952545057";
const event = "/ja/international/rizehope-japan-2027";
const sponsor = "https://form.jotform.com/263222129730046";
function currentOpen(now = Date.now()) { return registrationOpen(now); }

export function AkitaRizehopePathway({ compact = false, now = Date.now() }: { compact?: boolean; now?: number }) {
  const open = currentOpen(now);
  if (!open) return null;
  return <section id="akita-rizehope" className={styles.section} lang="ja" aria-labelledby="akita-rizehope-title">
    <div className={styles.panel}>
      <p className={styles.kicker}>RBA UNITED / AKITA TO RIZEHOPE</p>
      <h2 id="akita-rizehope-title">秋田から、次のコートへ。今のチームのまま、一人から挑戦。</h2>
      <p>2027年2月27日（土）・28日（日）｜宮城県柴田町総合体育館。東北在住の小学6年生を対象としたRBA UNITED個人参加を計画しています。所属チームを移籍する必要はありません。保護者と一緒に無料で参加希望を登録してください。</p>
      <div className={styles.total}><span>RIZEHOPE個人参加費・通常（税込）</span><strong>24,800円</strong></div>
      <p>無料希望登録 → 資格・編成・規約確認 → 保護者の書面同意後に前金12,400円を個別案内 → 正式承認後に残金12,400円。交通・宿泊費は別途。定員は12名を計画し、希望登録や前金だけでは出場を保証しません。</p>
      <a className={styles.primary} href={interest} target="_blank" rel="noopener noreferrer">保護者の方｜無料参加希望を登録</a>
      <p className={styles.small}>すでに登録・決済済みの方は再登録・再決済不要。所属先・学校・地元大会の日程を優先し、無理のない参加を検討してください。</p>
      {!compact && <>
        <h3>秋田育成キャンプから試合へ</h3>
        <p>秋田で小4〜中3の育成キャンプを企画検討中です。日程・会場・指導者・安全体制・費用は確定後に案内します。現在はキャンプの正式募集・決済を行っていません。</p>
        <p>キャンプでは判断・少人数ゲーム・振り返りを学び、対象となる小学6年生は希望に応じてRIZEHOPEへの挑戦を検討できます。キャンプ参加は大会の出場条件ではなく、RIZEHOPEだけの参加希望登録も可能です。中学生等には別の対象企画をご案内します。</p>
        <h3>地域企業と子どもの挑戦を支える</h3>
        <p>秋田の子どもたちの育成・交流機会を支える企業、物品・サービス協力を募集します。協賛金の使途、権益、費用負担の軽減方法は契約と実入金、運営条件の確定後に決定します。参加費の割引・補助金・送迎は現時点で保証しません。</p>
        <a className={styles.secondary} href={sponsor} target="_blank" rel="noopener noreferrer">企業・地域協力の無料相談</a>
      </>}
      <a className={styles.secondary} href={event+"#individual"}>大会の正式条件・返金規定を見る</a>
    </div>
  </section>;
}
