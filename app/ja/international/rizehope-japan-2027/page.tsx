import type { Metadata } from "next";
import { RizehopeFestivalExperience } from "@/components/rizehope-festival-experience";
import Image from "next/image";
import festival from "./festival.module.css";
import { SiteFrame } from "@/components/site-frame";
import styles from "@/components/event-registration.module.css";

export const metadata: Metadata = {
  title: "RIZEHOPE JAPAN 2027｜国際ユースバスケットボールフェスティバル・参加申込 | RBA",
  description: "2027年2月27日・28日、宮城県柴田町。国内U12チーム・個人参加・海外チームの申込、企業協賛・出店・チアダンス出演・記念Tシャツの相談窓口。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/international/rizehope-japan-2027" },
};
export const dynamic = "force-dynamic";
const entrancePhoto = "https://cdn.shopify.com/s/files/1/0841/4098/2529/files/rizehope-festival-team-entrance.jpg?v=1796057757";
const bannerPhoto = "https://cdn.shopify.com/s/files/1/0841/4098/2529/files/rizehope-festival-banner.jpg?v=1796057741";
const domesticForm = "https://form.jotform.com/263223566035050";
const unitedForm = "https://form.jotform.com/263243952545057";
const overseasForm = "https://form.jotform.com/263325036938057";
const sponsorForm = "https://form.jotform.com/263222129730046";
const vendorForm = "https://form.jotform.com/263334944010046";
const danceForm = "https://form.jotform.com/263334797237063";
const shirtForm = "https://form.jotform.com/263334807284057";
function registrationStatus(now = Date.now()) {
  return {early: now < Date.parse("2026-12-07T00:00:00+09:00"), open: now < Date.parse("2027-02-27T00:00:00+09:00")};
}
export default function RizehopeJapan2027() {
  const { early, open } = registrationStatus();
  return <SiteFrame locale="ja">
    <div className={styles.event} lang="ja">
      <header className={festival.hero} data-festival-hero>
        <Image src={entrancePhoto} alt="RIZEHOPEの照明演出の中、コートに整列する選手たち" fill priority unoptimized sizes="(max-width: 768px) 100vw, 960px" className={festival.heroImage}/>
        <div className={festival.heroContent}>
          <p className={festival.kicker}>RBA PRESENTS · INTERNATIONAL YOUTH BASKETBALL FESTIVAL</p>
          <h1>RIZEHOPE<br/>JAPAN 2027</h1>
          <p className={festival.catch}>試合だけで終わらない。<br/>子どもたちの心に残る、2日間へ。</p>
          <p className={festival.date}>2027.02.27 SAT — 02.28 SUN｜{open?"希望登録受付中":"新規受付終了"}</p>
          <p>宮城県・柴田町総合体育館｜U12・最大10チーム予定</p>
          {open&&<a className={festival.heroCta} href="#choose">参加方法・料金を見る ↓</a>}
          {open&&<p><a style={{color:"inherit",textDecoration:"underline",fontWeight:700}} href="#partners">企業・地域の皆さまへ｜協賛のご相談 ↓</a></p>}
          <p className={festival.caption}>提供写真：RIZEHOPEの演出風景。2027年の演出内容は調整中です。</p>
        </div>
      </header>
      <nav className={styles.nav} aria-label="大会ページ案内"><a href="#choose">参加条件・希望登録</a><a href="#difference">大会の魅力</a><a href="#experience">2日間の内容</a><a href="#faq">よくある質問</a><a href="#partners">協賛・出店</a><a href="#spectators">観戦</a><a href="#festival-experience">大会体験・ロスター</a></nav>
      {!open&&<p className={styles.note}>オンラインでの新規受付は終了しました。詳細はRBAへお問い合わせください。</p>}
      <section id="choose" className={styles.section}>
        <p className={festival.label}>JOIN THE FESTIVAL</p><h2>あなたに合った参加方法</h2>
        {open&&<p className={styles.note}><strong>まずは参加方法を選んで申し込む</strong><br/>フォームの送信だけでは請求されません。RBAが参加条件を確認し、対象の方へ申込確認番号付きの個別決済案内をお送りします。</p>}<p className={styles.small}>該当する参加方法を1つ選んでください。旅行費は参加費に含まれません。</p>
        <nav className={festival.entryGrid} aria-label="参加方法">
          <a href="#domestic" className={festival.entryCard}><span className={festival.label}>01 TEAM</span><strong>国内U12チーム</strong><span>チーム代表者が申込</span><span className={festival.entryPrice}>66,000円<small>／チーム・税込</small></span><span>前金 33,000円（確認後に個別案内）</span><b>チーム参加へ →</b></a>
          <a href="#individual" className={festival.entryCard}><span className={festival.label}>02 INDIVIDUAL</span><strong>個人参加</strong><span>東北の小学6年生／12名</span><span className={festival.entryPrice}>{early?"22,000":"24,800"}円<small>／選手1名・税込</small></span><span>前金 {early?"11,000":"12,400"}円{early?"・早割":""}（確認後に個別案内）</span><b>個人参加へ →</b></a>
          <a href="#international" className={festival.entryCard}><span className={festival.label}>03 INTERNATIONAL</span><strong>海外U12チーム</strong><span>English / 繁體中文</span><span className={festival.entryPrice}>個別見積</span><span>競技費・遠征条件を書面で確認</span><b>海外チームの相談へ →</b></a>
        </nav>
        <p className={styles.small}>前金は総額に充当されます。前金のみでは出場確定しません。宿泊・移動費等は別途。<a href="#faq">返金と参加条件を見る</a>。</p>
      </section>
      <section id="difference" className={styles.section}>
        <div className={festival.story}>
          <div><p className={festival.label}>THE RIZEHOPE EXPERIENCE</p><h2>子どもが主役になる、<br/>バスケットボールフェス。</h2><p>勝敗を競うだけではなく、新しい仲間と出会い、コートに立つ喜びを味わい、学びを次の練習へつなげる場。RIZEHOPEはその体験を大切にします。</p></div>
          <Image src={bannerPhoto} alt="RIZEHOPEの大きな大会幕" width={1280} height={963} unoptimized className={festival.storyPhoto}/>
        </div>
        <div className={festival.featureGrid}>
          {[
            ["01","特別な舞台","入場演出・音楽・会場の一体感。選手自身が主役となるセレモニーを計画。"],
            ["02","育成を中心に","勝敗だけで選手を評価せず、全員のプレー機会、適切な休息、ゲームでの学びを重視。"],
            ["03","新しい仲間と挑戦","東北の小学6年生には個人参加の選択肢。今の所属チームを続けながら参加を検討できます。"],
            ["04","世界と地域をつなぐ","国内外チームとの交流、地域のダンス・飲食・物販などを企画。海外参加・出演は調整中。"]
          ].map(([n,title,body])=><article className={festival.feature} key={n}><span>{n}</span><h3>{title}</h3><p>{body}</p></article>)}
        </div>
        <p className={styles.small}>写真は提供された演出風景です。2027年の演出・対戦相手・出店・出演は正式条件を確認後に発表します。</p>
      </section>
      <section id="how-to" className={styles.section}>
        <p className={festival.label}>HOW TO JOIN</p><h2>申込から参加確定まで</h2>
        <div className={festival.steps}>{[["1","参加フォーム","チーム代表者・保護者が登録"],["2","条件確認・個別案内","RBAが資格・枠を確認し、前金の決済方法を案内"],["3","正式承認","資格・参加枠・条件を確認"],["4","残金決済","書面案内後に支払い、参加確定"]].map(([n,h,t])=><div key={n}><span>{n}</span><strong>{h}</strong><p>{t}</p></div>)}</div>
        <p className={styles.small}>海外チームは競技参加費・条件を書面合意した後に個別の決済をご案内します。すでに決済された方は再決済不要です。</p>
      </section>
      <section id="domestic" className={styles.section}>
        <h2>01 国内U12チーム</h2>
        <div className={styles.panel}>
          <h3>チームで2日間参加</h3>
          <div className={styles.total}><span>2日間の参加費総額（税込）</span><strong>66,000円</strong></div>
          <div className={styles.fees}><div><span>個別案内後のお支払い（前金）</span><strong>33,000円</strong></div><div><span>正式承認後の残金</span><strong>33,000円</strong></div></div>
          <p>国内・海外・UNITEDを含む最大10チームの計画です。66,000円は2日間の競技参加費。宿泊、移動、食事等の旅行費は含みません。競技要項・参加枠は正式承認時に案内します。</p>
          {open&&<><span className={styles.step}>STEP 1｜成人代表者が申込（フォーム送信のみでは請求なし）</span><a className={styles.primary} href={domesticForm} target="_blank" rel="noopener noreferrer">① チーム申込フォームを開く</a><span className={styles.step}>STEP 2｜個別前金案内</span><p>参加枠・条件・申込番号を確認後、前金33,000円の決済方法をご案内します。案内が届けばすぐお支払いできます。</p></>}
          <p>申込と同じメールを使用してください。前金だけでは出場確定しません。資格・参加枠・運営条件を審査後、正式承認と残金をご案内します。重複決済は不要です。</p>
          <details><summary>返金・参加条件</summary><p>不承認・満枠・主催都合中止等は申込時の返金条件に従います。詳しくは申込フォームと<a href="/ja/policies">RBA参加規約</a>をご確認ください。</p></details>
        </div>
      </section>
      <section id="individual" className={styles.section}>
        <h2>02 RBA UNITED 個人参加</h2>
        <div className={styles.panel}>
          <h3>東北の小学6年生／定員12名</h3>
          <div className={styles.total}><span>参加費総額（税込）{early?"・早割":""}</span><strong>{early?"22,000":"24,800"}円</strong></div>{early&&<p className={styles.small}>通常の参加費24,800円（税込）／前金12,400円（税込）／残金12,400円（税込）</p>}
          <div className={styles.fees}><div><span>個別案内後のお支払い（前金）</span><strong>{early?"11,000":"12,400"}円</strong></div><div><span>正式承認後の残金</span><strong>{early?"11,000":"12,400"}円</strong></div></div>
          {early&&<p className={styles.note}>早割：12月6日23:59（日本時間）まで。個別案内後のStripe決済時にコード RIZEUNITED1400 を入力してください。希望登録だけでは早割を保証しません。</p>}
          {open&&<><span className={styles.step}>STEP 1｜保護者が希望登録（無料）</span><a className={styles.primary} href={unitedForm} target="_blank" rel="noopener noreferrer">① 個人参加の希望登録</a><span className={styles.step}>STEP 2｜資格・編成・定員・規約確認</span><p>RBAから個別の正式決済案内が届いた方のみお支払いください。希望登録の段階ではお支払い不要です。</p></>}
          <p>登録と同じ保護者メール・氏名を使用してください。希望登録は無料、前金のみでは出場確定しません。残金は承認後に個別案内。宿泊・移動費は別途。</p>
          <details><summary>全額返金となる場合</summary><p>資格不適合・満枠・編成不可・主催中止・安全体制不成立・最終規約不同意・正式承認前の辞退は前金全額返金。再決済は不要です。</p></details>
        </div>
      </section>
      <section id="international" className={styles.section}>
        <h2>03 海外U12チーム</h2>
        <div className={styles.panel}><p>成人代表者から参加条件と希望人数をご連絡ください。競技参加費・期限・条件を書面で確定後、個別の決済をご案内します。旅行費は別契約です。</p>{open&&<a className={styles.primary} href={overseasForm}>海外チームの参加相談</a>}<a className={styles.secondary} href="/international/rizehope-japan-2027">English / 中文の案内</a><p>国内チームの決済リンクを海外チームには使用しません。</p></div>
      </section>
      <section id="experience" className={styles.section}>
        <h2>競技の外にも、子どもが主役になる時間を。</h2>
        <p>競技を中心に、勝敗だけに偏らない育成交流フェスティバルを計画しています。演出は子どもの休息・安全を優先し、実施条件の確認後に決定します。</p>
        <div className={styles.grid}>
          <article className={styles.panel}><p className={styles.kicker}>DAY 1｜2/27</p><h3>出会い、学ぶ</h3><p>全チーム紹介・入場セレモニー、育成交流ゲーム、地域パフォーマンス、振り返りを予定。</p></article>
          <article className={styles.panel}><p className={styles.kicker}>DAY 2｜2/28</p><h3>挑戦、つながる</h3><p>育成交流ゲーム、応援体験、全チームの挑戦を称える閉会セレモニーを予定。</p></article>
          <article className={styles.panel}><h3>FESTIVAL MARKET</h3><p>RBA直営の記念グッズ・売店と、既存の地域出店者による飲食・物販を区別して計画しています。出店者・商品・販売許可は条件確定後にご案内します。</p></article>
        </div>
        <p className={styles.small}>全員の出場機会、適切な休息、保護者同意、撮影・音楽の権利、安全な観客動線を大切にします。参加チーム・プログラム・出演内容は調整中です。</p>
      </section>
      <section id="faq" className={styles.section}><p className={festival.label}>FAQ</p><h2>参加前によくある質問</h2>
        <details><summary>前金を支払うと参加は確定しますか？</summary><p>前金だけでは出場確定しません。資格・編成・枠・安全条件を確認し正式承認、残金の決済後に参加確定します。不承認・満枠・主催中止・安全体制不成立・最終規約不同意・正式承認前の辞退等は申込時の条件に沿って前金を全額返金します。</p></details>
        <details><summary>個人で申し込めますか？</summary><p>東北の小学6年生を対象にRBA UNITED個人参加枠12名を計画しています。今のチームを辞める必要はありません。希望登録は無料、編成等を審査後に正式承認します。</p></details>
        <details><summary>交通費や宿泊費も含まれますか？</summary><p>含まれません。遠方からのチームは宿泊・移動条件の相談ができます。旅行契約・決済は適切な旅行事業者や直接の提供事業者と別途行います。</p><a className={styles.secondary} href="https://form.jotform.com/263333352041042">国内チームの遠征条件を相談する（無料）</a></details>
        <details><summary>海外チームやダンス出演者は確定していますか？</summary><p>参加団体・出演・演出は調整中です。確定した情報から公式サイトで発表します。</p></details>
        <details><summary>保護者も観戦できますか？</summary><p>観覧条件・入場可能人数は施設・安全体制確認後に案内します。観覧券は現在未販売です。</p></details>
        <a className={styles.secondary} href="https://lin.ee/5l1YG8N">RBA公式LINEで質問する</a>
      </section>
      <RizehopeFestivalExperience locale="ja" open={open}/>
      <section id="partners" className={styles.section}>
        <h2>企業・地域の皆さまとつくる大会</h2>
        <div className={styles.panel}><p className={styles.kicker}>PARTNERSHIP / SUPPORT YOUTH DEVELOPMENT</p><h3>子どもたちの挑戦を、地域の企業と支える。</h3><p>企業協賛は審判・救護・安全管理、会場運営、通訳など、安心して交流できる大会環境を整えるための支援です。ご予算・社内稟議の条件に合わせて、提供内容を書面でご相談します。</p>{open&&<a className={styles.primary} href={sponsorForm}>協賛の資料請求・ご相談（無料）</a>}
          <div className={styles.group}>
            <div className={styles.plan}><div><strong>メインパートナー</strong><span className={styles.time}>審判・救護・通訳など運営基盤</span></div><div className={styles.price}><strong>300,000円</strong></div><span className={styles.small}>提案額</span></div>
            <div className={styles.plan}><div><strong>公式パートナー</strong><span className={styles.time}>会場運営・安全備品など</span></div><div className={styles.price}><strong>150,000円</strong></div><span className={styles.small}>提案額</span></div>
            <div className={styles.plan}><div><strong>地域パートナー</strong><span className={styles.time}>地域の参加機会・安全な交流</span></div><div className={styles.price}><strong>100,000円</strong></div><span className={styles.small}>提案額</span></div>
          </div>
          <p>契約・施設許可の範囲で企業紹介と実績報告を行います。露出数、販売成果、海外チーム参加は保証しません。税区分・契約内容・取消条件を合意した後、個別に請求・決済をご案内します。</p>
          <h4>ご相談からご協賛まで</h4><ol><li>無料相談・開催趣意書と企画書のご案内</li><li>希望する支援領域、掲載内容、決裁予定日の確認</li><li>書面合意後に請求書・銀行振込または個別Stripe決済をご案内</li><li>開催後、合意した協賛使途・活動実績・企業紹介の報告</li></ol><p className={styles.small}>ご相談だけで協賛契約・請求は発生しません。企業名・ロゴは許諾を確認してから使用し、未成年者の情報を協賛企業へ無断で提供することはありません。物品・サービス協力も個別にご相談ください。</p>{open&&<p><a href="mailto:riot.training.base@gmail.com?subject=RIZEHOPE%20JAPAN%202027%20%E4%BC%81%E6%A5%AD%E5%8D%94%E8%B3%9B">メールで企画書を依頼する</a></p>}
          <p className={styles.small}>本大会の協賛は大会専用の体系です。RBAの通常協賛（<a href="/ja/partners">パートナーページ</a>でご案内する体系）とは別枠で募集していますので、内容・条件はそれぞれのページと書面でご確認ください。</p>
          {open&&<a className={styles.primary} href={sponsorForm}>企業協賛・地域連携を相談する（無料）</a>}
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
      <section className={styles.section}><h2>お申し込み後の流れ</h2><p>国内チーム：申込 → 参加条件・枠確認 → 個別前金案内 → 入金照合・審査 → 正式承認・残金案内 → 参加確定。個人参加：無料希望登録 → 資格・編成・規約確認 → 個別決済案内 → 入金照合。海外チーム：書面で条件を承認した後に個別案内。協賛・出店：無料相談 → 書面合意 → 個別の請求・決済。出演・記念Tシャツ：無料希望登録 → 条件確定 → 個別案内。</p><p className={styles.small}>参加・返金条件は各フォームと<a href="/ja/policies">RBA参加規約</a>をご確認ください。</p><a className={styles.secondary} href="mailto:riot.training.base@gmail.com">申込・決済について問い合わせる</a></section>
      {open&&<div className={festival.mobileCta}><a href="#choose">参加方法・料金を見る ↑</a><a href="https://lin.ee/5l1YG8N">LINE相談</a></div>}
    </div>
  </SiteFrame>;
}
