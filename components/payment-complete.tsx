import { CheckCircle2, Mail, ArrowRight, House, History } from "lucide-react";
import { Locale, localePath, SiteFrame } from "./site-frame";


const copy={
 en:{k:"PAYMENT RECEIVED",t:"Thank you. Your payment is complete.",b:"Stripe will send a receipt to the email address used for payment. RBA will match it with your application and send programme details separately.",a:"Keep the Stripe receipt",d:"If the application and payment used different email addresses, contact RBA so we can match them.",back:"Return to programme calendar"},
 ja:{k:"決済完了",t:"お支払いありがとうございます。",b:"決済時に入力したメールアドレスへ、Stripeから支払い完了メールが届きます。RBAで申込情報との照合が完了した後、会場や参加方法などの詳細を別途ご案内します。",a:"Stripeから届く支払い完了メールを保管してください",d:"申込時と決済時で異なるメールアドレスを使用した場合は、情報を照合するためRBAへご連絡ください。",back:"開催日程へ戻る"},
 "zh-tw":{k:"付款完成",t:"謝謝，付款已完成。",b:"Stripe會將收據寄到付款時使用的電子郵件。RBA核對報名資料後，將另行通知活動詳情。",a:"請保留Stripe收據",d:"若報名與付款使用不同電子郵件，請聯絡RBA以便核對。",back:"返回活動日程"},
 "zh-cn":{k:"付款完成",t:"谢谢，付款已完成。",b:"Stripe会将收据寄到付款时使用的电子邮件。RBA核对报名数据后，将另行通知活动详情。",a:"请保留Stripe收据",d:"若报名与付款使用不同电子邮件，请联系RBA以便核对。",back:"返回活动日程"},
 ko:{k:"결제 완료",t:"결제가 완료되었습니다.",b:"Stripe 영수증이 결제 시 입력한 이메일로 발송됩니다. RBA가 신청 정보와 확인한 뒤 참가 세부 내용을 별도로 안내합니다.",a:"Stripe 영수증을 보관해 주세요",d:"신청과 결제에 다른 이메일을 사용했다면 RBA에 알려 주세요.",back:"프로그램 일정으로 돌아가기"},
} as const;


export function PaymentComplete({locale,paymentType}:{locale:Locale;paymentType?:string}){const dhubReturn=paymentType==="dhub_coach_lab"||paymentType==="dhub_players";if(dhubReturn){
 const players=paymentType==="dhub_players";
 const label=players?"D-HUB PLAYERS":"D-HUB COACH LAB";
 const memberPath=players?(locale==="en"?"/d-hub/players/member":"/ja/d-hub/players/member"):"/ja/d-hub/coaches/member";
 const d={
 ja:{title:"決済後の会員利用について",body:"Stripeの領収書を確認してください。この画面だけで入金や会員権限が確定するわけではありません。RBAで申込・決済情報を照合します。RBA IDと同じメールアドレスをご利用ください。",note:"すでに支払った方は再決済不要です。照合が必要な場合は、申込時のメールアドレスと領収書番号を添えてRBAへご連絡ください。",member:"会員ページを開く",contact:"決済・会員権限について問い合わせる"},
 en:{title:"Membership access after checkout",body:"Check your Stripe receipt. Opening this page alone does not verify a payment or grant access. RBA checks your application and payment. Use the email address associated with your RBA ID.",note:"Do not pay again if you have already paid. Contact RBA with your application email and receipt reference if reconciliation is needed.",member:"Open the member page",contact:"Ask about payment or access"},
 "zh-tw":{title:"付款後的會員使用說明",body:"請確認Stripe收據。開啟本頁並不代表付款已核對或會員權限已開通。RBA將核對報名及付款資料，請使用與RBA ID相同的電子郵件。",note:"已付款者請勿重複付款。如需核對，請提供報名電子郵件與收據編號聯絡RBA。",member:"開啟會員頁面（日文）",contact:"洽詢付款及會員權限"},
 "zh-cn":{title:"付款后的会员使用说明",body:"请确认Stripe收据。打开本页并不代表付款已核对或会员权限已开通。RBA将核对报名及付款数据，请使用与RBA ID相同的电子邮件。",note:"已付款者请勿重复付款。如需核对，请提供报名电子邮件与收据编号联系RBA。",member:"打开会员页面（日文）",contact:"咨询付款及会员权限"},
 ko:{title:"결제 후 회원 이용 안내",body:"Stripe 영수증을 확인해 주세요. 이 페이지에 접속한 것만으로 결제 확인이나 회원 권한이 부여되지는 않습니다. RBA가 신청 및 결제 정보를 확인합니다. RBA ID와 동일한 이메일을 사용해 주세요.",note:"이미 결제하셨다면 다시 결제하지 마세요. 확인이 필요한 경우 신청 이메일과 영수증 번호를 RBA에 알려 주세요.",member:"회원 페이지 열기(일본어)",contact:"결제 및 회원 권한 문의"}
 }[locale];return <SiteFrame locale={locale} languagePage="payment-complete"><section className="payment-complete section-pad"><Mail size={48}/><p className="section-index">{label}</p><h1>{d.title}</h1><p>{d.body}</p><p>{d.note}</p><a className="button button-orange" href={memberPath}>{d.member}<ArrowRight size={17}/></a><a className="text-link" href={"mailto:riot.training.base@gmail.com?subject="+encodeURIComponent(label+" payment / access")}>{d.contact}<ArrowRight size={16}/></a></section></SiteFrame>;}
const c=copy[locale];const membership=paymentType==="rba_homecourt";const membershipCopy={
 en:{b:"Stripe will send a receipt to the email address used for payment. Your MY HOME COURT membership status is then matched to your RBA ID.",d:"Use the same email address as your RBA ID when possible. If you used a different address, contact RBA so the payment can be matched.",back:"Open MY HOME COURT"},
 ja:{b:"決済時に入力したメールアドレスへ、Stripeから支払い完了メールが届きます。決済情報の照合後、MY HOME COURTのメンバーシップ利用状況に反映されます。",d:"できるだけRBA IDと同じメールアドレスをご利用ください。異なるメールアドレスで決済した場合は、照合のためRBAへご連絡ください。",back:"MY HOME COURTを開く"},
 "zh-tw":{b:"Stripe會將付款完成郵件寄到付款時使用的電子郵件。核對付款資料後，會反映至MY HOME COURT的會員狀態。",d:"請盡量使用與RBA ID相同的電子郵件。若使用不同地址付款，請聯絡RBA協助核對。",back:"開啟MY HOME COURT"},
 "zh-cn":{b:"Stripe会将付款完成邮件寄到付款时使用的电子邮件。核对付款数据后，会反映至MY HOME COURT的会员状态。",d:"请尽量使用与RBA ID相同的电子邮件。若使用不同地址付款，请联系RBA协助核对。",back:"打开MY HOME COURT"},
 ko:{b:"결제 시 입력한 이메일로 Stripe 결제 완료 메일이 발송됩니다. 결제 정보 확인 후 MY HOME COURT 멤버십 이용 상태에 반영됩니다.",d:"가능하면 RBA ID와 같은 이메일 주소를 사용해 주세요. 다른 주소로 결제했다면 확인을 위해 RBA에 문의해 주세요.",back:"MY HOME COURT 열기"}
}[locale];const body=membership?membershipCopy.b:c.b;const detail=membership?membershipCopy.d:c.d;const back=membership?membershipCopy.back:c.back;return <SiteFrame locale={locale} languagePage="payment-complete"><section className="payment-complete section-pad"><CheckCircle2 size={64}/><p className="section-index">{c.k}</p><h1>{c.t}</h1><p>{body}</p><div><Mail size={22}/><strong>{c.a}</strong><span>{detail}</span></div><a className="button button-orange" href={membership?localePath(locale,"my-homecourt"):localePath(locale,"schedule")}>{back}<ArrowRight size={17}/></a>{locale==="ja"&&!membership?<div className="homecourt-private-note"><House size={24}/><div><strong>今回の参加をMY HOME COURTにつなげる</strong><p>申込時・決済時と同じメールアドレスでRBA IDを作成すると、参加予定や次の育成機会をまとめられます。</p><a className="text-link" href="/ja/after-application">申込後の次の一歩を見る<ArrowRight size={16}/></a></div></div>:null}{locale==="ja"&&!membership?<div className="homecourt-private-note"><History size={24}/><div><strong>過去にRBAへ参加したことがある方へ</strong><p>以前のクリニックやキャンプも、Basketball Passportの最初の記録として残せます。</p><a className="text-link" href="/ja/my-homecourt/participants">過去の参加を記録する<ArrowRight size={16}/></a></div></div>:null}</section></SiteFrame>}
