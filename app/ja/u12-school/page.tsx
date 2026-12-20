import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { GrowthClickTracking } from "@/components/growth-click-tracking";
import { programmeSsot } from "@/lib/programme-ssot";
import { sendaiU12FeeCopy } from "@/lib/sendai-u12-fee-copy";
const u12Fees=sendaiU12FeeCopy(programmeSsot["sendai-u12-school"]);

const url = "https://riotbasketballacademy.com/ja/u12-school";
const inquiry = "mailto:riot.training.base@gmail.com?subject=RBA%20%E4%BB%99%E5%8F%B0U12%20%E8%8C%82%E5%BA%AD%E5%8F%B0%E3%82%B9%E3%82%AF%E3%83%BC%E3%83%AB%E4%BD%93%E9%A8%93%E7%9B%B8%E8%AB%87";

export const metadata: Metadata = {
  title: "仙台U12バスケットボールスクール｜茂庭台小学校｜RBA",
  description: "Riot Basketball Academyが仙台市太白区・茂庭台小学校で準備するU12バスケットボールスクール。小学生向け。原則金曜日18:00〜19:30、月3回を基本とします。"+u12Fees.ja+"",
  alternates: { canonical: url },
  openGraph: {
    title: "RBA 仙台U12スクール｜茂庭台小学校",
    description: "仙台市太白区・茂庭台小学校を会場候補に計画。金曜18:00〜19:30（月3回）を基本に計画。体験日・開始時期は個別にご案内します。"+u12Fees.ja+"",
    url,
    siteName: "Riot Basketball Academy",
    type: "website",
  },
};

const points = [
  ["見る", "相手、味方、スペースを見て、今何が起きているかを理解します。"],
  ["判断する", "状況に合わせ、運ぶ・パスする・攻める・守るを自分で選びます。"],
  ["ゲームで試す", "少人数のゲームで試し、次のプレーへつなげます。"],
] as const;

export default function SendaiU12SchoolPage() {
  return <SiteFrame locale="ja"><GrowthClickTracking />
    <section style={{background:"#282725",color:"#fff",padding:"clamp(48px,7vw,96px) 6vw"}}>
      <div style={{maxWidth:1060,margin:"0 auto"}}>
        <p style={{fontSize:12,fontWeight:800,letterSpacing:3,color:"#c9a86a"}}>RIOT BASKETBALL ACADEMY / SENDAI U12</p>
        <h1 style={{fontSize:"clamp(32px,5vw,62px)",lineHeight:1.24,margin:"16px 0 20px"}}>仙台U12スクール<br/>茂庭台での開講を準備中。</h1>
        <p style={{fontSize:"clamp(16px,2vw,20px)",lineHeight:1.9,maxWidth:800}}>仙台市太白区の茂庭台小学校を会場候補として、U12年代の子どもたちが学べるスクールを計画しています。会場と日程はまだ決まっていません。決まり次第ここでお知らせします。所属チームを変えることを前提とせず、技術と判断をゲームの中で育てます。</p>
        <a href="https://form.jotform.com/263053122067044" target="_blank" rel="noopener noreferrer" data-growth-id="sendai-u12-free-consult" style={{display:"inline-block",background:"#fff",color:"#282725",padding:"15px 24px",marginTop:20,fontWeight:800,textDecoration:"none"}}>体験・参加を無料相談する →</a>
      </div>
    </section>
    <section style={{padding:"clamp(40px,6vw,76px) 6vw",background:"#f8f6f3",color:"#282725"}}>
      <div style={{maxWidth:1060,margin:"0 auto"}}>
        <p style={{fontSize:12,letterSpacing:2,fontWeight:800}}>SCHOOL INFORMATION</p>
        <h2 style={{fontSize:"clamp(27px,3vw,38px)",margin:"12px 0 26px"}}>仙台U12スクールのご案内</h2>
        <p style={{lineHeight:1.85,fontWeight:700,background:"#fff",border:"1px solid #e7e1d8",borderLeft:"4px solid #282725",padding:"14px 18px",margin:"0 0 26px"}}>開講準備中：金曜18:00〜19:30・月3回／茂庭台小学校（会場候補）。会場の利用条件を確認中です。料金は確定済み（入会金11,500円・月会費8,900円）。開催日が決まり次第、体験受付を開始します。</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}}>
          {[
            ["会場候補","茂庭台小学校（宮城県仙台市太白区）"],
            ["対象","U12年代の小学生（小学5年生も対象）"],
            ["基本スケジュール","原則金曜日 18:00〜19:30（月3回を基本）"],
            ["会費",u12Fees.ja],
          ].map(([label,value])=><article key={label} style={{padding:24,background:"#fff",border:"1px solid #e7e1d8"}}><p style={{fontSize:12,color:"#786952",fontWeight:800,margin:"0 0 12px"}}>{label}</p><p style={{fontSize:17,fontWeight:700,lineHeight:1.65,margin:0}}>{value}</p></article>)}
        </div>
        <p style={{lineHeight:1.85,color:"#746753",marginTop:24}}>基本の活動枠は金曜日18:00〜19:30を計画しています。会場の利用許可や学校行事・体育館の条件により変更・見送りとなる可能性があります。{u12Fees.ja}受け入れが決まってから、正式な料金と支払い方法をご案内します。それまでは新規の決済を行いません。</p>
        <p style={{lineHeight:1.85,color:"#746753",marginTop:14}}>ミニバスをやっている子も、そのまま参加できます。今のチームを辞める必要はありません。活動枠は金曜の夜を計画しているので、ミニバスの練習日と重なる場合は、相談のときに教えてください。</p>
      </div>
    </section>
    <section style={{padding:"clamp(40px,6vw,76px) 6vw",background:"#fff",color:"#282725"}}>
      <div style={{maxWidth:1060,margin:"0 auto"}}>
        <p style={{fontSize:12,letterSpacing:2,fontWeight:800}}>TOTAL COST</p>
        <h2 style={{fontSize:"clamp(27px,3vw,38px)",margin:"12px 0 18px"}}>初年度の総額で比べる。</h2>
        <p style={{lineHeight:1.85,color:"#746753",maxWidth:820}}>月謝だけでは比べられません。RBAのU12スクールは年会費がなく、初年度の総額は入会金と月謝の合計が目安になります。全国チェーンのスクールでは、月会費のほかに年会費やウエア代が別にかかる場合があります。</p>
        <div style={{overflowX:"auto",marginTop:22}}>
          <table style={{borderCollapse:"collapse",minWidth:560,width:"100%",fontSize:15}}>
            <thead><tr>{["項目","RBA U12スクール","全国チェーンのスクール（一例）"].map(h=><th key={h} style={{textAlign:"left",borderBottom:"2px solid #282725",padding:"10px 8px"}}>{h}</th>)}</tr></thead>
            <tbody>
              {[
                ["入会金","11,500円","8,300円"],
                ["月謝 × 12か月","8,900円 × 12 ＝ 106,800円","7,270〜8,290円 × 12 ＝ 87,240〜99,480円"],
                ["年会費","なし","8,080円"],
                ["ウエア一式","必要に応じて別途","約18,000円（別途）"],
                ["初年度総額の目安","118,300円＋ウエア","約121,620〜133,860円"],
              ].map(([a,b,c])=><tr key={a}><td style={{borderBottom:"1px solid #e7e1d8",padding:"10px 8px",fontWeight:700}}>{a}</td><td style={{borderBottom:"1px solid #e7e1d8",padding:"10px 8px"}}>{b}</td><td style={{borderBottom:"1px solid #e7e1d8",padding:"10px 8px"}}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p style={{fontSize:13,color:"#746753",lineHeight:1.7,marginTop:14}}>※ 金額は税込。全国チェーンのスクール（一例）の金額は公開情報に基づく目安で、地域・教室により異なります。RBAの金額は2026年12月1日以降の新規入会の料金です。</p>
      </div>
    </section>
    <section style={{padding:"clamp(44px,7vw,84px) 6vw",background:"#fff",color:"#282725"}}>
      <div style={{maxWidth:1060,margin:"0 auto"}}>
        <p style={{fontSize:12,letterSpacing:2,fontWeight:800}}>SEE · DECIDE · ACT</p>
        <h2 style={{fontSize:"clamp(27px,3vw,38px)",margin:"12px 0 26px"}}>覚えるだけで終わらないバスケットボール。</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16}}>
          {points.map(([title,body],i)=><article key={title} style={{borderTop:"3px solid #282725",padding:"20px 8px"}}><p style={{fontSize:12,color:"#8a7d67"}}>0{i+1}</p><h3 style={{fontSize:23,margin:"10px 0"}}>{title}</h3><p style={{lineHeight:1.85,color:"#746753"}}>{body}</p></article>)}
        </div>
      </div>
    </section>
    <section style={{padding:"48px 6vw",background:"#f6f3ed",color:"#282725"}}>
      <div style={{maxWidth:1060,margin:"0 auto"}}>
        <h2 style={{fontSize:"clamp(25px,3vw,36px)",margin:"0 0 14px"}}>茂庭台スクールへの参加・体験をご検討の方へ。</h2>
        <p style={{lineHeight:1.85}}>学年、現在のバスケットボール経験、体験参加のご希望をメールでお知らせください。正式な開催条件が整い次第、RBAからご案内します。</p>
        <a href="https://form.jotform.com/263053122067044" target="_blank" rel="noopener noreferrer" data-growth-id="sendai-u12-final-free-consult" style={{display:"inline-block",background:"#282725",color:"#fff",padding:"16px 24px",textDecoration:"none",fontWeight:800,marginTop:12}}>希望曜日・体験について無料相談 →</a>
        <p style={{fontSize:13,marginTop:14}}>メールでのご相談は <a href={inquiry}>こちら</a> からも受け付けています。</p>
        <p style={{fontSize:13,color:"#746753",lineHeight:1.7,marginTop:16}}>問い合わせは無料です。お問い合わせだけで入会や予約が確定することはありません。</p>
      </div>
    </section>
  </SiteFrame>;
}
