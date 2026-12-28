import styles from "./registration-visual.module.css";
import { paymentHelpCopy, getPaymentJourney } from "@/lib/payment-help";
import { RegistrationJourney } from "@/components/payment-help";
import {paymentQuickKinds,paymentQuickEntries} from "@/lib/rba-registration-directory";
import {aichiFee} from "@/lib/aichi-clinic-2027";
import {getShizugawaHostedCheckout} from "@/lib/miyagi-united-payments";
import {registrationTranslations,malayRegistrationTranslations} from "@/lib/registration-translations";
type Locale="ja"|"en"|"zh-tw"|"zh-cn"|"ko"|"ms";
const copy={
 ja:{title:"参加したい企画からお支払いへ",heading:["申込と決済を一度で","参加プランを選ぶ","申込・条件確認後に個別決済"],body:["対象・金額・規約を確認して、既存の申込・決済画面へ。会員登録や別フォームは不要です。","参加日・料金と受付方法を公式ページで確認し、指定された手順でお申し込みください。","無料の希望登録や正式申込後、条件・空き枠の確認を経て専用の支払い案内を使用します。"],cta:["申込・決済へ","プラン・申込へ","申込・個別決済の案内へ"],fee:"税込・1名",lang:"",note:"すでにお申し込みの方は、届いた案内をご確認ください。支払済み、またはお支払い状況が分からない場合は、再決済をせずにお問い合わせください。"},
 en:{title:"Choose your programme and payment route",heading:["Combined registration and payment","Choose a participation plan","Individual payment after application or review"],body:["Check eligibility, fees and terms, then use the existing registration and checkout. No membership or separate form is required.","Choose dates and plan on the official page and follow the published application instructions.","Use the dedicated payment instructions after the required application, eligibility and availability checks."],cta:["Register & pay","Choose plan & apply","Application & individual payment"],fee:"tax included / player",lang:"Official details in Japanese",note:"Already registered, paid or received a dedicated payment link? Use your existing instructions instead of starting again."},
 "zh-tw":{title:"選擇活動及付款方式",heading:["報名與付款一次完成","選擇參加方案","報名及確認條件後個別付款"],body:["確認資格、費用與規定後，使用既有報名付款入口。無須加入會員或另填表單。","請至官方頁面選擇日期及方案，依指定流程報名。","依規定完成報名、資格及名額確認後，使用專屬付款通知。"],cta:["報名及付款","選擇方案及報名","報名及個別付款指南"],fee:"含稅／每位球員",lang:"官方詳情（日文）",note:"已報名、付款或收到專屬付款通知者，請使用原有通知，無須重新辦理。"},
 "zh-cn":{title:"选择活动及付款方式",heading:["报名与付款一次完成","选择参加方案","报名及确认条件后个别付款"],body:["确认资格、费用与规定后，使用既有报名付款入口。无须加入会员或另填表单。","请至官方页面选择日期及方案，依指定流程报名。","依规定完成报名、资格及名额确认后，使用专属付款通知。"],cta:["报名及付款","选择方案及报名","报名及个别付款指南"],fee:"含税／每位球员",lang:"官方详情（日文）",note:"已报名、付款或收到专属付款通知者，请使用原有通知，无须重新办理。"},
 ko:{title:"프로그램 및 결제 방법 선택",heading:["신청과 결제를 한 번에","참가 옵션 선택","신청·심사 후 개별 결제"],body:["자격·비용·규정을 확인한 뒤 기존 신청·결제 화면을 이용하세요. 회원 가입이나 별도 신청서가 필요하지 않습니다.","공식 페이지에서 날짜·옵션을 선택하고 지정 절차에 따라 신청하세요.","신청·자격·정원 확인 후 안내된 전용 결제 방법을 이용하세요."],cta:["신청 및 결제","옵션 선택 및 신청","신청·개별 결제 안내"],fee:"세금 포함 / 선수 1인",lang:"공식 상세 안내(일본어)",note:"이미 신청·결제했거나 전용 결제 안내를 받았다면 기존 안내를 이용하세요. 다시 신청하거나 결제하지 마세요."},
 ms:{title:"Pilih program dan kaedah bayaran",heading:["Pendaftaran dan bayaran sekali gus","Pilih pelan penyertaan","Bayaran individu selepas permohonan atau semakan"],body:["Semak kelayakan, yuran dan syarat, kemudian gunakan pendaftaran dan bayaran sedia ada. Tiada keahlian atau borang berasingan diperlukan.","Pilih tarikh dan pelan pada halaman rasmi, kemudian ikuti proses permohonan yang ditetapkan.","Gunakan arahan bayaran khusus selepas permohonan dan semakan kelayakan serta kekosongan."],cta:["Daftar dan bayar","Pilih pelan dan mohon","Permohonan dan bayaran individu"],fee:"termasuk cukai / pemain",lang:"Maklumat rasmi (bahasa Jepun)",note:"Jika sudah mendaftar, membayar atau menerima pautan khusus, gunakan arahan sedia ada; jangan ulang proses."}
} as const;
export function PaymentQuickStart({locale,now}:{locale:Locale;now:number}){
 // Non-Japanese locales: only international programmes keep a quick payment
 // card. Japan-resident entries (Miyako, Shinshun S&C, Saga, Aichi, Shizugawa,
 // BACKBONE, Nago) and their domestic JPY amounts are ja-only.
 const internationalQuickIds=new Set(["okinawa","chiba","rizehope"]);
 const rows=paymentQuickEntries(now).filter(item=>locale==="ja"||internationalQuickIds.has(item.id)),c=copy[locale];
 return <section id="pay-entry" aria-labelledby="pay-entry-title" className="my-6 scroll-mt-24"><h2 id="pay-entry-title" className="text-2xl font-black">{c.title}</h2><RegistrationJourney locale={locale}/><p className="mt-2 text-sm leading-6">{c.note}</p><a className={styles.helpAction} href="#payment-help">{paymentHelpCopy[locale].title} →</a>
 {paymentQuickKinds.map((kind,index)=>{const entries=rows.filter(x=>x.kind===kind);return entries.length?<section key={kind} className={styles.quickGroup} data-route-kind={kind}><div className={styles.groupHeading}><h3 className="text-lg font-bold">{c.heading[index]}</h3><p className="mt-1 text-sm leading-6">{c.body[index]}</p></div><div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{entries.map(item=>{
 const translated=locale==="ja"?null:locale==="ms"?malayRegistrationTranslations[item.id as keyof typeof malayRegistrationTranslations]:registrationTranslations[item.id as keyof typeof registrationTranslations]?.[locale==="en"?0:locale==="zh-tw"?1:2];
 const price=item.id==="shizugawa"?getShizugawaHostedCheckout(new Date(now)).amount:null;
 const aichi=item.id==="aichi"?[aichiFee("half",now),aichiFee("full",now)]:null;
 return <article key={item.id} data-payment-kind={kind} data-programme-id={item.id} className={styles.card}><h4 className={styles.cardTitle}>{translated?.[0]??item.title}</h4><p className={styles.detail}>{translated?.[1]??item.detail}</p>{getPaymentJourney(item.id,locale)&&<p className="mb-3 text-sm leading-6">{getPaymentJourney(item.id,locale)}</p>}{price!==null&&<p className={styles.price}>¥{price.toLocaleString("ja-JP")} <span className="text-xs font-normal">{c.fee}</span></p>}{aichi&&<p className={styles.price}>¥{aichi[0].toLocaleString("ja-JP")} – ¥{aichi[1].toLocaleString("ja-JP")} <span className="text-xs font-normal">{c.fee}</span></p>}<a className={styles.action} href={item.href} hrefLang="ja">{c.cta[index]} →</a>{c.lang&&<p className="mt-2 text-center text-xs">{c.lang}</p>}</article>})}</div></section>:null})}
 </section>;
}
