import Link from "next/link";
export const metadata={title:"決済後のご案内 | BACKBONE CHIBA 2027",robots:{index:false,follow:false}};
export default function Complete(){return <main lang="ja" style={{maxWidth:720,margin:"auto",padding:"48px 24px"}}><h1>決済後のご案内</h1><p>この画面の表示だけでは決済成功や参加確定を意味しません。RBAがStripeの入金と参加申込を照合してから、正式な参加案内をお送りします。</p><p>支払済みの場合は追加決済しないでください。Stripeからの領収書をご確認ください。</p><p>ご不明の場合は <a href="mailto:riot.training.base@gmail.com">RBA公式メール</a> へご連絡ください。</p><Link href="/backbone/chiba">開催案内へ戻る</Link></main>;}
