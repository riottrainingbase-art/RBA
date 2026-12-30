import type {Metadata} from "next";
import Image from "next/image";
import {SiteFrame} from "@/components/site-frame";
import {GrowthClickTracking} from "@/components/growth-click-tracking";
import styles from "./school-growth.module.css";
import { programmeSsot } from "@/lib/programme-ssot";
import { sendaiU12FeeCopy } from "@/lib/sendai-u12-fee-copy";
import { schoolEnrollmentFeePaymentLink, u12SchoolAnnualPaymentLink, u12SchoolMonthlyPaymentLink, u15SchoolAnnualPaymentLink, u15SchoolMonthlyPaymentLink } from "@/lib/monthly-payment-links";
const u12Fees=sendaiU12FeeCopy(programmeSsot["sendai-u12-school"]);

export const metadata:Metadata={
  title:"仙台U12・U15バスケットボールスクール｜体験・参加相談｜RBA",
  description:"仙台市太白区のRBAスクール。U12は茂庭台小学校を会場候補に金曜夕方、U15は木曜18:00〜19:30・月3回。所属チームを変えずに学べます。無料の体験相談フォームから学年・希望曜日を登録できます。実際の体験日、会場、体験費用は個別案内。",
  alternates:{canonical:"https://riotbasketballacademy.com/ja/sendai-school"},
  openGraph:{title:"チームはそのまま。もっと、上手くなる。｜RBA仙台スクール",description:"小学生・中学生のための育成スクール。U12・U15の学年・希望曜日から、無料で体験・参加相談ができます。",url:"https://riotbasketballacademy.com/ja/sendai-school",type:"website"}
};
const intake="https://form.jotform.com/263053122067044";
const u15="https://form.jotform.com/262678369675074";
const navy="#121110";
const muted="#5d564a";
const basicButton={display:"inline-flex",alignItems:"center",justifyContent:"center",minHeight:52,padding:"13px 20px",background:"#E76D30",color:"#fff",fontSize:15,fontWeight:800,textDecoration:"none",borderRadius:0} as const;
const secondary={...basicButton,background:"#fff",border:"1px solid #B39A62",color:navy} as const;

const steps = [
  ["01", "保護者が無料で相談", "学年・希望クラス・通いやすい曜日とお住まいのエリアを送信します。相談のみで入会・決済は発生しません。"],
  ["02", "RBAから条件をご案内", "体験可能日、会場、体験費用、持ち物などを確認して保護者へご連絡します。受入れ条件が整っていない場合は、その旨もお知らせします。"],
  ["03", "体験後に継続を検討", "本人とご家庭の希望を確認し、入会金・月会費・活動条件を理解した上で継続するか決められます。"],
] as const;
const questions = [
  ["今のチームを辞める必要がありますか？", "ありません。U12・U15 SKILL UPは所属チームを続けながら学ぶスクールです。対外試合やチーム登録を前提とするGREAM仙台U15クラブとは別の活動です。"],
  ["小学6年生はどこへ相談すればいいですか？", "U12とU15 SKILL UPのどちらが適しているか、学年・経験・通える曜日からご相談ください。クラブチームへの入団を検討する場合はGREAM仙台の別窓口をご案内します。"],
  ["体験は無料ですか？", "このページの相談フォームの送信は無料です。実際の体験参加費、体験日、受入可否はRBAからご案内するまで未確定です。"],
  ["いつ、どこで活動していますか？", "U12は茂庭台小学校を会場候補とし、金曜18:00〜19:30・月3回を基本に調整中です。U15 SKILL UPは木曜18:00〜19:30・月3回を基本に計画しています。いずれもRBAの活動として利用できる会場と正式な体験日を確認した後にご案内します。"],
  ["月謝と入会金はどこで確認できますか？", "U12："+u12Fees.ja+" U15は2027年1月からの料金で、入会金11,500円（U12と共通）・月9,900円・年払い99,000円（いずれも税込）。お支払いページはこのページの「料金とお支払い」にご用意しています。受入条件と正式な適用額を体験後に書面でご案内します。"],
  ["経験が浅くても大丈夫ですか？", "ご相談いただけます。学年だけでなく、経験や運動状況、所属チームの練習負担を確認し、無理のない参加方法を一緒に検討します。"],
  ["子ども本人だけで申し込めますか？", "安全管理と連絡のため、フォームは保護者など成人の方からお送りください。選手本人の詳しい健康情報を最初の相談フォームへ記載する必要はありません。"],
] as const;

const parentNeeds = [
  ["はじめてのバスケ", "ボールに触れる経験が少なくても、現在の学年・経験に合うクラスを相談できます。受け入れ状況を確認してご案内します。"],
  ["ミニバスと両立", "今のチームを辞める必要はありません。チーム練習量とのバランスを考えながら、ゲームで使う技術と判断を学びます。"],
  ["小学6年生の次の一歩", "U12・U15 SKILL UP・U15クラブの違いを確認し、ご本人が希望する形を相談できます。"],
] as const;

const pillars=[
  ["SEE","味方・相手・スペースを観る"],
  ["DECIDE","状況に応じて次のプレーを選ぶ"],
  ["ACT","実際のゲームで技術を試す"],
] as const;

export default function SendaiSchoolPage(){
  return <SiteFrame locale="ja">
    <main id="main-content" lang="ja" className={styles.pageRoot} style={{background:"#fcfbf8",color:navy}}>
      <GrowthClickTracking />
      <section style={{maxWidth:1080,margin:"0 auto",padding:"clamp(46px,7vw,92px) 22px 45px"}}>
        <p style={{fontSize:12,letterSpacing:2.3,fontWeight:800,color:"#76502c",margin:"0 0 18px"}}>RBA SENDAI SCHOOL / U12 & U15</p>
        <h1 style={{fontSize:"clamp(38px,5.8vw,72px)",letterSpacing:".02em",lineHeight:1.3,fontWeight:600,fontFamily:"\"Hiragino Mincho ProN\",\"Hiragino Mincho Pro\",\"YuMincho\",\"Yu Mincho\",Georgia,serif",margin:"0 0 22px"}}>チームはそのまま。<br/>もっと、上手くなる。</h1>
        <p style={{fontSize:"clamp(16px,1.9vw,19px)",lineHeight:1.9,maxWidth:745,color:"#3d382f",margin:"0 0 28px"}}>覚えた技術を試合で使えるように。<br/>相手を見る、判断する、実行する。所属チームを続けながら、個人の成長に向き合う仙台のバスケットボールスクールです。</p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          <a href={intake} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-hero-interest" style={basicButton}>体験・参加を無料相談する →</a>
          <a href="#classes" style={secondary}>U12・U15を比較する ↓</a>
          <a href="/ja/sendai" data-growth-id="sendai-school-more-programmes" style={{...secondary,borderColor:"#B39A62"}}>仙台の4つの活動を比較する →</a>
        </div>
        <p style={{fontSize:12,color:muted,lineHeight:1.85,marginTop:16}}>相談は無料です。U15の体験は1回1,500円です。ただし会場の利用許可は確認中のため、正式な体験日は許可の確認後に確定します。現在は無料相談から受け付けています。U12の体験日・費用は開催日が決まってからご案内します。入会金・月会費のお支払いページは下記の「料金とお支払い」にご用意していますが、これは入会のご案内を受けた方専用です。初回のご案内は会場・日程が確定した後にメールでお送りし、それまでは新規の月額決済をお願いしません。相談送信だけで予約・入会は成立しません。すでに相談・申込済みの方は再登録せず、正式案内をお待ちください。</p>
        <p className={styles.localSearch}>仙台市太白区｜茂庭台・長町・八木山・富沢などから通える活動をお探しのご家庭へ。希望曜日が合わない場合もまずはご相談ください。</p>
        <figure style={{margin:"30px auto 0",maxWidth:520}}>
          <Image src="/media/okinawa-camp-2026/shooting.jpg" alt="RBAのクリニックでシュートを打つ選手" width={576} height={1024} style={{width:"100%",height:"auto",display:"block"}}/>
        </figure>
      </section>

      <section style={{padding:"48px 22px",background:"#fff",borderTop:"1px solid #ddd3bd"}} aria-labelledby="school-who-for">
        <div style={{maxWidth:1080,margin:"0 auto"}}>
          <p style={{fontSize:12,letterSpacing:2,color:"#704f2d",fontWeight:800}}>FOR SENDAI FAMILIES</p>
          <h2 id="school-who-for" style={{fontSize:"clamp(25px,3.6vw,38px)",margin:"9px 0 12px"}}>こんなご家庭から相談できます。</h2>
          <p style={{fontSize:14,color:"#4c463c",lineHeight:1.85,maxWidth:790}}>入会を決める前に、学年・現在の活動・ご家庭で無理なく通える曜日を確認します。最初から競技経験や入団意思を問うものではありません。</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:13,marginTop:22}}>
            {parentNeeds.map(([title,desc])=><article key={title} style={{padding:"22px 20px",background:"#EFE9DC",borderTop:"2px solid #B39A62"}}><h3 style={{fontSize:19,margin:"0 0 10px"}}>{title}</h3><p style={{fontSize:14,color:"#4c463c",lineHeight:1.85,margin:0}}>{desc}</p></article>)}
          </div>
          <a href={intake} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-audience-interest" style={{...basicButton,marginTop:24}}>自分に合うクラスを無料で相談する →</a>
        </div>
      </section>

      <section id="classes" style={{background:"#EFE9DC",padding:"54px 22px 60px"}}>
        <div style={{maxWidth:1080,margin:"0 auto"}}>
          <p style={{fontSize:12,letterSpacing:2,color:"#704f2d",fontWeight:800}}>CHOOSE YOUR CLASS</p>
          <h2 style={{fontSize:"clamp(26px,3.5vw,39px)",letterSpacing:"-.035em",margin:"8px 0 22px"}}>学年と通える曜日から選ぶ。</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:14}}>
            <article style={{background:"#fff",border:"1px solid #ddd3bd",padding:"clamp(22px,2.9vw,32px)"}}>
              <p style={{fontSize:12,letterSpacing:2,fontWeight:800,color:"#704f2d"}}>ELEMENTARY / U12</p>
              <h3 style={{fontSize:30,margin:"4px 0 12px"}}>U12 スクール</h3>
              <p style={{lineHeight:1.85,color:"#3d382f",fontSize:15}}>小学生向け。技術と判断を少人数ゲームで結びつける学びの場として準備しています。</p>
              <dl style={{fontSize:15,lineHeight:1.8,display:"grid",gridTemplateColumns:"84px 1fr",gap:"9px 13px",margin:"20px 0 25px"}}>
                <dt style={{fontWeight:800}}>予定会場</dt><dd style={{margin:0}}>茂庭台小学校（太白区）</dd>
                <dt style={{fontWeight:800}}>基本曜日</dt><dd style={{margin:0}}>金曜18:00〜19:30／月3回を基本</dd>
                <dt style={{fontWeight:800}}>料金</dt><dd style={{margin:0}}>{u12Fees.ja}</dd>
                <dt style={{fontWeight:800}}>受付状況</dt><dd style={{margin:0}}>定期開催日・体験受入条件を調整中</dd>
              </dl>
              <a href={intake} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-u12-interest" style={basicButton}>U12の体験を相談 →</a>
              <p style={{fontSize:13,margin:"17px 0 0"}}><a href="/ja/u12-school" style={{color:navy}}>U12の詳細を見る →</a></p>
            </article>
            <article style={{background:"#fff",border:"1px solid #ddd3bd",padding:"clamp(22px,2.9vw,32px)"}}>
              <p style={{fontSize:12,letterSpacing:2,fontWeight:800,color:"#704f2d"}}>GRADE 6–U15</p>
              <h3 style={{fontSize:30,margin:"4px 0 12px"}}>U15 SKILL UP</h3>
              <p style={{lineHeight:1.85,color:"#3d382f",fontSize:15}}>小学6年生から中学生まで。1on1、判断、オフボール、ゲームで使えるFundamentalsを年間でつなぎます。</p>
              <dl style={{fontSize:15,lineHeight:1.8,display:"grid",gridTemplateColumns:"84px 1fr",gap:"9px 13px",margin:"20px 0 25px"}}>
                <dt style={{fontWeight:800}}>対象</dt><dd style={{margin:0}}>小6・中学生、定員25名</dd>
                <dt style={{fontWeight:800}}>基本曜日</dt><dd style={{margin:0}}>木曜18:00〜19:30／原則月3回</dd>
                <dt style={{fontWeight:800}}>開催地域</dt><dd style={{margin:0}}>仙台市太白区を予定。会場利用許可と日程は確認中</dd>
                <dt style={{fontWeight:800}}>料金</dt><dd style={{margin:0}}>入会金11,500円（U12と共通）／月9,900円・年払い99,000円（税込）。2027年1月からの料金です。参加条件確認後に正式案内</dd>
                <dt style={{fontWeight:800}}>体験</dt><dd style={{margin:0}}>1回1,500円（税込）。入会した場合は入会金から差し引きます。日程は調整中のため、まずは無料相談からご連絡ください</dd>
                <dt style={{fontWeight:800}}>受付状況</dt><dd style={{margin:0}}>無料相談を受付中／体験の日程・会場の利用許可は確認中</dd>
              </dl>
              <a href={intake} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-u15-interest" style={basicButton}>U15の体験を相談 →</a>
              <p style={{fontSize:13,margin:"17px 0 0"}}><a href="/ja/u15-skill-up" style={{color:navy}}>U15の育成内容を見る →</a></p>
            </article>
          </div>
          <p style={{fontSize:13,color:muted,lineHeight:1.9,margin:"20px 0 0"}}>どちらのクラスも、所属チームを変えずに相談できます。希望する曜日をフォームでお知らせください。ただし、実際の開講や体験日時は施設の利用許可・安全な受入体制を確認できた場合に限ります。土日の定期開催も確定していません。</p>
          <p style={{fontSize:13,color:muted,lineHeight:1.9,margin:"10px 0 0"}}>※新しい曜日・学年別の枠は、会場、指導者、安全管理、定員を確認してから募集します。お問い合わせ数だけで開講や参加を確約しません。</p>
        </div>
      </section>

      <section id="fees" style={{padding:"54px 22px 60px",background:"#fff",borderTop:"1px solid #e9e6e1"}} aria-labelledby="school-fees">
        <div style={{maxWidth:1080,margin:"0 auto"}}>
          <p style={{fontSize:12,letterSpacing:2,color:"#704f2d",fontWeight:800}}>FEES &amp; PAYMENT</p>
          <h2 id="school-fees" style={{fontSize:"clamp(26px,3.5vw,39px)",letterSpacing:"-.035em",margin:"8px 0 14px"}}>料金とお支払い。</h2>
          <p style={{fontSize:15,lineHeight:1.9,color:"#4c4a48",maxWidth:820}}>2027年1月からの料金です。入会金はU12・U15共通です。こちらは入会のご案内を受けた方のお支払いページです。初回のご案内は、会場・日程が確定した後にメールでお送りします。相談・体験の前に決済する必要はありません。</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:14,marginTop:24}}>
            <article style={{border:"1px solid #e6e1d9",padding:"clamp(22px,2.9vw,32px)"}}>
              <p style={{fontSize:12,letterSpacing:2,fontWeight:800,color:"#704f2d"}}>ENROLLMENT / 共通</p>
              <h3 style={{fontSize:24,margin:"6px 0 10px"}}>入会金</h3>
              <p style={{fontSize:26,fontWeight:800,margin:"0 0 14px"}}>11,500円<span style={{fontSize:13,fontWeight:600}}>（税込・初回のみ）</span></p>
              <a href={schoolEnrollmentFeePaymentLink.url} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-fees-enrollment" style={basicButton}>入会金のお支払い →</a>
              <p style={{fontSize:13,lineHeight:1.8,color:"#6d5d42",margin:"14px 0 0"}}>有料体験（1,500円）を済ませた方には、体験料を差し引いた金額の専用お支払いページを個別にご案内します。</p>
            </article>
            <article style={{border:"1px solid #e6e1d9",padding:"clamp(22px,2.9vw,32px)"}}>
              <p style={{fontSize:12,letterSpacing:2,fontWeight:800,color:"#704f2d"}}>ELEMENTARY / U12</p>
              <h3 style={{fontSize:24,margin:"6px 0 10px"}}>U12 月会費・年会費</h3>
              <p style={{fontSize:26,fontWeight:800,margin:"0 0 14px"}}>月8,900円<span style={{fontSize:13,fontWeight:600}}>（税込）</span>／年89,000円<span style={{fontSize:13,fontWeight:600}}>（税込・2か月分無料）</span></p>
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                <a href={u12SchoolMonthlyPaymentLink.url} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-fees-u12-monthly" style={basicButton}>U12 月会費のお支払い →</a>
                <a href={u12SchoolAnnualPaymentLink.url} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-fees-u12-annual" style={secondary}>U12 年会費のお支払い →</a>
              </div>
            </article>
            <article style={{border:"1px solid #e6e1d9",padding:"clamp(22px,2.9vw,32px)"}}>
              <p style={{fontSize:12,letterSpacing:2,fontWeight:800,color:"#704f2d"}}>GRADE 6–U15</p>
              <h3 style={{fontSize:24,margin:"6px 0 10px"}}>U15 月会費・年会費</h3>
              <p style={{fontSize:26,fontWeight:800,margin:"0 0 14px"}}>月9,900円<span style={{fontSize:13,fontWeight:600}}>（税込）</span>／年99,000円<span style={{fontSize:13,fontWeight:600}}>（税込・2か月分無料）</span></p>
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                <a href={u15SchoolMonthlyPaymentLink.url} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-fees-u15-monthly" style={basicButton}>U15 月会費のお支払い →</a>
                <a href={u15SchoolAnnualPaymentLink.url} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-fees-u15-annual" style={secondary}>U15 年会費のお支払い →</a>
              </div>
            </article>
          </div>
          <p style={{fontSize:13,color:muted,lineHeight:1.9,margin:"18px 0 0"}}>お支払いはStripeの決済ページで行います。解約・返金の条件は決済画面と<a href="/ja/policies#cancellation" style={{color:navy}}>RBAのキャンセル・返金方針</a>に表示します。既存会員の方の料金は、契約時の条件のままです。</p>
        </div>
      </section>

      <section style={{padding:"48px 22px",background:"#f3f0ea",borderTop:"1px solid #e3ddd4"}} aria-labelledby="school-parent-check">
        <div style={{maxWidth:1080,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(265px,1fr))",gap:28,alignItems:"start"}}>
          <div>
            <p style={{fontSize:12,fontWeight:800,letterSpacing:2,color:"#7d603f"}}>BEFORE YOU DECIDE</p>
            <h2 id="school-parent-check" style={{fontSize:"clamp(26px,3.7vw,37px)",margin:"10px 0 16px"}}>体験する前に、知ってほしいこと。</h2>
            <p style={{fontSize:15,lineHeight:1.9,color:"#3d382f"}}>クラスの雰囲気、指導の考え方、通える曜日、実際の会場・費用。本人が楽しく続けられるかを、ご家庭と一緒に確認します。</p>
          </div>
          <div style={{background:"#fff",padding:"22px 25px",border:"1px solid #ddd3bd"}}>
            <p style={{fontSize:13,fontWeight:850,margin:"0 0 12px"}}>体験相談で確認する4項目</p>
            <ol style={{paddingLeft:22,margin:0,color:"#3d382f",lineHeight:2,fontSize:15}}>
              <li>学年・これまでのバスケ経験</li>
              <li>普段のチーム活動・希望曜日</li>
              <li>参加できる体験日と会場</li>
              <li>体験費用・入会後の会費と規約</li>
            </ol>
            <a href={intake} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-checklist-interest" style={{...basicButton,marginTop:18}}>無料相談フォームへ →</a>
          </div>
        </div>
      </section>

      <section className={styles.process} aria-labelledby="school-how-to-join">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>START WITH A CONVERSATION</p>
          <h2 id="school-how-to-join">体験・入会まで、3つのステップ。</h2>
          <div className={styles.steps}>
            {steps.map(([num,title,description])=><article key={num}>
              <span aria-hidden="true">{num}</span><h3>{title}</h3><p>{description}</p>
            </article>)}
          </div>
          <a className={styles.inlineCta} href={intake} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-steps-interest">保護者の方はこちらから無料相談 →</a>
        </div>
      </section>

      <section style={{maxWidth:1080,margin:"0 auto",padding:"60px 22px 54px"}}>
        <p style={{fontSize:12,letterSpacing:2,color:"#704f2d",fontWeight:800}}>SEE · DECIDE · ACT</p>
        <h2 style={{fontSize:"clamp(26px,3.5vw,39px)",margin:"10px 0 22px"}}>技術だけで終わらない。</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(215px,1fr))",gap:16}}>
          {pillars.map(([title,description],i)=><article key={title} style={{borderTop:"2px solid #B39A62",padding:"15px 3px"}}><p style={{fontSize:13,color:"#76502c",fontWeight:800}}>0{i+1}</p><h3 style={{fontSize:25,margin:"8px 0"}}>{title}</h3><p style={{lineHeight:1.85,margin:0,color:"#4c463c"}}>{description}</p></article>)}
        </div>
      </section>

      <section style={{padding:"45px 22px",background:"#EFE9DC",borderTop:"1px solid #ddd3bd"}}>
        <div style={{maxWidth:1080,margin:"0 auto"}}>
          <p style={{fontSize:12,letterSpacing:2,color:"#5d564a",fontWeight:800}}>CLUB TEAM / DIFFERENT PROGRAMME</p>
          <h2 style={{fontSize:"clamp(26px,3.8vw,40px)",margin:"8px 0 12px",color:navy}}>U15男子クラブチームを探している方へ。</h2>
          <p style={{lineHeight:1.9,maxWidth:850,color:"#3d382f"}}>GREAM仙台は2026年に発足したU15男子クラブで、仙台市太白区を中心に活動します。皆でバスケを楽しみながら練習・試合・交流に取り組むチームです。こちらのU15 SKILL UP SCHOOLとは料金・申込先・練習枠が別です。クラブの曜日と会場は参加相談後にご案内します。</p>
          <a href="/ja/gream-sendai" data-growth-id="sendai-school-to-gream-club" style={basicButton}>GREAM仙台U15クラブの詳細・参加相談 →</a>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="sendai-school-faq">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>FOR PARENTS</p>
          <h2 id="sendai-school-faq">体験前によくあるご質問。</h2>
          <div className={styles.faqList}>
            {questions.map(([question,answer])=><details key={question}>
              <summary>{question}</summary><p>{answer}</p>
            </details>)}
          </div>
          <p className={styles.programmeChoice}>GREAM仙台はスクールではなくU15男子クラブチームです。クラブを希望する場合は <a href="/ja/gream-sendai" data-growth-id="sendai-school-faq-gream">GREAM仙台の参加相談</a>へお進みください。</p>
        </div>
      </section>
      <section style={{background:navy,color:"#fff",padding:"50px 22px 68px"}}>
        <div style={{maxWidth:1080,margin:"0 auto"}}>
          <h2 style={{fontSize:"clamp(26px,3.5vw,38px)",lineHeight:1.35,margin:"0 0 13px"}}>まずは、通えるか相談する。</h2>
          <p style={{fontSize:15,color:"#E8E2D4",lineHeight:1.9,maxWidth:755}}>学年、希望する曜日、お住まいのおおよそのエリアを入力すれば十分です。保護者のメールアドレスへ開催条件をご案内します。今すぐ入会や決済をする必要はありません。</p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:23}}>
            <a href={intake} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-final-interest" style={{...basicButton,background:"#fff",color:navy}}>体験・参加相談フォーム →</a>
            <a href={u15} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-u15-form" style={{...secondary,background:"transparent",color:"#fff",borderColor:"#B39A62"}}>U15の正式申込について確認する →</a>
          </div>
          <p style={{fontSize:12,color:"#CFC8B8",lineHeight:1.8,marginTop:18}}>体験の受入日・会場と参加条件をご確認いただく前に、月額決済を繰り返す必要はありません。決済でお困りの場合は <a style={{color:"#fff"}} href="mailto:riot.training.base@gmail.com">RBAへお問い合わせ</a>ください。</p>
        </div>
      </section>
      <div className={styles.mobileCta} role="region" aria-label="体験相談へ進む">
        <span>仙台U12・U15スクール<br/><strong>保護者の無料相談</strong></span>
        <a href={intake} target="_blank" rel="noopener noreferrer" data-growth-id="sendai-school-mobile-interest">体験を相談 →</a>
      </div>
    </main>
  </SiteFrame>;
}
