import Link from "next/link";
import {privateInvoicesForUser} from "./private-invoices";
import {rtbFormatYen} from "./catalog";
import styles from "./commerce.module.css";
const dateFormat=new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
export async function PrivateInvoiceList(){
 const {state,items}=await privateInvoicesForUser();
 return <section className={styles.notice} id="individual-payment"><h2>予約確定後の個別決済</h2>
 <p>仙台体験会、初回評価、チーム指導の個別請求は、実施日時・料金・規約の確認後にご案内します。お手元の正式な支払案内を優先し、二重決済を避けてください。</p>
 {state==="unavailable"?<><p>個別決済のオンライン確認は、登録済みアカウントと決済環境が確認できる場合のみご利用いただけます。</p><Link className={styles.button} href="/ja/rtb/account">予約・会員確認へ</Link></>:items.length===0?<p>オンラインで確認できる個別請求はありません。別途ご案内済みの請求がある場合、再度のお支払いは不要です。</p>:<div className={styles.rows}>{items.map(item=><article key={item.id} className={styles.row}><div><h3>{item.title}</h3><p>受付番号：{item.reference}</p><p>実施日時：{dateFormat.format(new Date(item.serviceAt))}</p><p>支払期限：{dateFormat.format(new Date(item.dueAt*1000))}</p></div><div className={styles.action}><strong>{rtbFormatYen(item.amount)}（税込）</strong>{item.result.status==="open"?<a className={styles.button} href={item.result.url} rel="noreferrer">Stripeでお支払いへ進む ↗</a>:item.result.status==="paid"?<p>Stripe請求書上は支払済みです。再決済不要。正式な入金・返金等の照合は受付で確認します。</p>:<p>決済状況を確認できません。追加で支払わず受付へご相談ください。</p>}</div></article>)}</div>}
 <p>カード番号等はメールで送らないでください。<a href="mailto:riot.training.base@gmail.com">決済・予約のお問い合わせ</a></p></section>;
}
