import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { GrowthClickTracking } from "@/components/growth-click-tracking";
import { SchoolTrialForm } from "@/components/school-trial-form";
import { PhotoBand } from "@/components/photo-band";
import { StepFlow } from "@/components/step-flow";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: "仙台・太白区のU15バスケットボールスクール｜RBA U15 SKILL UP SCHOOL",
  description: "仙台市太白区のU15バスケットボールスクール。小学6年生・中学生が対象。毎週木曜日・原則月3回、18:00〜19:30。見る・判断する・実行する力をゲームの中で育てます。定員25名。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/u15-skill-up" },
  openGraph: {
    title: "RBA U15 SKILL UP SCHOOL｜仙台",
    description: "現代バスケットボールを学ぶ90分。小学6年生も参加可。SEE / DECIDE / ACT。毎週木曜日、仙台市太白区。月3回7,700円、定員25名。",
    url: "https://riotbasketballacademy.com/ja/u15-skill-up",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "RBA U15 SKILL UP SCHOOL｜仙台",
    description: "現代バスケットボールを学ぶ90分。小学6年生も参加可。毎週木曜日・原則月3回、定員25名。",
    images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"],
  },
};

const months = [
  ["10月","OBSERVE & DECIDE","見る・認知する・判断する"],
  ["11月","CREATE ADVANTAGE","1on1で優位性をつくる"],
  ["12月","USE ADVANTAGE","ズレを使い、次へつなぐ"],
  ["1月","FINISHING","リング周辺の解決力"],
  ["2月","SHOOTING IN CONTEXT","ゲーム状況からシュートを選ぶ"],
  ["3月","SPACING","距離・角度・スペースを理解する"],
  ["4月","OFF-BALL PLAY","カット・リロケート・リアクション"],
  ["5月","PASSING & CONNECTING","優位性をパスでつなぐ"],
  ["6月","TRANSITION","切り替えと数的優位の判断"],
  ["7月","DEFENSIVE FUNDAMENTALS","1on1・クローズアウト・リカバリー"],
  ["8月","TEAM DEFENCE","ヘルプ・ローテーション・判断"],
  ["9月","COMPLETE PLAYER","年間の学びをゲームで統合する"],
] as const;

const focus = [
  ["SEE","相手・味方・スペースを見る"],
  ["DECIDE","状況に応じて選択する"],
  ["ACT","技術をゲームの中で実行する"],
  ["ADAPT","失敗から修正し、次へつなぐ"],
] as const;

const structuredData = {
  "@context":"https://schema.org",
  "@type":"SportsActivityLocation",
  name:"RBA U15 SKILL UP SCHOOL｜仙台",
  description:"仙台市太白区で毎週木曜日・原則月3回開催する、小学6年生・U15年代向けのバスケットボール育成スクール。",
  url:"https://riotbasketballacademy.com/ja/u15-skill-up",
  sport:"Basketball",
  address:{
    "@type":"PostalAddress",
    addressLocality:"仙台市太白区",
    addressRegion:"宮城県",
    addressCountry:"JP"
  },
  provider:{
    "@type":"SportsOrganization",
    name:"Riot Basketball Academy",
    url:"https://riotbasketballacademy.com"
  },
  offers:{
    "@type":"Offer",
    priceCurrency:"JPY",
    price:"7700",
    description:"月3回・月会費7,700円（税込）。初回入会金5,500円（税込）。"
  }
};

export default function Page(){
  return <SiteFrame locale="ja" languagePage="opportunities"><GrowthClickTracking /><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/>
    <main style={{background:"#f5f4f2",color:"#121110"}}>
      <section style={{padding:"72px 6vw 56px",borderBottom:"1px solid #d5d3cc",background:"#fff"}}>
        <p style={{fontSize:13,letterSpacing:3,fontWeight:700,margin:"0 0 20px"}}>RIOT BASKETBALL ACADEMY · SENDAI · START OCT 2026</p>
        <p style={{fontSize:14,lineHeight:1.75,background:"#eae7e0",borderLeft:"4px solid #121110",padding:"12px 16px",maxWidth:820,margin:"0 0 24px"}}>このページは<strong>所属チームを変えずに参加するスキルアップスクール</strong>です。2026年発足の男子U15クラブ「GREAM仙台」は別プログラムです。<a href="/ja/gream-sendai" style={{color:"#121110",fontWeight:850,textDecoration:"underline"}}>GREAM仙台クラブの募集を見る →</a></p>
        <h1 style={{fontSize:"clamp(38px,6vw,72px)",lineHeight:.92,letterSpacing:-3,margin:"0 0 24px",fontWeight:900}}>RBA U15<br/>SKILL UP SCHOOL</h1>
        <p style={{fontSize:"clamp(20px,2.4vw,30px)",fontWeight:800,margin:"0 0 14px"}}>現代バスケットボールを学ぶ90分。</p>
        <p style={{maxWidth:760,fontSize:17,lineHeight:1.8,margin:"0 0 30px",color:"#3d3c39"}}>技術を覚えるだけで終わらせない。見る、判断する、実行する。1on1、スペーシング、フィニッシュ、オフボール、ディフェンス、スモールサイドゲームを年間でつなぎ、ゲームで使えるFundamentalsを育てます。</p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          <a href="#trial" data-growth-id="sendai-u15-trial-interest" style={{display:"inline-block",background:"#121110",color:"#fff",padding:"15px 22px",fontWeight:800,textDecoration:"none"}}>体験について（1,500円）→</a>
          <a href="#apply" style={{display:"inline-block",border:"1px solid #121110",color:"#121110",padding:"14px 22px",fontWeight:800,textDecoration:"none",background:"#fff"}}>体験相談の進め方を確認 ↓</a>
        </div>
      </section>

      <div style={{background:"#c9a86a",borderTop:"1px solid #c9a86a",borderBottom:"1px solid #c9a86a",padding:"15px 6vw",fontSize:14,lineHeight:1.9,color:"#5d4c37"}}>新規参加をご希望の方は、まず保護者から無料相談をお願いします。RBAの有料スクールとしての会場利用条件と体験日の確認を進めています。正式な日時・受入条件・費用のご案内前に、新規の月額決済をお願いすることはありません。相談のみでは参加予約や入会は成立しません。体験（1回1,500円・入会時に入会金から差し引きます）は、下部の「体験について」でご案内しています。日程は調整中のため、現在は無料相談から受け付けています。</div>

      <section style={{padding:"48px 6vw",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:1,background:"#ceccc5"}}>
        {[
          ["対象","U15年代（小学6年生も参加可）"],
          ["定員","25名"],
          ["開始","2026年10月"],["開催","毎週木曜日・原則月3回"],
          ["時間","18:00〜19:30"],
          ["会場","仙台市太白区"],
          ["入会金","5,500円（税込）"],["月会費","7,700円（税込）"],
        ].map(([k,v])=><div key={k} style={{background:"#fff",padding:"26px 24px"}}><div style={{fontSize:12,letterSpacing:2,color:"#696764",marginBottom:8}}>{k}</div><strong style={{fontSize:22}}>{v}</strong></div>)}
      </section>

      <PhotoBand src="/photos/coach-guidance.jpg" alt="練習で選手に声をかけるRBAの指導者" width={874} height={582} en="ON THE COURT" ja="いつもの練習を、そのまま体験する" />

      <section style={{padding:"72px 6vw",background:"#121110",color:"#fff"}}>
        <p style={{fontSize:12,letterSpacing:3,color:"#acaaa4",fontWeight:700}}>DEVELOPMENT PRINCIPLE</p>
        <h2 style={{fontSize:"clamp(30px,4.2vw,50px)",lineHeight:1.05,margin:"12px 0 18px"}}>SKILL × PERCEPTION × DECISION × GAME</h2>
        <p style={{maxWidth:780,fontSize:18,lineHeight:1.8,color:"#d8d5ce"}}>チームで決められた役割だけではなく、一人のバスケットボール選手としてできることを増やす。技術と判断を切り離さず、ゲームの中で学びます。</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:12,marginTop:34}}>
          {focus.map(([a,b])=><div key={a} style={{border:"1px solid #3d3b39",padding:22}}><div style={{fontSize:28,fontWeight:900,marginBottom:9}}>{a}</div><div style={{color:"#d6d4cd",lineHeight:1.6}}>{b}</div></div>)}
        </div>
      </section>

      <section style={{padding:"72px 6vw",background:"#f5f4f2"}}>
        <p style={{fontSize:12,letterSpacing:3,fontWeight:700,color:"#676562"}}>ANNUAL DEVELOPMENT PLAN · OCT 2026–SEP 2027 · 36 SESSIONS</p>
        <h2 style={{fontSize:"clamp(30px,4.2vw,50px)",lineHeight:1.08,margin:"12px 0 34px"}}>年間36回を、一つの成長ストーリーに。</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:12}}>
          {months.map(([m,e,j],i)=><article key={m} style={{background:"#fff",padding:"24px 22px",border:"1px solid #dcd9d2"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12}}><strong style={{fontSize:26}}>{m}</strong><span style={{fontSize:11,letterSpacing:2,color:"#5d5b58"}}>{String(i+1).padStart(2,"0")}/12</span></div>
            <h3 style={{fontSize:17,letterSpacing:1,margin:"18px 0 8px"}}>{e}</h3>
            <p style={{margin:0,lineHeight:1.65,color:"#4a4846"}}>{j}</p>
          </article>)}
        </div>
      </section>

      <section style={{padding:"64px 6vw",background:"#fff"}}>
        <h2 style={{fontSize:"clamp(30px,4vw,48px)",margin:"0 0 24px"}}>1回90分の基本構成</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:1,background:"#d2d0c9"}}>
          {[["15分","INDIVIDUAL FUNDAMENTALS"],["20分","DECISION SKILL"],["20分","2on2 / 3on3"],["25分","GAME APPLICATION"],["10分","REFLECTION"]].map(([t,n])=><div key={n} style={{background:"#f8f7f5",padding:24}}><strong style={{fontSize:30}}>{t}</strong><div style={{marginTop:10,fontSize:12,letterSpacing:1.5}}>{n}</div></div>)}
        </div>
        <p style={{margin:"24px 0 0",fontSize:16,lineHeight:1.8,color:"#4b4a47"}}>最後は「何が見えた？」「なぜそのプレーを選んだ？」「次は何を変える？」まで振り返ります。正解を覚えるのではなく、自分でゲームを理解する力を育てます。</p>
      </section>

      <section style={{padding:"72px 6vw",background:"#fff"}}>
        <p style={{fontSize:12,letterSpacing:3,fontWeight:700,color:"#676562"}}>WHO THIS IS FOR</p>
        <h2 style={{fontSize:"clamp(30px,4vw,48px)",lineHeight:1.08,margin:"12px 0 28px"}}>「もっとできるはず」を、練習だけで終わらせない。</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}}>
          {[
            ["判断を速くしたい","ボールを持ってから考えるのではなく、受ける前から見て選ぶ習慣をつくる。"],
            ["試合で技術を使いたい","ドリルでできる技術を、1on1〜4on4の判断の中で使える形へつなげる。"],
            ["役割を広げたい","今のポジションだけに固定せず、運ぶ・攻める・パスする・守るを経験する。"],
            ["中学・次のカテゴリーへ備えたい","小学6年生も参加可。U15年代につながるゲーム理解を早めに身につける。"],
          ].map(([t,b])=><article key={t} style={{border:"1px solid #dcd9d2",padding:24,background:"#faf9f7"}}><h3 style={{fontSize:21,margin:"0 0 10px"}}>{t}</h3><p style={{margin:0,lineHeight:1.75,color:"#4a4846"}}>{b}</p></article>)}
        </div>
        <p style={{margin:"28px 0 0",fontSize:17,lineHeight:1.8,maxWidth:850}}><strong>所属チームはそのままで大丈夫です。</strong> チーム活動とは別に、自分自身のバスケットボールを整理し、試し、振り返るための育成環境として参加できます。</p>
      </section>

      <section style={{padding:"64px 6vw",background:"#f5f4f2"}}>
        <p style={{fontSize:12,letterSpacing:3,fontWeight:700,color:"#676562"}}>SENDAI · TAIHAKU</p>
        <h2 style={{fontSize:"clamp(30px,4vw,48px)",margin:"10px 0 18px"}}>仙台で中学生のバスケスクールを探している方へ。</h2>
        <p style={{maxWidth:900,lineHeight:1.85,fontSize:17,color:"#454341"}}>RBA U15 SKILL UP SCHOOLは、仙台市太白区で開催する小学6年生・中学生向けの定期育成スクールです。普段のチーム活動を続けながら、個人として「見る・判断する・実行する」を整理し、ゲームの中で試す時間をつくります。</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12,marginTop:24}}>
          <article style={{background:"#fff",border:"1px solid #dcd9d2",padding:22}}><strong>仙台市太白区</strong><p style={{lineHeight:1.7,color:"#4a4846"}}>毎週木曜日・18:00〜19:30。学校や所属チームと両立しやすい平日夜の90分です。</p></article>
          <article style={{background:"#fff",border:"1px solid #dcd9d2",padding:22}}><strong>小学6年生から参加可</strong><p style={{lineHeight:1.7,color:"#4a4846"}}>中学バスケへ進む前に、ゲーム理解と個人のFundamentalsを整理できます。</p></article>
          <article style={{background:"#fff",border:"1px solid #dcd9d2",padding:22}}><strong>個人の学びの場</strong><p style={{lineHeight:1.7,color:"#4a4846"}}>RBAは所属クラブの代替ではなく、選手一人ひとりが、今のチーム以外でも学べる場を提供しています。</p></article>
        </div>
      </section>

      <section style={{padding:"64px 6vw",background:"#eceae7"}}>
        <p style={{fontSize:12,letterSpacing:3,fontWeight:700,color:"#676562"}}>MY HOME COURT</p>
        <h2 style={{fontSize:"clamp(30px,4vw,48px)",margin:"10px 0 18px"}}>90分で終わらせず、成長を残す。</h2>
        <p style={{maxWidth:860,lineHeight:1.85,fontSize:17,color:"#454341"}}>スクールで取り組んだことを、MY HOME COURTのBasketball Passportや振り返りにつなげます。参加予定、学んだこと、次に試したいこと、次の育成機会を一つの場所で整理できます。RBA IDは無料です。</p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:24}}>
          <a href="/ja/my-homecourt" style={{display:"inline-block",background:"#121110",color:"#fff",padding:"14px 20px",fontWeight:800,textDecoration:"none"}}>MY HOME COURTを見る →</a>
          <a href="/ja/my-homecourt/login" style={{display:"inline-block",border:"1px solid #121110",color:"#121110",padding:"13px 20px",fontWeight:800,textDecoration:"none",background:"#fff"}}>無料RBA IDをつくる →</a>
        </div>
      </section>

      <section style={{padding:"64px 6vw",background:"#121110",color:"#fff"}}>
        <p style={{fontSize:12,letterSpacing:3,color:"#acaaa4",fontWeight:700}}>REGISTRATION FLOW</p>
        <h2 style={{fontSize:"clamp(30px,4vw,48px)",margin:"10px 0 26px"}}>無料相談 → 条件確認 → 体験・入会</h2>
        <div style={{margin:"2px 0 38px"}}>
          <StepFlow tone="dark" ariaLabel="申込みから参加までの流れ" steps={[
            {title:"無料相談",body:"保護者から、学年・曜日・エリアを相談"},
            {title:"条件の確認",body:"会場・体験日・費用を個別にご案内"},
            {title:"体験・入会",body:"内容を確認し、正式申込・決済へ"},
            {title:"参加と記録",body:"MY HOME COURTで成長を残す"},
          ]} />
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}}>
          <div style={{border:"1px solid #454341",padding:24}}><strong style={{fontSize:26}}>01</strong><h3>保護者の無料相談</h3><p style={{color:"#d8d5ce",lineHeight:1.7}}>希望する学年・曜日・通学エリアを相談フォームからお知らせください。送るだけでは費用はかかりません。</p><a href="https://form.jotform.com/263053122067044" data-growth-id="u15-free-intake-step" target="_blank" rel="noopener noreferrer" style={{color:"#fff",fontWeight:800}}>無料相談へ →</a></div>
          <div style={{border:"1px solid #454341",padding:24}}><strong style={{fontSize:26}}>02</strong><h3>会場・体験条件の確認</h3><p style={{color:"#d8d5ce",lineHeight:1.7}}>会場の利用条件が整ってから、日時をご案内します。</p></div>
          <div style={{border:"1px solid #454341",padding:24}}><strong style={{fontSize:26}}>03</strong><h3>体験・入会の判断</h3><p style={{color:"#d8d5ce",lineHeight:1.7}}>本人と保護者が指導内容・料金・契約条件を確認します。受入れ確定後に、正式申込・決済方法を個別にご案内します。</p></div>
          <div style={{border:"1px solid #454341",padding:24}}><strong style={{fontSize:26}}>04</strong><h3>MY HOME COURT</h3><p style={{color:"#d8d5ce",lineHeight:1.7}}>希望する方は、参加予定や練習の振り返りをRBA IDでまとめられます。RBA IDは無料です。</p><a href="/ja/my-homecourt" style={{color:"#fff",fontWeight:800}}>MY HOME COURTを見る →</a></div>
        </div>
        <p style={{margin:"24px 0 0",color:"#bdbbb4",lineHeight:1.7}}>既存の有料会員の方の決済方法変更・解約手続きはこちらからご確認いただけます。<a href="https://billing.stripe.com/p/login/8x2dRb2XZ4fi1MpeAL7EQ00" target="_blank" rel="noreferrer" style={{color:"#fff",fontWeight:800}}> 既存の月額登録を管理する ↗</a></p>
      </section>

      <section id="trial" style={{padding:"72px 6vw",background:"#fff"}}>
        <p style={{fontSize:12,letterSpacing:3,fontWeight:700,color:"#676562"}}>TRIAL SESSION</p>
        <h2 style={{fontSize:"clamp(30px,4vw,48px)",lineHeight:1.08,margin:"12px 0 18px"}}>体験について</h2>
        <p style={{maxWidth:820,fontSize:17,lineHeight:1.85,color:"#3d3c39",margin:"0 0 8px"}}>体験は、通常練習にそのまま入ってもらう形です。特別メニューは用意しません。いつもの90分を体験してもらうのが一番正直だと思っています。</p>
        <p style={{maxWidth:820,fontSize:17,lineHeight:1.85,color:"#3d3c39",margin:"0 0 8px"}}>ミニバスをやっている子も、そのまま来てください。今のチームを辞める必要はありません。練習は木曜の夜（月3回）です。ミニバスの練習日と重なる週があるときは、申し込む前に一度相談してください。無理のない形を一緒に考えます。</p>
        <div style={{maxWidth:820}}>
          <ul style={{lineHeight:2,fontSize:16,paddingLeft:22,margin:"18px 0 0"}}>
            <li>日時：毎週木曜 18:00〜19:30（月3回）を基本に調整中です。現在は無料相談から受け付け、確定した日程を個別にご案内します</li>
            <li>会場：（仙台市太白区）</li>
            <li>対象：小学6年生〜中学生（所属チームの変更は不要です）</li>
            <li>ミニバスとの両立：今のチームを続けながら参加できます。木曜がミニバスの練習日と重なる場合は、申込前にご相談ください</li>
            <li>体験料：1,500円（税込）</li>
            <li>相殺ルール：体験後にご入会いただいた場合、体験料1,500円は入会金から差し引きます</li>
            <li>定員：体験枠は1回3名まで</li>
            <li>持ち物：室内シューズ、飲み物、ボール（無ければ貸します）</li>
            <li>服装：所属チームのもので構いません</li>
          </ul>
          <SchoolTrialForm />
          <p style={{margin:"22px 0 0",fontSize:16,lineHeight:1.8,color:"#4b4a47"}}>体験後にこちらから入会を迫ることはしません。合うかどうかは、お子さん本人の感覚が一番正確です。</p>
        </div>
      </section>

      <section style={{padding:"54px 6vw",background:"#eceae7"}}>
        <h2 style={{fontSize:"clamp(28px,4vw,44px)",margin:"0 0 18px"}}>お申込み前に</h2>
        <ul style={{lineHeight:1.9,fontSize:16,paddingLeft:22,margin:0,maxWidth:900}}>
          <li>対象はU15年代です。小学6年生も参加できます。</li><li>定員は25名です。定員到達後は受付停止またはキャンセル待ちとなります。</li>
          <li>無料相談後に、施設利用条件・会場・体験日・参加可能人数・費用・規約を個別にご案内します。内容確認前の入会金や月会費の支払いは不要です。</li>
          <li>施設側の書面承諾が必要な場合は、承諾と利用条件を確認してから開催日時を確定します。</li>
          <li>未成年者のため、保護者の方が内容をご確認のうえお申込みください。</li>
          <li>痛みや体調不良がある場合は無理に参加せず、事前にご相談ください。</li><li>欠席・解約・返金等は<a href="/ja/policies#cancellation" style={{fontWeight:800,color:"#121110"}}>RBAのキャンセル・返金方針</a>をご確認ください。</li>
        </ul>
      </section>

      <section style={{padding:"72px 6vw",background:"#fff"}}>
        <p style={{fontSize:12,letterSpacing:3,fontWeight:700,color:"#676562"}}>FREQUENTLY ASKED QUESTIONS</p>
        <h2 style={{fontSize:"clamp(32px,5vw,52px)",lineHeight:1.08,margin:"12px 0 30px"}}>参加前によくある質問</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:12}}>
          {[
            ["小学6年生でも参加できますか？","はい。U15年代につながる準備期間として、小学6年生も参加できます。"],
            ["今のチームを辞める必要はありますか？","ありません。所属チームでの活動を大切にしながら、個人として学ぶための追加環境として参加できます。"],
            ["ミニバスと両立できますか？","できます。今のチームを辞める必要はありません。スクールは木曜18:00〜19:30・月3回です。ミニバスの練習日が木曜に重なる場合は、申し込む前に相談してください。無理に両方を続ける形はおすすめしません。"],
            ["ポジションは固定されますか？","固定しません。運ぶ・攻める・パスする・守るなど、複数の役割を経験しながらゲーム理解を広げます。"],
            ["経験年数やレベル差があっても大丈夫ですか？","申込時の経験や課題を確認し、少人数グループやSmall-Sided Gamesを使って安全面と学習負荷を調整します。"],
            ["会場はどこですか？","仙台市太白区での開催を計画していますが、RBAの有料スクールとしての利用条件が整った会場・体験日を確認してからご案内します。新規の月額決済はその前にお願いしません。"],
            ["欠席した場合はどうなりますか？","月3回の定期受講です。欠席・振替・キャンセルの扱いはRBAの案内および規定に沿ってご案内します。"],
            ["月額登録の変更や解約はできますか？","Stripeの会員ページから支払い方法の変更や解約手続きができます。解約時期などはRBAの規定をご確認ください。"],
            ["MY HOME COURTは何に使いますか？","参加記録、Basketball Passport、振り返り、次の育成機会の確認など、スクール外の成長管理に使えます。RBA IDは無料です。"],
          ].map(([q,a])=><article key={q} style={{borderTop:"1px solid #d7d5ce",padding:"22px 4px 8px"}}><h3 style={{fontSize:18,margin:"0 0 10px"}}>{q}</h3><p style={{margin:0,lineHeight:1.8,color:"#4a4846"}}>{a}</p></article>)}
        </div>
        <div style={{marginTop:34,padding:"24px",background:"#f3f1ef",border:"1px solid #dcd9d2"}}>
          <strong style={{display:"block",fontSize:20,marginBottom:8}}>参加前に確認したいことがある方へ</strong>
          <p style={{margin:"0 0 14px",lineHeight:1.7,color:"#4a4846"}}>学年、現在の課題、所属チームとの両立など、申込前の相談も受け付けています。</p>
          <a href="mailto:riot.training.base@gmail.com?subject=RBA%20U15%20SKILL%20UP%20SCHOOL%E7%9B%B8%E8%AB%87" style={{fontWeight:800,color:"#121110"}}>メールで相談する →</a>
        </div>
      </section>

      <section style={{padding:"60px 6vw",background:"#121110",color:"#fff",textAlign:"center"}}>
        <p style={{fontSize:12,letterSpacing:3,color:"#acaaa4",fontWeight:700}}>START OCTOBER 2026 · 25 PLAYERS</p>
        <h2 style={{fontSize:"clamp(34px,5vw,58px)",lineHeight:1.08,margin:"12px auto 18px",maxWidth:900}}>チームの外にも、成長できる場所を。</h2>
        <p style={{maxWidth:760,margin:"0 auto 26px",lineHeight:1.8,color:"#d8d5ce"}}>毎週木曜日・原則月3回。技術と判断を、ゲームの中で育てる90分です。</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <a href="#apply" style={{display:"inline-block",background:"#fff",color:"#121110",padding:"15px 22px",fontWeight:900,textDecoration:"none"}}>保護者の無料相談へ ↓</a>
          <a href="/ja/sendai-school" data-growth-id="u15-final-class-compare" style={{display:"inline-block",border:"1px solid #787672",color:"#fff",padding:"14px 22px",fontWeight:800,textDecoration:"none"}}>U12・U15の違いを見る ↗</a>
        </div>
      </section>

      <section id="apply" style={{padding:"68px 4vw 88px",background:"#fff"}}>
        <div style={{maxWidth:960,margin:"0 auto",display:"grid",gap:17}}>
          <p style={{fontSize:12,letterSpacing:3,fontWeight:800,margin:0}}>SENDAI / FREE CONSULTATION</p>
          <h2 style={{fontSize:"clamp(32px,4vw,52px)",margin:"0 0 5px"}}>まずは無料で体験・参加を相談する。</h2>
          <p style={{fontSize:16,lineHeight:1.9,color:"#695b45",maxWidth:840,margin:0}}>最初に必要なのは保護者のメールアドレス、お子さまの学年、参加しやすい曜日などです。会場と利用許可・体験可能日・参加条件が確定した後に、正式申込と決済方法をご案内します。</p>
          <div style={{padding:"24px",border:"1px solid #e0dad1",background:"#faf8f5",display:"flex",gap:18,alignItems:"center",flexWrap:"wrap",justifyContent:"space-between"}}>
            <div><strong style={{display:"block",fontSize:18}}>RBA仙台 U12・U15共通の体験相談</strong><span style={{display:"block",fontSize:13,lineHeight:1.75,marginTop:5,color:"#7a6b53"}}>送信は無料／体験参加費・日時・会場は確認後に個別案内</span></div>
            <a href="https://form.jotform.com/263053122067044" data-growth-id="u15-free-intake-final" target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",minHeight:54,padding:"13px 24px",background:"#121110",color:"#fff",fontWeight:900,textDecoration:"none"}}>保護者の無料相談フォーム ↗</a>
          </div>
          <p style={{fontSize:13,lineHeight:1.85,color:"#827663"}}>既に正式な参加条件の案内を受けた方の登録・月額決済は、そのメールに記載された正規の手順で進めてください。ここから新規の請求を行うものではありません。</p>
        </div>
      </section>
    </main>
  </SiteFrame>;
}
