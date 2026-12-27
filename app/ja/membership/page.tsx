import type {Metadata} from "next";
import {SiteFrame} from "@/components/site-frame";
import {GrowthClickTracking} from "@/components/growth-click-tracking";
import styles from "./membership.module.css";

export const metadata:Metadata={
  title:"継続プラン・会員｜U12・U15スクール、RTB、D-HUB、HOMECOURT PLUS｜RBA",
  description:"RBAの継続課金プランを1ページで比較。仙台U12・U15スクール（月8,900円／9,900円）、RTBメンバーシップ、指導者向けD-HUB COACH LAB、選手向けD-HUB PLAYERS、HOMECOURT PLUS（各月3,300円）。対象・内容・料金・始め方をまとめました。",
  alternates:{canonical:"https://riotbasketballacademy.com/ja/membership"},
  openGraph:{title:"続けるほど、育つ。｜RBA継続プラン・会員",description:"RBAの月額プランを対象・内容・料金で比較。体験・相談から入会までの流れも1ページで確認できます。",url:"https://riotbasketballacademy.com/ja/membership",type:"website"}
};

const navy="#10233f";
const muted="#52627a";
const basicButton={display:"inline-flex",alignItems:"center",justifyContent:"center",minHeight:52,padding:"13px 20px",background:navy,color:"#fff",fontSize:15,fontWeight:800,textDecoration:"none",borderRadius:4} as const;
const secondary={...basicButton,background:"#fff",border:"1px solid #bbc7d3",color:navy} as const;
const contactForm="https://form.jotform.com/263053122067044";

type Plan={
  tag:string; name:string; who:string; body:string;
  price:string; priceNote:string; points:string[];
  cta:{label:string; href:string; id:string}; sub?:{label:string; href:string};
};
const plans:Plan[]=[
  {
    tag:"PLAYERS / U12", name:"U12 スクール（仙台）", who:"小学生",
    body:"所属チームを続けながら、技術と判断を少人数ゲームで結びつける定期スクール。月3回・金曜18:00〜19:30を基本に開講準備中です。",
    price:"月8,900円", priceNote:"年払い89,000円（2か月分無料）／入会金11,500円（初回のみ・U15と共通）",
    points:["月3回の定期セッション","SEE・DECIDE・ACTの判断育成","所属チームはそのまま参加可能"],
    cta:{label:"体験・参加を無料相談する", href:"/ja/sendai-school", id:"membership-plan-u12"},
    sub:{label:"U12の詳細を見る", href:"/ja/u12-school"},
  },
  {
    tag:"PLAYERS / U15", name:"U15 SKILL UP スクール（仙台）", who:"小学6年生・中学生",
    body:"1on1、判断、オフボールの動きを年間でつなぐ定期スクール。木曜18:00〜19:30・原則月3回。体験は1回1,500円（入会時に入会金から差し引き）。",
    price:"月9,900円", priceNote:"年払い99,000円（2か月分無料）／入会金11,500円（初回のみ・U12と共通）",
    points:["月3回の定期セッション","ゲームで使える技術と判断を年間で設計","所属チームはそのまま参加可能"],
    cta:{label:"体験・参加を無料相談する", href:"/ja/sendai-school", id:"membership-plan-u15"},
    sub:{label:"U15の育成内容を見る", href:"/ja/u15-skill-up"},
  },
  {
    tag:"PLAYERS / ELITE", name:"RBA U15 ELITE（選抜強化枠）", who:"中学生（選抜制）",
    body:"2027年4月開始の少人数・選抜制の強化枠。週1回の強化セッション、RTBでのS&C、月1回の映像レビューで、高い強度に継続して向き合います。",
    price:"月16,500円", priceNote:"定員10名・選抜制。募集・体験のご案内は2027年2月開始予定",
    points:["週1回の強化セッション","RTBでのS&C（身体づくり）","月1回の映像レビュー"],
    cta:{label:"U15 ELITEについて相談する", href:"/ja/contact", id:"membership-plan-elite"},
    sub:{label:"U15の全体像を見る", href:"/ja/u15"},
  },
  {
    tag:"BODY / RTB", name:"RTB メンバーシップ", who:"選手・一般（仙台）",
    body:"RIOT TRAINING BASEの月額プラン。BASEは月次チェックインとトレーニング相談、PERFORMANCEは月1回のPerformance Check付き。少人数S&Cは60分/回の対面セッションです。",
    price:"月3,300円〜", priceNote:"BASE 3,300円／PERFORMANCE 8,800円／少人数S&C 月2回7,700円・月4回13,200円・月8回24,200円",
    points:["月次チェックイン・トレーニング相談（BASE）","月1回のPerformance Check（PERFORMANCE）","少人数S&Cは月2回・4回・8回から選択"],
    cta:{label:"RTBのプランと受付状況を見る", href:"/ja/rtb/membership", id:"membership-plan-rtb"},
    sub:{label:"RTBの料金を比べる", href:"/ja/rtb/pricing"},
  },
  {
    tag:"COACHES / D-HUB", name:"D-HUB COACH LAB", who:"指導者",
    body:"毎週火曜20:00〜21:30のオンライン学習を軸に、実践課題・会員限定教材・BANDでのケース検討を続ける指導者の継続学習コミュニティ。",
    price:"月3,300円", priceNote:"税込・毎月自動更新",
    points:["毎週火曜のオンライン学習（20:00〜21:30）","毎週の実践課題と会員限定教材","BANDでのケース検討"],
    cta:{label:"COACH LABの内容を見る", href:"/ja/d-hub/coaches", id:"membership-plan-coachlab"},
    sub:{label:"使い方・仕様を見る", href:"/ja/d-hub/coaches/spec"},
  },
  {
    tag:"PLAYERS / ONLINE", name:"D-HUB PLAYERS", who:"選手（U10・U12・U15中心）",
    body:"今のチームに所属したまま、技術・判断・ゲーム理解・身体づくりを継続して学ぶ選手向けプログラム。所属変更は不要です。",
    price:"月3,300円", priceNote:"税込・毎月自動更新。対象のGREAM U15在籍選手は追加料金なしで利用可",
    points:["技術・判断・ゲーム理解を継続学習","身体づくりの学びも含む","所属変更は不要"],
    cta:{label:"PLAYERSの内容を見る", href:"/ja/d-hub/players", id:"membership-plan-players"},
    sub:{label:"入会手続きへ進む", href:"/ja/d-hub/join?program=players"},
  },
  {
    tag:"LIBRARY / PLUS", name:"HOMECOURT PLUS", who:"選手・保護者・指導者",
    body:"RBA DEVELOPMENT LIBRARYの教科書・深掘り解説・実践ガイドと、週次・月次の育成ツールを自分のペースで使える月額ライブラリ。RBA IDとつながります。",
    price:"月3,300円", priceNote:"税込・月額",
    points:["育成の教科書・深掘り解説・実践ガイド","週次・月次の育成ツール","必要なときに調べる・学ぶライブラリ"],
    cta:{label:"HOMECOURT PLUSを見る", href:"/ja/homecourt-plus", id:"membership-plan-homecourt"},
    sub:{label:"MY HOME COURTを見る", href:"/ja/home-court"},
  },
];

const pathway=[
  {stage:"STEP 1 / U12", title:"U12 スクール", body:"小学生の定期スクール。ボールに触れる経験から、少人数ゲームの中で「観る・選ぶ・実行する」を育てます。", exit:"所属チームはそのまま。学年が上がればU15へ。", href:"/ja/u12-school"},
  {stage:"STEP 2 / U15", title:"U15 SKILL UP", body:"小学6年生・中学生の定期スクール。1on1と判断、オフボールの動きを年間でつなぎ、所属チームの試合で使える形にします。", exit:"体験（1回1,500円）→入会。クラブ志向の場合はGREAM仙台へ。", href:"/ja/u15-skill-up"},
  {stage:"STEP 3 / ELITE", title:"U15 ELITE", body:"2027年4月開始・定員10名の選抜強化枠。週1回の強化セッション、RTBでのS&C、月1回の映像レビュー。", exit:"推薦または体験で様子を見てからご案内します（2027年2月案内開始予定）。", href:"/ja/u15"},
  {stage:"STEP 4 / UNITED", title:"UNITED（国際大会）", body:"所属チームに在籍したまま、RBA UNITEDとして国内・海外の大会に出場するプログラム。移籍は不要です。", exit:"対象大会ごとの募集に応募。RIZEHOPE JAPAN等の国内大会から海外大会へ。", href:"/ja/united"},
  {stage:"STEP 5 / GLOBAL", title:"海外交流・キャンプ", body:"海外チームとの交流試合やキャンプ、来日チームとの交流機会へ。国内で積んだ力を、世界の同年代と試す段階です。", exit:"各イベントの募集・条件は開催ページでご案内します。", href:"/ja/international"},
] as const;

const flow=[
  {num:"01", title:"相談・体験から始める", body:"まずは無料相談または体験で、本人に合うプランかを確認します。スクールは無料相談フォームから、RTB・D-HUBは各プランのページから進めます。相談だけで契約・課金は発生しません。"},
  {num:"02", title:"条件と料金の案内を受ける", body:"対象・日程・料金・解約条件を、申込前に確認します。スクールの入会金・月会費、RTBやD-HUBの契約条件は、各公式ページと決済画面に明示しています。"},
  {num:"03", title:"申込・決済して継続する", body:"条件に納得したら、公式の申込・決済（Stripe）へ。月額プランは毎月自動更新です。活動の記録はRBA ID・MY HOME COURTに残り、次の挑戦につながります。"},
] as const;

const faqs=[
  ["今のチームを辞める必要がありますか？","ありません。U12・U15スクール、D-HUB PLAYERS、UNITEDは、いずれも現在の所属チームを続けながら参加する設計です。対外試合やチーム登録を前提とするGREAM仙台U15クラブとは別の活動です。"],
  ["複数のプランを組み合わせられますか？","スクール（技術・判断）、RTB（身体づくり）、D-HUB・HOMECOURT PLUS（学び）は役割が異なる別々のサービスで、併用も可能です。それぞれ契約・料金は別です。どの組み合わせが合うかは無料相談で確認できます。"],
  ["解約・返金はどうなりますか？","各プランの契約条件と、RBAのキャンセル・返金方針に従います。月額プランの解約方法は各プランの公式ページと決済後の案内に明示しています。申込前に条件をご確認ください。"],
  ["年払いはありますか？","仙台スクール（U12・U15）は年払いがあり、月額×10か月分（2か月分無料）です。RTB・D-HUB・HOMECOURT PLUSは月額プランが基本です。"],
  ["既存会員の料金は変わりますか？","変わりません。既存会員の方の料金・条件は、契約時の内容のままです。このページの料金は新規のご案内用です。"],
  ["体験だけでも大丈夫ですか？","大丈夫です。体験・相談の段階で入会を決める必要はありません。本人とご家庭の希望を確認してから、継続するかどうかを決められます。"],
] as const;

export default function MembershipPage(){
  return <SiteFrame locale="ja">
    <main id="main-content" lang="ja" style={{background:"#fcfbf8",color:navy}}>
      <GrowthClickTracking/>
      <section style={{maxWidth:1080,margin:"0 auto",padding:"clamp(46px,7vw,92px) 22px 45px"}}>
        <p style={{fontSize:12,letterSpacing:2.3,fontWeight:800,color:"#76502c",margin:"0 0 18px"}}>RBA MEMBERSHIP / 継続プラン</p>
        <h1 style={{fontSize:"clamp(34px,5.3vw,64px)",letterSpacing:"-.045em",lineHeight:1.21,margin:"0 0 22px"}}>続けるほど、育つ。</h1>
        <p style={{fontSize:"clamp(16px,1.9vw,19px)",lineHeight:1.9,maxWidth:760,color:"#344a62",margin:"0 0 28px"}}>RBAの月額プランを、対象・内容・料金で1ページにまとめました。仙台のU12・U15スクール、身体づくりのRTB、指導者のD-HUB COACH LAB、選手の継続学習D-HUB PLAYERS、学びのライブラリHOMECOURT PLUS。単発のイベントと違い、継続プランは「毎月の積み重ね」で選手と指導者を育てます。</p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          <a href="#plans" style={basicButton}>プランを比較する ↓</a>
          <a href="#pathway" style={secondary}>育成の道筋を見る ↓</a>
          <a href={contactForm} target="_blank" rel="noopener noreferrer" data-growth-id="membership-hero-interest" style={secondary}>まずは無料相談 →</a>
        </div>
        <p style={{fontSize:12,color:muted,lineHeight:1.85,marginTop:16}}>料金はすべて税込です。相談・体験だけで契約・課金は発生しません。各プランの正式な条件は、申込前に各公式ページと決済画面でご確認ください。すでに会員の方は、再申込・追加決済は不要です。</p>
      </section>

      <section id="pathway" style={{padding:"52px 22px 60px",background:"#fff",borderTop:"1px solid #e1e5e9"}} aria-labelledby="membership-pathway">
        <div style={{maxWidth:1080,margin:"0 auto"}}>
          <p style={{fontSize:12,letterSpacing:2,color:"#704f2d",fontWeight:800}}>DEVELOPMENT PATHWAY</p>
          <h2 id="membership-pathway" style={{fontSize:"clamp(26px,3.6vw,38px)",letterSpacing:"-.03em",margin:"8px 0 12px"}}>U12から、世界へ。RBAの育成の道筋。</h2>
          <p style={{fontSize:15,color:"#42556d",lineHeight:1.9,maxWidth:800}}>世界のトップ育成組織に共通するのは、年代ごとに「次の出口」が見える道筋です。RBAでは、所属チームを変えることなく、段階ごとに力を試す場所が用意されています。</p>
          <div className={styles.pathway}>
            {pathway.map(s=><article key={s.stage}>
              <p className={styles.stage}>{s.stage}</p>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <p className={styles.exit}><strong>次のステップ</strong>{s.exit}</p>
              <p style={{margin:"12px 0 0"}}><a href={s.href} style={{color:navy,fontWeight:700,fontSize:13.5}}>詳しく見る →</a></p>
            </article>)}
          </div>
          <p style={{fontSize:13,color:muted,lineHeight:1.9,margin:"16px 0 0"}}>道筋は一本道ではありません。クリニックやキャンプなどの単発イベントから入ることも、途中の段階から始めることもできます。各段階の対象・条件はリンク先の公式ページでご確認ください。</p>
        </div>
      </section>

      <section id="plans" style={{padding:"54px 22px 60px",background:"#f2f4f6"}} aria-labelledby="membership-plans">
        <div style={{maxWidth:1080,margin:"0 auto"}}>
          <p style={{fontSize:12,letterSpacing:2,color:"#704f2d",fontWeight:800}}>ALL PLANS</p>
          <h2 id="membership-plans" style={{fontSize:"clamp(26px,3.5vw,39px)",letterSpacing:"-.035em",margin:"8px 0 12px"}}>継続プラン一覧。</h2>
          <p style={{fontSize:15,color:"#42556d",lineHeight:1.9,maxWidth:800}}>対象と目的で選んでください。「対面で育つ」スクールとRTB、「オンラインで学び続ける」D-HUBとHOMECOURT PLUSは、組み合わせて使うこともできます。</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:14,marginTop:24}}>
            {plans.map(p=><article key={p.name} style={{background:"#fff",border:"1px solid #d9e0e6",padding:"clamp(22px,2.9vw,30px)",display:"flex",flexDirection:"column"}}>
              <p style={{fontSize:11.5,letterSpacing:2,fontWeight:800,color:"#704f2d",margin:"0 0 6px"}}>{p.tag}</p>
              <h3 style={{fontSize:23,margin:"0 0 6px",lineHeight:1.4}}>{p.name}</h3>
              <p style={{fontSize:13,fontWeight:700,color:muted,margin:"0 0 12px"}}>対象：{p.who}</p>
              <p style={{fontSize:14.5,lineHeight:1.85,color:"#344a62",margin:"0 0 14px"}}>{p.body}</p>
              <ul style={{margin:"0 0 16px",paddingLeft:20,fontSize:14,lineHeight:1.9,color:"#344a62"}}>
                {p.points.map(pt=><li key={pt}>{pt}</li>)}
              </ul>
              <p style={{fontSize:27,fontWeight:800,margin:"auto 0 4px"}}>{p.price}<span style={{fontSize:13,fontWeight:600}}>（税込）</span></p>
              <p style={{fontSize:12.5,color:muted,lineHeight:1.75,margin:"0 0 16px"}}>{p.priceNote}</p>
              <a href={p.cta.href} data-growth-id={p.cta.id} style={basicButton}>{p.cta.label} →</a>
              {p.sub&&<p style={{fontSize:13,margin:"13px 0 0"}}><a href={p.sub.href} style={{color:navy}}>{p.sub.label} →</a></p>}
            </article>)}
          </div>

          <div className={styles.tableWrap} role="region" aria-label="継続プラン比較表">
            <table className={styles.table}>
              <thead><tr><th>プラン</th><th>対象</th><th>内容</th><th>料金（税込）</th><th>始め方</th></tr></thead>
              <tbody>
                <tr><td><strong>U12 スクール</strong></td><td>小学生</td><td>定期セッション月3回（仙台）</td><td className={styles.price}>月8,900円／年89,000円＋入会金11,500円</td><td><a href="/ja/sendai-school">無料相談・体験</a></td></tr>
                <tr><td><strong>U15 SKILL UP</strong></td><td>小学6年生・中学生</td><td>定期セッション月3回（仙台）</td><td className={styles.price}>月9,900円／年99,000円＋入会金11,500円</td><td><a href="/ja/sendai-school">無料相談・体験</a></td></tr>
                <tr><td><strong>U15 ELITE</strong></td><td>中学生（選抜制）</td><td>週1回強化＋S&amp;C＋月1回映像レビュー</td><td className={styles.price}>月16,500円</td><td><a href="/ja/u15">相談（2027年2月案内開始予定）</a></td></tr>
                <tr><td><strong>RTB BASE</strong></td><td>選手・一般</td><td>月次チェックイン・トレーニング相談</td><td className={styles.price}>月3,300円</td><td><a href="/ja/rtb/membership">RTBメンバーシップ</a></td></tr>
                <tr><td><strong>RTB PERFORMANCE</strong></td><td>選手</td><td>BASE＋月1回Performance Check</td><td className={styles.price}>月8,800円</td><td><a href="/ja/rtb/membership">RTBメンバーシップ</a></td></tr>
                <tr><td><strong>RTB 少人数S&amp;C</strong></td><td>選手</td><td>60分/回の少人数セッション</td><td className={styles.price}>月2回7,700円／月4回13,200円／月8回24,200円</td><td><a href="/ja/rtb/membership">RTBメンバーシップ</a></td></tr>
                <tr><td><strong>D-HUB COACH LAB</strong></td><td>指導者</td><td>毎週火曜オンライン学習・教材・ケース検討</td><td className={styles.price}>月3,300円</td><td><a href="/ja/d-hub/join?program=coach_lab">入会手続き</a></td></tr>
                <tr><td><strong>D-HUB PLAYERS</strong></td><td>選手（U10〜U15）</td><td>技術・判断・ゲーム理解・身体づくりの継続学習</td><td className={styles.price}>月3,300円</td><td><a href="/ja/d-hub/join?program=players">入会手続き</a></td></tr>
                <tr><td><strong>HOMECOURT PLUS</strong></td><td>選手・保護者・指導者</td><td>DEVELOPMENT LIBRARY・育成ツール</td><td className={styles.price}>月3,300円</td><td><a href="/ja/homecourt-plus">内容を見る</a></td></tr>
              </tbody>
            </table>
          </div>
          <p style={{fontSize:13,color:muted,lineHeight:1.9,margin:"16px 0 0"}}>スクールの入会金はU12・U15共通で初回のみ。年払いは月額×10か月分（2か月分無料）です。遠征・大会・キャンプ等のイベント参加費は各プランに含まれず、別途ご案内します。RTBの受付状況（受付中／先行案内）はRTBメンバーシップページでご確認ください。</p>
        </div>
      </section>

      <section className={styles.process} aria-labelledby="membership-flow">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>HOW TO START</p>
          <h2 id="membership-flow">体験から入会まで、3つのステップ。</h2>
          <div className={styles.steps}>
            {flow.map(s=><article key={s.num}><span aria-hidden="true">{s.num}</span><h3>{s.title}</h3><p>{s.body}</p></article>)}
          </div>
          <p className={styles.note}>入口はプランごとに異なります。スクールは<a href="/ja/sendai-school">仙台スクールの無料相談</a>、RTBは<a href="/ja/rtb/membership">メンバーシップページ</a>、D-HUBは<a href="/ja/d-hub">D-HUBの案内</a>、HOMECOURT PLUSは<a href="/ja/homecourt-plus">専用ページ</a>からお進みください。いずれも、相談・閲覧だけで契約・課金・参加枠の確保は発生しません。</p>
        </div>
      </section>

      <section style={{padding:"52px 22px 58px",background:"#fff",borderTop:"1px solid #e9e6e1"}} aria-labelledby="membership-value">
        <div style={{maxWidth:1080,margin:"0 auto"}}>
          <p style={{fontSize:12,letterSpacing:2,color:"#704f2d",fontWeight:800}}>WHY CONTINUITY</p>
          <h2 id="membership-value" style={{fontSize:"clamp(26px,3.5vw,38px)",letterSpacing:"-.03em",margin:"8px 0 14px"}}>継続プランで、何が積み上がるか。</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(235px,1fr))",gap:14,marginTop:22}}>
            <article style={{padding:"22px 20px",background:"#f3f5f7",borderTop:"3px solid #10233f"}}><h3 style={{fontSize:18,margin:"0 0 10px"}}>定期的な場と振り返り</h3><p style={{fontSize:14,color:"#42556d",lineHeight:1.85,margin:0}}>月3回のセッション、月次チェックイン、映像レビューなど、プランごとに「振り返る仕組み」が含まれます。単発参加との違いは、次の一歩が決まった状態で次回に臨めることです。</p></article>
            <article style={{padding:"22px 20px",background:"#f3f5f7",borderTop:"3px solid #10233f"}}><h3 style={{fontSize:18,margin:"0 0 10px"}}>学びの蓄積</h3><p style={{fontSize:14,color:"#42556d",lineHeight:1.85,margin:0}}>D-HUBの毎週の課題と教材、HOMECOURT PLUSのライブラリは、現場で試した内容を記録し、積み上げていくための道具です。指導者も選手も、学びが途切れません。</p></article>
            <article style={{padding:"22px 20px",background:"#f3f5f7",borderTop:"3px solid #10233f"}}><h3 style={{fontSize:18,margin:"0 0 10px"}}>記録が、次の挑戦につながる</h3><p style={{fontSize:14,color:"#42556d",lineHeight:1.85,margin:0}}>申込時と同じメールアドレスでRBA IDを作ると、参加履歴やBasketball Passportと活動がつながります。クリニックで得た経験も、次の大会・交流への記録として残ります。</p></article>
            <article style={{padding:"22px 20px",background:"#f3f5f7",borderTop:"3px solid #10233f"}}><h3 style={{fontSize:18,margin:"0 0 10px"}}>所属は、そのまま</h3><p style={{fontSize:14,color:"#42556d",lineHeight:1.85,margin:0}}>スクールもUNITEDも、現在のチーム所属を変える必要はありません。今の環境で試合に出続けながら、足りない力を別の場所で補う。それがRBAの継続プランの前提です。</p></article>
          </div>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="membership-faq">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>QUESTIONS</p>
          <h2 id="membership-faq">継続プランのよくあるご質問。</h2>
          <div className={styles.faqList}>
            {faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
          <p style={{fontSize:13.5,color:muted,lineHeight:1.9,margin:"18px 0 0"}}>解約・返金の共通方針は<a href="/ja/policies#cancellation" style={{color:navy,fontWeight:700}}>RBAのキャンセル・返金方針</a>をご確認ください。単発のクリニック・キャンプ・大会の申込は<a href="/ja/schedule" style={{color:navy,fontWeight:700}}>開催スケジュール</a>からどうぞ。</p>
        </div>
      </section>

      <section style={{padding:"46px 22px 50px",background:"#f5f2ea",borderTop:"1px solid #e9e6e1"}} aria-labelledby="membership-results">
        <div style={{maxWidth:1080,margin:"0 auto",display:"flex",gap:26,flexWrap:"wrap",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{maxWidth:720}}>
            <p style={{fontSize:12,letterSpacing:2,color:"#704f2d",fontWeight:800,margin:"0 0 8px"}}>TRACK RECORD</p>
            <h2 id="membership-results" style={{fontSize:"clamp(22px,3vw,30px)",letterSpacing:"-.02em",margin:"0 0 10px"}}>実績から見る、RBAという場。</h2>
            <p style={{fontSize:14.5,color:"#42556d",lineHeight:1.9,margin:0}}>2020年の創設以来、国内各地のクリニック・キャンプ、台湾やマレーシア、ドイツとの国際交流、指導者の学びの場を積み重ねてきました。継続プランは、その現場の積み重ねの上にあります。</p>
          </div>
          <a href="/ja/results" style={secondary}>RBAの実績を見る →</a>
        </div>
      </section>

      <section style={{background:navy,color:"#fff",padding:"50px 22px 68px"}}>
        <div style={{maxWidth:1080,margin:"0 auto"}}>
          <h2 style={{fontSize:"clamp(26px,3.5vw,38px)",lineHeight:1.35,margin:"0 0 13px"}}>まずは、合うプランか相談する。</h2>
          <p style={{fontSize:15,color:"#d7e1eb",lineHeight:1.9,maxWidth:760}}>学年・現在の活動・通える曜日・学びたいことをお知らせください。本人に合うプランと始め方をご案内します。今すぐ入会や決済をする必要はありません。</p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:23}}>
            <a href={contactForm} target="_blank" rel="noopener noreferrer" data-growth-id="membership-final-interest" style={{...basicButton,background:"#fff",color:navy}}>無料相談フォーム →</a>
            <a href="#plans" style={{...secondary,background:"transparent",color:"#fff",borderColor:"#9cacc0"}}>プラン一覧に戻る ↑</a>
          </div>
        </div>
      </section>
      <div className={styles.mobileCta} role="region" aria-label="継続プランの相談へ進む">
        <span>RBA継続プラン<br/><strong>まずは無料相談</strong></span>
        <a href={contactForm} target="_blank" rel="noopener noreferrer" data-growth-id="membership-mobile-interest">相談する →</a>
      </div>
    </main>
  </SiteFrame>;
}
