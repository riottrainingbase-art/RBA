import { EventPaymentHelp } from "@/components/payment-help";
import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import { RizehopeFestivalExperience } from "@/components/rizehope-festival-experience";
import styles from "@/components/event-registration.module.css";

export const metadata: Metadata = {
  title: "RIZEHOPE JAPAN 2027｜国際ユースバスケットボールフェスティバル・参加申込 | RBA",
  description: "2027年2月27日・28日、宮城県柴田町。国内U12チームの申込と前金決済、個人の無料参加希望登録、海外チームの参加相談、企業協賛・出店・チアダンス出演・記念Tシャツの相談窓口。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/international/rizehope-japan-2027" },
};
export const dynamic = "force-dynamic";
const domesticApplication = "https://form.jotform.com/263223566035050";
const unitedInterest = "https://form.jotform.com/263243952545057";
const overseasForm = "https://form.jotform.com/263325036938057";
const sponsorForm = "https://form.jotform.com/263222129730046";
const vendorForm = "https://form.jotform.com/263334944010046";
const danceForm = "https://form.jotform.com/263334797237063";
const shirtForm = "https://form.jotform.com/263334807284057";
function registrationStatus(now = Date.now()) {
  return {open: now < Date.parse("2027-02-27T00:00:00+09:00")};
}
export default function RizehopeJapan2027() {
  const { open } = registrationStatus();
  return <SiteFrame locale="ja">
    <div className={styles.event} lang="ja">
      <header className={styles.hero}>
        <p className={styles.kicker}>INTERNATIONAL YOUTH BASKETBALL FESTIVAL</p>
        <h1>RIZEHOPE JAPAN 2027</h1>
        <p className={styles.date}>2月27日（土）・28日（日）</p>
        <p className={styles.meta}>宮城県・柴田町総合体育館</p>
        <p className={styles.meta}>申込締切：2027年1月12日（火）</p>
        <p className={styles.meta}>子どもたちが、世界と出会う舞台を。</p><p className={styles.meta}>バスケットボール・育成・国際交流・地域文化をつなぐ2日間。国内外U12、最大10チームを計画。</p>
        {open&&<a className={styles.primary} href="#choose">参加方法を選ぶ</a>}
      </header>
      <div className={styles.grid} style={{marginTop:18}}>
        <figure style={{margin:0}}><Image src="/media/rizehope/team-lineup.jpg" alt="コートに整列する選手たち" width={1206} height={908} style={{width:"100%",maxWidth:463,height:"auto",display:"block"}}/></figure>
        <figure style={{margin:0}}><Image src="/media/rizehope/player-intro.jpg" alt="スポットライトの下での選手紹介" width={1206} height={904} style={{width:"100%",maxWidth:463,height:"auto",display:"block"}}/></figure>
        <figure style={{margin:0}}><Image src="/media/rizehope/festival-dance.jpg" alt="子どもたちによるフェスティバルのパフォーマンス" width={1206} height={904} style={{width:"100%",maxWidth:463,height:"auto",display:"block"}}/></figure>
      </div>
      <nav className={styles.nav} aria-label="大会ページ案内"><a href="#concept">コンセプト</a><a href="#choose">参加・決済</a><a href="#experience">大会の楽しみ方</a><a href="#teams">出場チーム</a><a href="#partners">協賛・出店</a><a href="#performance">出演相談</a><a href="#goods">記念Tシャツ</a><a href="#spectators">観戦</a></nav>
      {!open&&<p className={styles.note}>オンラインでの新規受付は終了しました。詳細はRBAへお問い合わせください。</p>}
      <section id="concept" className={styles.section}>
        <h2>コンセプト</h2>
        <div className={styles.panel}>
          <h3>地域と世界が、同じコートに立つ。</h3>
          <p>RIZEHOPE JAPAN 2027は、U12の国際交流バスケットボール大会です。国内のU12チームと、所属チームのまま参加する個人参加（RBA UNITED）、そして海外から迎える子どもたちが、柴田町総合体育館の同じコートに立ちます。目指すのは、勝敗だけでは測れない経験です。いつもと違う仲間、違う相手、違う土地でプレーすることが、子どもを育てます。</p>
          <ul>
            <li><strong>育成が、中心です</strong> — RBAのプログラムは青少年の育成と国際交流を目的とした非営利の取り組みで、参加費は実費相当に抑えています。RIZEHOPEも同じ前提で運営します。</li>
            <li><strong>チームと個人が、同じコートに</strong> — 国内U12チーム（最大10チーム枠）と、東北の小学6年生を中心としたUNITED個人参加（定員12名）が同じコートに立つ形式です。海外の子どもたちも、この輪の中に迎えます。</li>
            <li><strong>単発で終わらせない</strong> — RIZEHOPEは、東北で開く国際育成大会として、毎年育てていく大会です。第1回となる2027年大会の実績をもとに、第2回以降の形を決めていきます。</li>
          </ul>
        </div>
      </section>
      <section id="choose" className={styles.section}>
        <h2>参加方法を選ぶ</h2>
        <EventPaymentHelp programme="rizehope" />
        {open&&<p className={styles.note}><strong>参加区分ごとに手続きが異なります</strong><br/>国内チームは公式申込フォームを送信し、RBAから受付番号付きの個別案内を受けて前金33,000円を決済する方式、UNITED個人は無料希望登録、海外チームは無料参加相談から開始します。前金は仮受付であり、正式出場は審査後にご案内します。個人は資格・編成・規約の確認と書面同意後にのみ個別決済をご案内します。すでに支払済みの方は再決済不要です。</p>}<p className={styles.small}>該当する参加方法を1つ選んでください。旅行費は参加費に含まれません。</p>
        <nav className={styles.audience} aria-label="参加方法">
          <a href="#domestic"><div><strong>国内チーム</strong><span>U12・チーム代表者</span></div><b>前金33,000円 ›</b></a>
          <a href="#individual"><div><strong>個人参加</strong><span>東北・小学5・6年生の保護者（小5は資格確認）</span></div><b>無料希望登録 ›</b></a>
          <a href="#international"><div><strong>海外チーム</strong><span>海外U12チームの代表者</span></div><b>参加相談 ›</b></a>
        </nav>
      </section>
      <section id="domestic" className={styles.section}>
        <h2>01 国内U12チーム</h2>
        <div className={styles.panel}>
          <h3>チームで2日間参加</h3>
          <div className={styles.total}><span>2日間の参加費総額（税込）</span><strong>66,000円</strong></div>
          <div className={styles.fees}><div><span>申込時のお支払い（前金）</span><strong>33,000円</strong></div><div><span>正式承認後の残金</span><strong>33,000円</strong></div></div>
          <p>国内・海外・UNITEDを含む最大10チームの計画です。</p>
          {open&&<><span className={styles.step}>正式申込・前金必須</span><p>成人のチーム代表者が、1チームにつき1回、公式申込フォームを送信してください。RBAが申込内容・参加条件・枠を確認し、登録メールへ申込確認番号付きの個別前金案内をお送りします。前金33,000円は必須です。フォーム送信だけでは課金・参加枠確保・出場保証はありません。</p><a className={styles.primary} href={domesticApplication} target="_blank" rel="noopener noreferrer">国内U12チームの正式申込へ（前金33,000円）</a><p className={styles.small}>番号が不明の場合はRBAへお問い合わせください。</p></>}
          <p>決済時は申込と同じメール・正式チーム名・RBAが案内した申込確認番号を入力してください。前金だけでは出場確定しません。資格・参加枠・運営条件を審査し、正式承認後に書面で残金33,000円と支払期限をご案内します。条件・完済確認後に参加確定となります。重複決済は不要です。</p>
          <details><summary>返金・参加条件</summary><p>資格不適合・満枠・主催者都合中止・安全体制不成立・最終規約に同意できない場合・参加確定前の辞退は前金全額返金です。詳しくは申込フォームと<a href="/ja/policies">RBA参加規約</a>をご確認ください。</p></details>
          <h4>参加者都合のキャンセル・返金</h4>
          <div className={styles.fees}><div><span>開催初日の8日以上前</span><strong>全額返金（100%）</strong></div><div><span>開催初日の7〜4日前</span><strong>50%返金</strong></div><div><span>開催初日の3日前〜当日</span><strong>原則として返金なし</strong></div></div>
          <p className={styles.small}>主催者都合による中止の場合は全額返金します。参加区分ごとの書面条件とRBA参加規約が優先します。</p>
        </div>
      </section>
      <section id="united" className={styles.section}>
        <h2>RBA UNITEDについて</h2>
        <div className={styles.panel}>
          <p>RBA UNITEDは、学校やクラブの所属を変えずに参加できる、RBAの個人参加型プログラムです。希望する選手が個人で申し込み、その大会のためだけに編成されるUNITEDの選手として、国内大会から海外の国際大会まで出場します。RIZEHOPE JAPAN 2027は、そのUNITEDが海外のチームを日本に招く「呼ぶ側」の大会です。</p>
          <p><strong>移籍なし／選抜なし／希望者は全員参加／目的は育成</strong></p>
          <p>UNITEDへの相談・申込の窓口は、代表の西尾優人が一貫して担当します。</p>
          <a className={styles.secondary} href="/ja/united">RBA UNITEDの詳細を見る</a>
        </div>
      </section>
      <section id="individual" className={styles.section}>
        <h2>02 RBA UNITED 個人参加</h2>
        <div className={styles.panel}>
          <h3>東北の小学5・6年生／定員12名</h3><p>所属チームを変える必要はありません。普段とは違う仲間とチームを作り、2日間の国際育成交流に挑戦する個人参加プログラムです。小学5年生は大会のU12参加規定と編成条件を確認してから正式受付します。</p>
          <div className={styles.total}><span>通常参加費総額（税込）</span><strong>24,800円</strong></div>
          <div className={styles.fees}><div><span>資格・編成・規約確認と同意後の前金</span><strong>12,400円</strong></div><div><span>正式承認後の残金</span><strong>12,400円</strong></div></div>
          <p className={styles.note}>希望登録は無料です。登録だけでは課金も参加確定もありません。早割は終了しました。期限前に成立した既存の合意・お支払いには当初条件を適用し、再決済を求めません。</p>
          {open&&<><span className={styles.step}>参加希望・前金のお手続き</span><p>小学6年生の保護者は公式フォームから登録してください。小学5年生は現在のフォーム対象と異なるため、先にRBAへ参加資格をご相談ください。RBAが資格・編成・規約・定員を確認し、正式条件を書面で提示し、保護者の同意後に個別の前金決済（12,400円、申込番号に紐づく）をご案内します。</p><a className={styles.primary} href={unitedInterest} target="_blank" rel="noopener noreferrer">小学6年生の参加希望を登録する</a><p className={styles.small}>小学5年生の参加相談：<a href="mailto:riot.training.base@gmail.com">RBA公式メール</a>。希望登録時に支払いは不要です。前金のみで出場確定とはなりません。</p></>}
          <h4>大会で取り組む育成テーマ</h4><ul><li>ボールを持つ前の判断、スペーシング、仲間との連携</li><li>攻守の切替、1対1・数的優位の判断、ゲーム中のコミュニケーション</li><li>試合後の振り返りと、次のプレーに活かす課題設定</li></ul><h4>2月の事前練習について</h4><p>2月6日・7日のキャンプを、希望選手の事前練習・チームづくりに活用する計画です。会場・実施条件が確定後に別途案内します。キャンプは任意参加で、大会参加費には含まれません。</p><p>既に登録・支払済みの方は再登録・再決済不要です。RBAからの個別案内をご確認ください。前金の照合と正式承認を経て、残金と支払期限を書面でご案内します。宿泊・移動費は別途。</p>
          <details><summary>全額返金となる場合</summary><p>資格不適合・満枠・編成不可・主催者都合による中止・安全体制不成立・最終規約不同意・正式承認前の辞退は前金全額返金。</p></details>
          <h4>参加者都合のキャンセル・返金</h4>
          <div className={styles.fees}><div><span>開催初日の8日以上前</span><strong>全額返金（100%）</strong></div><div><span>開催初日の7〜4日前</span><strong>50%返金</strong></div><div><span>開催初日の3日前〜当日</span><strong>原則として返金なし</strong></div></div>
          <p className={styles.small}>主催者都合による中止の場合は全額返金します。参加区分ごとの書面条件とRBA参加規約が優先します。</p>
        </div>
      </section>
      <section id="international" className={styles.section}>
        <h2>03 海外U12チーム</h2>
        <div className={styles.panel}><p>成人代表者から参加条件と希望人数をご連絡ください。競技参加費・期限・条件を書面で確定後、個別の決済をご案内します。旅行費は別契約です。</p>{open&&<a className={styles.primary} href={overseasForm}>海外チームの参加相談</a>}<a className={styles.secondary} href="/international/rizehope-japan-2027">English / 中文の案内</a><p>国内チームの決済リンクを海外チームには使用しません。</p></div>
      </section>
      <section id="teams" className={styles.section}>
        <h2>出場チーム</h2>
        <p>出場チームは、正式な申込と主催者の承認を経て確定します。現在の確定状況は次のとおりです（2026年12月30日時点）。最終的な出場チームは、申込締切の2027年1月12日に確定します。</p>
        <div className={styles.panel}>
          <h3>出場が確定しているチーム</h3>
          <ul>
            <li><strong>NU.mini basketball</strong> — 国内U12チーム</li>
            <li><strong>浪岡南ミニバスケットボールクラブ</strong> — 国内U12チーム（青森・浪岡）</li>
            <li><strong>RBA UNITED（個人参加）</strong> — 東北の小学5・6年生で編成する個人参加チーム（定員12名）。参加確定者が出ており、残りの枠は2027年1月12日まで受付中です</li>
          </ul>
          <h3>参加予定・調整中のチーム</h3>
          <ul>
            <li><strong>モンゴル（INJ – Center for Nomadic Knowledge）</strong> — チーム参加に向けて調整中</li>
            <li><strong>韓国からの個人参加（RBA UNITED）</strong> — 参加に向けて調整中</li>
            <li><strong>Passion Sports（フィリピン）</strong> — チーム参加に向けて調整中</li>
            <li><strong>鶴岡バスケのひろば（山形）</strong> — 参加を再検討中</li>
          </ul>
          <p className={styles.small}>「調整中」のチームは、正式な申込・承認が完了するまで出場は確定しません。このほか、台湾・ベトナムを含む海外チームへの招待も広げています。確定状況は申込締切後に更新します。</p>
        </div>
      </section>
      <section id="experience" className={styles.section}>
        <h2>競技の外にも、子どもが主役になる時間を。</h2>
        <p>競技を中心に、勝敗だけに偏らない育成交流フェスティバルを計画しています。演出は子どもの休息・安全を優先し、実施条件の確認後に決定します。</p>
        <div className={styles.grid}>
          <article className={styles.panel}><p className={styles.kicker}>DAY 1｜2/27</p><h3>出会い、学ぶ</h3><p>全チーム紹介・入場セレモニー、育成交流ゲーム、地域パフォーマンス、振り返りを予定。</p></article>
          <article className={styles.panel}><p className={styles.kicker}>DAY 2｜2/28</p><h3>挑戦、つながる</h3><p>育成交流ゲーム、応援体験、全チームの挑戦を称える閉会セレモニーを予定。</p></article>
          <article className={styles.panel}><h3>FESTIVAL MARKET</h3><p>地元の飲食・物販、スポーツ用品、記念グッズ。出店者・商品は条件確定後にご案内します。</p></article>
        </div>
        <p className={styles.small}>全員の出場機会、適切な休息、保護者同意、撮影・音楽の権利、安全な観客動線を大切にします。参加チーム・プログラム・出演内容は調整中です。</p>
      </section>
      <RizehopeFestivalExperience locale="ja" open={open}/>
      <section id="partners" className={styles.section}>
        <h2>企業・地域の皆さまとつくる大会</h2>
        <div className={styles.panel}><h3>企業協賛</h3><p>子どもたちの参加機会と安全な運営を支えるパートナーを募集しています。</p>
          <div className={styles.group}>
            <div className={styles.plan}><div><strong>メインパートナー</strong><span className={styles.time}>審判・救護・通訳など運営基盤</span></div><div className={styles.price}><strong>300,000円</strong></div><span className={styles.small}>提案額</span></div>
            <div className={styles.plan}><div><strong>公式パートナー</strong><span className={styles.time}>会場運営・安全備品など</span></div><div className={styles.price}><strong>150,000円</strong></div><span className={styles.small}>提案額</span></div>
            <div className={styles.plan}><div><strong>地域パートナー</strong><span className={styles.time}>地域の参加機会・安全な交流</span></div><div className={styles.price}><strong>100,000円</strong></div><span className={styles.small}>提案額</span></div>
          </div>
          <p>契約・施設許可の範囲で企業紹介と実績報告を行います。露出数、販売成果、海外チーム参加は保証しません。税区分・契約内容・取消条件を合意した後、個別に請求・決済をご案内します。</p>
          {open&&<a className={styles.primary} href={sponsorForm}>企業協賛・地域連携を相談する（無料）</a>}
          <p><a className={styles.secondary} href="/ja/international/rizehope-japan-2027/sponsors">協賛の詳細を見る（協賛金の使い道・特典・冠名パートナー¥500,000（案））</a></p>
        </div>
        <div className={styles.panel} id="vendors"><h3>出店・販売パートナー</h3><p>スポーツ用品・地域産品等の出店相談を受付。次のどちらかを選択する提案です。</p>
          <div className={styles.fees}><div><span>固定出店料（提案）</span><strong>5,000円</strong><p>1日／2日間10,000円</p></div><div><span>実売上連動（提案）</span><strong>10%</strong><p>税・送料・返品取消を除く</p></div></div>
          <p>固定料と売上連動の併徴はありません。区画・電源・搬入・税区分・精算・安全条件を書面で確認してから個別決済を案内します。飲食出店の追加は要相談です。販売・決済・返品は出店者が担当します。</p>
          {open&&<a className={styles.primary} href={vendorForm}>出店・販売を相談する（無料）</a>}
        </div>
      </section>
      <section id="performance" className={styles.section}><h2>チア・ダンス出演</h2><div className={styles.panel}><h3>地域の子どもたちにも、発表の舞台を。</h3><p>1団体5〜10分を基本に、開会式や試合間の休憩に出演を計画しています。出演登録料・出演者観覧料は無料の提案です。</p><p>出演日、人数、音響、引率、楽曲の使用権、撮影、出演料・交通費は個別協議後に確定します。応募だけで出演は確定しません。</p>{open&&<a className={styles.primary} href={danceForm}>出演を相談する（無料）</a>}</div></section>
      <section id="goods" className={styles.section}><h2>大会記念Tシャツ</h2><div className={styles.panel}><h3>RBAオリジナル記念Tシャツ（制作予定）</h3><div className={styles.total}><span>予定価格／1枚</span><strong>3,500円</strong></div><p>デザイン・素材・サイズ表・税込の正式価格・納期・受取方法・送料・取消条件の確定後、購入をご案内します。購入希望登録は無料で、購入義務・在庫確保・決済はありません。</p>{open&&<a className={styles.primary} href={shirtForm}>記念Tシャツの先行案内を希望する（無料）</a>}</div></section>
      <section id="spectators" className={styles.section}><h2>観戦・来場について</h2><div className={styles.panel}><p>観覧条件・入場可能人数・開場時間・観戦案内は施設・安全体制の確認後にお知らせします。観覧券の販売はまだ行っていません。</p><a className={styles.secondary} href="https://lin.ee/5l1YG8N">RBA公式LINEで最新情報を受け取る</a></div></section>
      <section className={styles.section}><h2>お申し込み後の流れ</h2><p>国内チーム：公式申込 → 申込確認番号付き個別前金案内 → 前金33,000円の決済・照合 → 仮受付・審査 → 正式承認と残金のご案内 → 条件・完済確認後に参加確定。個人：無料希望登録 → 資格・編成・規約確認 → 書面で条件提示・保護者同意 → 個別前金案内 → 入金照合・正式参加承認 → 残金案内。海外チーム：書面で条件を承認した後に個別案内。協賛・出店：無料相談 → 書面合意 → 個別の請求・決済。出演・記念Tシャツ：無料希望登録 → 条件確定 → 個別案内。</p><p className={styles.small}>参加・返金条件は各フォームと<a href="/ja/policies">RBA参加規約</a>をご確認ください。</p><a className={styles.secondary} href="mailto:riot.training.base@gmail.com">申込・決済について問い合わせる</a></section>
    </div>
  </SiteFrame>;
}
