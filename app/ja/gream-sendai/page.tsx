import type { Metadata } from "next";
import { GreamAnnualPlan } from "@/components/gream-annual-plan";
import { ShizugawaCampReport } from "@/components/shizugawa-camp-report";
import { GreamBrandHeading } from "@/components/gream-brand-heading";
import { SiteFrame } from "@/components/site-frame";
import { CorporateSupportStrip } from "@/components/corporate-support-strip";
import { PhotoBand } from "@/components/photo-band";

const formUrl = "https://form.jotform.com/263082418714053";
const girlsUrl = "https://form.jotform.com/263083176331050";
const coachUrl = "https://form.jotform.com/263083569407060";
const pageUrl = "https://riotbasketballacademy.com/ja/gream-sendai";
const ink = "#121110";
const muted = "#595855";
const border = "#dddad3";
const panel = "#f5f2ea";

export const metadata: Metadata = {
  title: "仙台市太白区のU15クラブ｜GREAM仙台 メンバー募集",
  description: "GREAM仙台は2026年にスタートしたU15男子バスケットボールクラブです。仙台市太白区に会場を確保。2027年度の月会費は9,900円（税込）。女子U15の指導準備・指導スタッフの募集もご案内します。",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "GREAM仙台 U15｜男子メンバー・指導スタッフ募集／2027年女子U15準備中",
    description: "仙台市太白区に会場を確保。2026年発足のU15男子クラブ。仲間と楽しくバスケを続けながら成長しよう。2027年度会費9,900円（税込）。女子U15の活動も準備中。",
    url: pageUrl,
    type: "website",
    siteName: "Riot Basketball Academy",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }]
  },
  twitter: { card: "summary_large_image", title: "GREAM SENDAI U15｜メンバー募集", description: "1年後の成長を考える。仙台の男子U15バスケットボールクラブ。" }
};

const pillars = [
  { num: "01", en: "RECOGNIZE", title: "見る", description: "ボールだけを追わず、相手や仲間、空いている場所を見る。" },
  { num: "02", en: "DECIDE", title: "判断する", description: "その場に合わせて、シュート・ドライブ・パスを自分で選ぶ。" },
  { num: "03", en: "EXECUTE", title: "実行する", description: "練習で覚えた技術を、1対1から実際の試合へつなげる。" },
  { num: "04", en: "REFLECT", title: "修正する", description: "できたことも失敗したことも振り返り、次の練習に生かす。" }
] as const;

const roadmap = [
  ["09", "Foundation", "現状把握・基本動作・身体能力の確認"],
  ["10", "1on1 / Advantage", "1on1で優位性をつくる"],
  ["11", "Decision Making", "判断・トランジション・ゲーム理解"],
  ["12", "Team Concept", "スペーシング・オフボール・切り替え"],
  ["01", "Individual Development", "個人課題・シュート・フィニッシュ・S&C"],
  ["02", "Game Understanding", "2on2・3on3で見る・判断する"],
  ["03", "Competition", "対外試合・年度末評価（予定）"],
  ["04", "Re-Assessment", "再評価・年間目標の見直し"],
  ["05", "Advantage Creation", "1on1から少人数ゲームへ"],
  ["06", "Modern Fundamentals", "キャッチ・パス・シュートの再構築"],
  ["07", "Challenge", "夏季交流・対外試合（予定）"],
  ["08", "Development Camp", "合宿・年間評価（計画）"]
] as const;

const coaches = [
  ["櫻井 征典", "COACH", "2026年大会登録のコーチ"],
  ["結城 悟", "ASSISTANT COACH", "2026年大会登録のアシスタントコーチ"],
  ["西尾 優人", "REPRESENTATIVE / COACH", "RBA代表・2026年大会登録のアシスタントコーチ"]
] as const;

const faqs = [
  ["どんなクラブですか？", "2026年に始まった男子U15クラブです。仙台市太白区を中心に、仲間とバスケを楽しみながら成長することを大切にしています。U15スキルアップスクールとは別の活動です。"],
  ["練習日はいつですか？", "太白区を中心に練習会場を確保しています。週3回・各90分を基本に計画しており、実際の曜日と時間、会場の詳細は参加相談後にお伝えします。"],
  ["小学6年生でも相談できますか？", "はい、相談は可能です。ただし実際の活動参加・登録資格は学年やチームの受け入れ状況を確認してからご案内します。"],
  ["体験や入団相談は有料ですか？", "このフォームからの参加相談・入団希望の提出は無料で、送信だけで会費の請求や入団確定は生じません。体験実施日・体験費用・正式手続きは個別にご案内します。"],
  ["2027年度の月会費はいくらですか？", "男子U15クラブは月会費9,900円（税込）に決定しました。2026年度の現行会費は8,800円（税込）です。具体的な適用日や既存会員の取り扱いは個別にお知らせします。女子U15も2027年度の月会費は9,900円（税込）に決定しています。入会金などの初期費用は事前にご案内します。その他の費用は未定で、大会や合宿、遠征などは別途参加費がかかる場合があります。"],
  ["中学2・3年生や未経験でも相談できますか？", "はい。2026年発足のチームで、現在中学2・3年生は在籍していませんが、学年・経験を問わず入団相談は受け付けています。実際の参加可否は受入体制と登録条件を確認してお知らせします。"],
  ["チームの写真や動画はありますか？", "志津川育成キャンプの様子を、このページの開催レポートでご覧いただけます。"]
] as const;

const button = { display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 54, padding: "14px 24px", color: "#fff", background: ink, textDecoration: "none", fontWeight: 850, fontSize: 16, borderRadius: 3 } as const;

export default function GreamSendaiPage() {
  return <SiteFrame locale="ja">
    <main id="main-content" lang="ja" style={{ background: "#fff", color: ink }}>
      <section style={{ padding: "clamp(32px,5vw,64px) max(20px,6vw) 40px", background: ink, color: "#fff", borderBottom: "6px solid #dcd9d2" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ margin: "0 0 18px", fontSize: 12, fontWeight: 800, letterSpacing: 3, color: "#cccac3" }}>RIOT BASKETBALL ACADEMY / SENDAI · TAIHAKU / U15 BOYS CLUB</p>
          <GreamBrandHeading team="GREAM SENDAI" />
          <h2 style={{ fontSize: "clamp(24px,3.6vw,47px)", lineHeight: 1.25, fontWeight: 900, margin: "0 0 20px" }}>仙台・太白区で、<br/>一緒にバスケを楽しもう。</h2>
          <p style={{ maxWidth: 800, lineHeight: 1.9, fontSize: "clamp(16px,1.7vw,19px)", color: "#dfdbd5", margin: "0 0 30px" }}>GREAM仙台は、2026年に生まれたU15男子のバスケットボールクラブです。活動の中心は仙台市太白区。現在は中学2・3年生がいない、まだ新しいチームです。まずは仲間とバスケを楽しむこと。そこから一緒に、できることを増やしていきましょう。</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <a href="/ja/gream-sendai/monthly-trial" data-growth-id="gream-sendai-hero-trial" style={{ ...button, background: "#fff", color: ink }}>体験練習の詳細・希望登録 →</a>
            <a href={formUrl} target="_blank" rel="noopener noreferrer" data-growth-id="gream-sendai-club-hero-intake" style={{ ...button, border: "1px solid #7b7975", background: "transparent" }}>入団・参加相談をする ↗</a>
            <a href="#annual-plan-2027" style={{ ...button, border: "1px solid #7b7975", background: "transparent" }}>年間計画・遠征費を見る ↓</a>
            <a href="#programme" style={{ ...button, border: "1px solid #7b7975", background: "transparent" }}>活動内容を詳しく見る ↓</a>
          </div>
          <p style={{ margin: "22px 0 0", fontSize: 13, color: "#c1bfb8", lineHeight: 1.8 }}>参加相談は無料です。練習会場は確保しており、練習日や集合場所などの詳細は個別にご案内します。相談だけで入団や支払いは発生しません。</p>
        </div>
      </section>

      <section aria-labelledby="monthly-trial-cta" style={{background:"#f5f2ea",borderBottom:"1px solid #dddad3",padding:"38px max(20px,6vw)"}}>
        <div style={{maxWidth:1200,margin:"auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"18px 34px",alignItems:"center"}}>
          <div>
            <p style={{fontSize:12,letterSpacing:2.5,color:muted,fontWeight:900,margin:"0 0 9px"}}>MONTHLY THURSDAY TRIAL / PLANNING</p>
            <h2 id="monthly-trial-cta" style={{fontSize:"clamp(27px,3.6vw,43px)",lineHeight:1.2,margin:"0 0 12px"}}>木曜日の体験希望を受け付けています。</h2>
            <p style={{fontSize:15,lineHeight:1.9,color:muted,margin:0}}>毎月第3木曜日・18:00〜19:30を基本候補に計画中。体験会場は仙台市太白区内に確保済みで、施設名は保護者へ個別案内します。開催日時・体験条件は調整中です。まずは保護者から無料の希望登録をお願いします。</p>
          </div>
          <div><a href="/ja/gream-sendai/monthly-trial" data-growth-id="gream-monthly-trial-intake" style={button}>毎月木曜日の体験希望を登録する →</a></div>
        </div>
      </section>
      <PhotoBand src="/photos/clinic-players.jpg" alt="RBAのクリニックに参加した選手たちの集合写真" width={1280} height={853} en="ON THE COURT" ja="仙台の育成現場から"/>
      <GreamAnnualPlan team="sendai" />
      <ShizugawaCampReport team="sendai" />
      <section aria-labelledby="u12-pathway-cta" style={{background:"#fff",borderBottom:"1px solid #dddad3",padding:"40px max(20px,6vw)"}}>
        <div style={{maxWidth:1200,margin:"auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",alignItems:"center",gap:"20px 40px"}}>
          <div>
            <p style={{fontSize:12,letterSpacing:2.7,fontWeight:900,color:muted,margin:"0 0 10px"}}>2027 / U12 → U15 PATHWAY</p>
            <h2 id="u12-pathway-cta" style={{fontSize:"clamp(26px,3.6vw,42px)",letterSpacing:"-.035em",lineHeight:1.23,margin:"0 0 14px"}}>小学6年生と保護者の皆さまへ。</h2>
            <p style={{fontSize:16,lineHeight:1.85,color:muted,margin:0}}>卒団後もバスケを続けたい。中学校の部活動とクラブ、どちらを選ぼう。今すぐ決めなくて大丈夫です。練習、会費、体験、登録のことを分かりやすくまとめました。</p>
          </div>
          <div style={{display:"flex",justifyContent:"flex-start"}}>
            <a href="/ja/gream-sendai/u12-pathway" data-growth-id="gream-sendai-u12-pathway" style={{...button,minWidth:250}}>小6・保護者向け進路ガイドを見る →</a>
          </div>
        </div>
      </section>
      <section style={{ background: "#edeae2", borderBottom: "1px solid "+border, padding: "25px max(20px,6vw)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 22 }}>
          {[
            ["カテゴリー", "U15男子クラブ"],
            ["練習拠点", "仙台市太白区・会場確保済み"],
            ["2027年度の月会費", "9,900円（税込）・決定"],
            ["通常練習", "週3回・各90分を基本に計画。具体的な日時は個別案内"]
          ].map(([label,value])=><div key={label}><p style={{ fontSize: 12, letterSpacing: 2, color: muted, fontWeight: 800, margin: "0 0 8px" }}>{label}</p><strong style={{ fontSize: "clamp(18px,2.2vw,25px)", lineHeight: 1.4 }}>{value}</strong></div>)}
        </div>
      </section>

      <section style={{ padding: "36px max(20px,6vw)", background: "#f5f2ea", borderBottom: "1px solid #dddad3" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 18, alignItems: "center" }}>
          <div><p style={{ letterSpacing: 3, fontSize: 12, fontWeight: 900, color: muted }}>2026 FIRST SEASON</p><h2 style={{ fontSize: "clamp(28px,4vw,44px)", lineHeight: 1.15, margin: "6px 0 14px" }}>新しいチームを、<br/>一緒に育てていこう。</h2></div>
          <div style={{ fontSize: 16, lineHeight: 1.9, color: muted }}>
            <p style={{ marginTop: 0 }}>2026年に始まったクラブです。いまは中学2・3年生が在籍していないので、学年に関係なく、一人ひとりがチームづくりに参加できます。練習も試合も、まずはバスケットボールが好きだという気持ちを大切にします。</p>
            <p style={{ marginBottom: 0 }}><strong>活動の中心は仙台市太白区。</strong> 会場は確保済みです。実際に活動する日時や会場の詳細は、参加希望の方にご案内します。</p>
          </div>
        </div>
      </section>

      <section id="programme" style={{ padding: "76px max(20px,6vw)", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ letterSpacing: 3, fontSize: 12, fontWeight: 900, color: muted }}>OUR DEVELOPMENT PHILOSOPHY</p>
          <h2 style={{ fontSize: "clamp(33px,5vw,64px)", lineHeight: 1.04, letterSpacing: "-.04em", margin: "12px 0 20px" }}>まず、バスケを楽しむ。<br/>その先に、成長と挑戦がある。</h2>
          <p style={{ fontSize: 18, lineHeight: 1.95, color: muted, maxWidth: 850, margin: "0 0 34px" }}>上手な選手だけが楽しめるチームにはしたくありません。初めてできたプレーを喜んだり、失敗した仲間に声をかけたり。練習も試合も、みんなでバスケットボールを楽しみたいと考えています。勝つことも大切にしながら、一人ひとりが成長できる環境をつくります。</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 1, background: "#c3c1ba" }}>
            {pillars.map(p=><article key={p.num} style={{ background: panel, padding: "28px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: muted }}>{p.num} / {p.en}</span>
              <h3 style={{ fontSize: 32, margin: "22px 0 12px", letterSpacing: "-.04em" }}>{p.title}</h3>
              <p style={{ lineHeight: 1.85, color: muted, margin: 0 }}>{p.description}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section style={{ padding: "76px max(20px,6vw)", background: ink, color: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ letterSpacing: 3, fontSize: 12, fontWeight: 800, color: "#c4c2bb" }}>TRAIN / PLAY / ASSESS / ADJUST / CHALLENGE</p>
          <h2 style={{ fontSize: "clamp(32px,5vw,61px)", margin: "12px 0 30px", lineHeight: 1.04 }}>クラブ活動だから、<br/>経験を積み重ねられる。</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 13 }}>
            {[
              ["ゲームに直結する練習", "1on1・2on2・3on3・5on5をつなぎ、チーム戦術の前に一人ひとりの判断力を育てる。"],
              ["成長期に合う身体づくり", "減速・着地・方向転換、負荷と回復を考慮したS&Cで、無理なく競技を続ける土台をつくる。"],
              ["試合と交流", "対外試合や交流、合宿を成長の機会にします。実施日や参加条件は決まり次第お知らせします。"],
              ["振り返りと個人課題", "プレーの選択を観察し、良かった場面と改善する場面を次回の練習につなげる。"]
            ].map(([title,description])=><article key={title} style={{ padding: 24, border: "1px solid #575046" }}><h3 style={{ fontSize: 23, margin: "0 0 13px" }}>{title}</h3><p style={{ lineHeight: 1.85, color: "#d2cdc4", margin: 0 }}>{description}</p></article>)}
          </div>
        </div>
      </section>

      <section style={{ padding: "76px max(20px,6vw)", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ letterSpacing: 3, fontSize: 12, fontWeight: 800, color: muted }}>COACHING MEMBERS</p>
          <h2 style={{ fontSize: "clamp(32px,5vw,60px)", lineHeight: 1.05, margin: "12px 0 24px" }}>指導・運営メンバー</h2>
          <p style={{ lineHeight: 1.85, color: muted, maxWidth: 830, margin: "0 0 30px" }}>2026年秋の大会登録資料で確認できた指導者を掲載しています。実際の各練習回の担当、指導体制は活動日ごとにご案内します。</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14 }}>
            {coaches.map(([name,role,description])=><article key={name} style={{ border: "1px solid "+border, padding: "27px 24px", background: panel }}>
              <p style={{ color: muted, letterSpacing: 1.8, fontWeight: 800, fontSize: 12, margin: "0 0 20px" }}>{role}</p>
              <h3 style={{ fontSize: 29, margin: "0 0 13px" }}>{name}</h3>
              <p style={{ color: muted, fontSize: 14, lineHeight: 1.8, margin: 0 }}>{description}</p>
            </article>)}
          </div>
          <div style={{ marginTop: 20, borderLeft: "4px solid "+ink, background: "#f5f2ea", padding: 20, lineHeight: 1.85, color: muted }}>
            2026年にスタートしたチームで、現在は中学2・3年生が在籍していません。これから加わる仲間も歓迎します。選手の氏名や学校などの個人情報は掲載していません。志津川育成キャンプの様子は、このページの開催レポートで紹介しています。
          </div>
        </div>
      </section>

      <section style={{ padding: "76px max(20px,6vw)", background: panel }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ letterSpacing: 3, fontSize: 12, fontWeight: 800, color: muted }}>ANNUAL DEVELOPMENT PLAN / SEP 2026 – AUG 2027</p>
          <h2 style={{ fontSize: "clamp(32px,5vw,60px)", margin: "10px 0 20px" }}>年間を通じて、学びをつなぐ。</h2>
          <p style={{ color: muted, lineHeight: 1.85, maxWidth: 870, margin: "0 0 30px" }}>年間活動計画に基づく育成テーマです。試合・遠征・合宿の実施日は大会日程や施設状況によって変更され、参加確約ではありません。</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 12 }}>
            {roadmap.map(([month,english,detail],index)=><article key={index} style={{ background: "#fff", padding: "23px 21px", border: "1px solid "+border }}>
              <div style={{ display: "flex", gap: 15, alignItems: "baseline" }}><strong style={{ fontSize: 34, lineHeight: 1 }}>{month}</strong><span style={{ fontSize: 12, color: muted, letterSpacing: 1.1 }}>MONTH</span></div>
              <h3 style={{ fontSize: 17, margin: "17px 0 9px" }}>{english}</h3>
              <p style={{ color: muted, lineHeight: 1.75, margin: 0 }}>{detail}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section id="schedule" style={{ padding: "76px max(20px,6vw)", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ letterSpacing: 3, fontSize: 12, fontWeight: 800, color: muted }}>PRACTICE / FEES / ENTRY</p>
          <h2 style={{ fontSize: "clamp(32px,5vw,60px)", margin: "10px 0 26px" }}>練習・料金・入団まで。</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
            <article style={{ background: panel, border: "1px solid "+border, padding: "28px 25px" }}>
              <h3 style={{ fontSize: 25, margin: "0 0 16px" }}>通常練習について</h3>
              <p style={{ lineHeight: 1.85, color: muted }}>週3回、1回90分の練習を基本に考えています。<strong>練習会場は確保済みです。</strong>曜日や開始時間など、実際の参加に必要な情報は入団前に詳しくご案内します。</p>
              <p style={{ lineHeight: 1.8, fontWeight: 800 }}>主な活動場所：仙台市太白区（会場確保済み・詳細は個別案内）</p>
              <p style={{ color: muted, fontSize: 14, lineHeight: 1.8 }}>※木曜18:00〜19:30の「RBA U15 SKILL UP SCHOOL」は別事業です。クラブの確定練習枠ではありません。</p>
            </article>
            <article style={{ background: panel, border: "1px solid "+border, padding: "28px 25px" }}>
              <h3 style={{ fontSize: 25, margin: "0 0 16px" }}>活動費について</h3>
              <p style={{ fontSize: 39, fontWeight: 900, margin: "0 0 8px" }}>9,900円 <span style={{ fontSize: 15 }}>／月（税込）・2027年度の決定額</span></p>
              <p style={{ lineHeight: 1.85, color: muted }}>2027年度の男子U15クラブの月会費は<strong>9,900円（税込）に決定</strong>しました。2026年度の会費は8,800円（税込）です。新料金の適用開始日や既存会員への切り替え方法は、個別にご案内します。入会時の費用と、遠征・合宿等の参加費は事前にお知らせします。</p>
            </article>
            <article style={{ background: panel, border: "1px solid "+border, padding: "28px 25px" }}>
              <h3 style={{ fontSize: 25, margin: "0 0 16px" }}>参加対象と受付</h3>
              <p style={{ lineHeight: 1.85, color: muted }}>基本対象はU15年代の男子選手です。現在中学2・3年生の在籍はありません。中学2・3年生の入団希望も含めて相談を受け付け、実際の受入条件は個別に確認します。小学6年生の参加もご相談ください。チーム経験や今の実力だけで可能性を決めません。</p>
              <p style={{ fontSize: 14, color: muted, lineHeight: 1.8 }}>相談フォームでは費用の決済は発生しません。正式な入団・継続課金は、条件と規約をご案内した後の別手続きです。</p>
            </article>
          </div>
        </div>
      </section>

      <section id="2027-fees" aria-labelledby="gream-fee-review-heading" style={{ padding: "55px max(20px,6vw)", background: "#f3f0e8", borderTop: "1px solid #dddad3", borderBottom: "1px solid #dddad3" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 22, alignItems: "start" }}>
          <div><p style={{ fontWeight: 900, fontSize: 12, letterSpacing: 2, color: muted, margin: "0 0 8px" }}>FEES / 2027 REVIEW</p><h2 id="gream-fee-review-heading" style={{ fontSize: "clamp(27px,4vw,43px)", margin: "0 0 15px" }}>2027年度の会費が決まりました。</h2><p style={{ fontSize: 16, lineHeight: 1.85, color: muted, margin: 0 }}>指導を続けられる体制をつくり、子どもたちが安心してバスケに取り組める環境を整えるための料金です。入会時の費用や実際の適用時期は、手続きの前にご説明します。</p></div>
          <div style={{ padding: "25px 24px", background: "#fff", border: "1px solid #dddad3", display: "grid", gap: 16 }}>
            <div><p style={{ fontSize: 12, color: muted, margin: "0 0 5px", fontWeight: 800 }}>2026年度の月会費（現行）</p><strong style={{ fontSize: 28 }}>8,800円／月 <span style={{ fontSize: 13 }}>税込</span></strong></div>
            <div style={{ borderTop: "1px solid #dddad3", paddingTop: 15 }}><p style={{ fontSize: 12, color: muted, margin: "0 0 5px", fontWeight: 800 }}>2027年度の月会費（決定）</p><strong style={{ fontSize: 19 }}>9,900円／月（税込）</strong><p style={{ fontSize: 14, lineHeight: 1.8, color: muted, margin: "7px 0 0" }}>月会費9,900円への改定は正式に決定しました。適用開始の具体的な時期や既存会員の変更手続きは、事前に個別案内します。手続き前に現在の契約や決済額を変更することはありません。</p></div>
          </div>
        </div>
      </section>

      <section style={{ padding: "76px max(20px,6vw)", background: ink, color: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 12, letterSpacing: 3, color: "#b3b1ab", fontWeight: 800 }}>SCHOOL OR CLUB?</p>
          <h2 style={{ fontSize: "clamp(29px,4.5vw,54px)", margin: "12px 0 25px", lineHeight: 1.08 }}>U15スキルアップとの違い。</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
            <article style={{ border: "1px solid #75736f", padding: 26 }}>
              <h3 style={{ fontSize: 26, margin: "0 0 10px" }}>GREAM SENDAI U15</h3>
              <p style={{ color: "#dedbd5", lineHeight: 1.85 }}>男子U15のクラブチーム。仲間と練習・試合・交流を楽しみながら成長します。2027年度の月会費は9,900円（税込）に決定しました。練習場所は確保済みで、詳しい日程は個別にご案内します。</p>
            </article>
            <article style={{ border: "1px solid #75736f", padding: 26 }}>
              <h3 style={{ fontSize: 26, margin: "0 0 10px" }}>RBA U15 SKILL UP SCHOOL</h3>
              <p style={{ color: "#dedbd5", lineHeight: 1.85 }}>所属チームを変えずに追加で学ぶスクール。毎週木曜18:00〜19:30、原則月3回。月額7,700円（税込）の別プログラムです。</p>
              <a href="/ja/u15-skill-up" style={{ color: "#fff", fontWeight: 800 }}>スキルアップスクールを見る →</a>
            </article>
          </div>
        </div>
      </section>

      <section id="girls-2027" style={{ padding: "72px max(20px,6vw)", background: "#f5f2ea", color: ink }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "28px 44px", alignItems: "start" }}>
          <div>
            <p style={{ letterSpacing: 3, fontWeight: 900, fontSize: 12, color: muted }}>GREAM SENDAI / GIRLS U15 / 2027</p>
            <h2 style={{ fontSize: "clamp(30px,4.6vw,55px)", lineHeight: 1.13, margin: "12px 0 22px" }}>2027年は、女子選手にも<br/>学びの場を広げたい。</h2>
            <p style={{ lineHeight: 1.92, fontSize: 17, color: muted }}>これまでの女子クリニックで培った育成経験と、着地・減速・方向転換などの身体づくりを組み合わせ、2027年の女子U15育成活動を準備します。競技の判断力と傷害リスク低減を目指す運動習慣を、一体として考えます。</p>
            <p style={{ lineHeight: 1.82, fontSize: 15, color: muted }}>練習日・担当コーチ・参加費・チーム登録などはこれから決めていきます。いまは入団の確定募集ではなく、ご関心のあるご家庭からの相談を受け付けています。</p>
          </div>
          <div style={{ background: "#fff", padding: "26px", border: "1px solid "+border }}>
            <p style={{ color: muted, fontSize: 13, fontWeight: 900, letterSpacing: 1.8 }}>2027年女子U15・事前相談</p>
            <h3 style={{ fontSize: 25, margin: "14px 0" }}>まずは、興味があることを教えてください。</h3>
            <p style={{ lineHeight: 1.8, color: muted }}>練習に参加してみたい、どんなチームになるか知りたい、というご相談を歓迎します。相談は無料です。</p>
            <a href="/ja/gream-sendai/girls" data-growth-id="gream-sendai-girls-interest" style={button}>女子U15専用ページを見る →</a>
            <p style={{fontSize:14,lineHeight:1.75,marginTop:16}}><a href={girlsUrl} target="_blank" rel="noopener noreferrer" style={{color:ink,fontWeight:800,textUnderlineOffset:3}}>無料の事前相談フォームへ直接進む ↗</a></p>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: muted, marginTop: 18 }}>女子U15の2027年度月会費は9,900円（税込）に決定しています。チームの正式設立・活動日・参加枠・初期費用などは調整中です。無料事前相談では課金されません。</p>
          </div>
        </div>
      </section>

      <section id="coaches-2027" style={{ padding: "72px max(20px,6vw)", background: ink, color: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "28px 50px", alignItems: "start" }}>
          <div>
            <p style={{ fontWeight: 900, letterSpacing: 3, fontSize: 12, color: "#c5c3bc" }}>JOIN THE COACHING TEAM</p>
            <h2 style={{ fontSize: "clamp(31px,4.8vw,58px)", lineHeight: 1.1, margin: "12px 0 20px" }}>一緒に子どもたちを<br/>育てるコーチを募集します。</h2>
            <p style={{ fontSize: 17, lineHeight: 1.9, color: "#ddd9d2" }}>男子U15の活動を支えながら、2027年からの女子指導にも取り組んでいきたいと考えています。経験だけでなく、子どもたちの話を聞き、学び続け、一緒にチームをつくっていけることを大切にしています。</p>
          </div>
          <div style={{ border: "1px solid #615f5b", padding: 25 }}>
            <h3 style={{ fontSize: 24, margin: "0 0 13px" }}>募集する役割</h3>
            <ul style={{ paddingLeft: 22, lineHeight: 2, color: "#e3e0da", fontSize: 16 }}>
              <li>男子U15クラブの指導・サポート</li>
              <li>2027年からの女子U15指導の準備・協力</li>
              <li>S&amp;C、選手の身体づくり、安全管理</li>
              <li>活動運営、練習・交流試合のサポート</li>
            </ul>
            <p style={{ color: "#d2cdc6", lineHeight: 1.8, fontSize: 14 }}>活動場所の中心は仙台市太白区です。担当日・役割・報酬・契約条件は、相談と面談を通じて決めます。応募の時点で採用や報酬を確約するものではありません。</p>
            <a href={coachUrl} target="_blank" rel="noopener noreferrer" data-growth-id="gream-sendai-coach-interest" style={{ ...button, color: ink, background: "#fff" }}>指導者・スタッフの応募相談をする ↗</a>
            <p style={{ color: "#d2cdc6", lineHeight: 1.75, fontSize: 13, margin: "17px 0 0" }}>メールにはお名前、希望する役割、指導経験、活動できる曜日、連絡先をご記載ください。未成年者の個人情報は送らないでください。</p>
          </div>
        </div>
      </section>

      <section id="join-steps" aria-labelledby="gream-join-title" style={{ padding: "70px max(20px,6vw)", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 12, fontWeight: 900, letterSpacing: 3, color: muted }}>HOW TO JOIN</p>
          <h2 id="gream-join-title" style={{ fontSize: "clamp(30px,5vw,55px)", margin: "12px 0 22px", lineHeight: 1.15 }}>入団までの流れは、3ステップ。</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 12 }}>
            {[
              ["01", "無料で相談する", "保護者の方がフォームで学年・希望曜日・相談内容を送信します。ここでは決済はありません。"],
              ["02", "練習条件と費用を確認", "RBAから活動日時・会場・受入条件・初期費用・規約をご案内。必要に応じ体験日を調整します。"],
              ["03", "納得して正式に入団", "保護者の同意と所定の登録・支払手続きを経て受付確定。フォーム送信だけでは入団になりません。"]
            ].map(([n,t,d])=><article key={n} style={{ padding: "25px 22px", background: "#f5f2ea", border: "1px solid #dddad3" }}><p style={{ fontSize: 12, fontWeight: 900, letterSpacing: 2, color: muted, margin: "0 0 13px" }}>{n} / ENTRY</p><h3 style={{ fontSize: 23, margin: "0 0 12px" }}>{t}</h3><p style={{ lineHeight: 1.85, color: muted, margin: 0 }}>{d}</p></article>)}
          </div>
          <a href={formUrl} target="_blank" rel="noopener noreferrer" data-growth-id="gream-sendai-steps-intake" style={{ ...button, marginTop: 24 }}>無料の参加相談フォームを開く ↗</a>
        </div>
      </section>

      <section style={{ padding: "76px max(20px,6vw)", background: panel }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 12, letterSpacing: 3, color: muted, fontWeight: 800 }}>FAQ</p>
          <h2 style={{ fontSize: "clamp(30px,5vw,54px)", margin: "10px 0 25px" }}>参加前によくある質問</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 12 }}>
            {faqs.map(([question,answer])=><article key={question} style={{ padding: "22px 23px", background: "#fff", border: "1px solid "+border }}>
              <h3 style={{ fontSize: 18, lineHeight: 1.5, margin: "0 0 10px" }}>{question}</h3><p style={{ lineHeight: 1.85, color: muted, margin: 0, fontSize: 15 }}>{answer}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section id="apply" style={{ padding: "80px max(20px,6vw) 100px", background: "#fff" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 12, letterSpacing: 3, fontWeight: 850, color: muted }}>JOIN GREAM SENDAI U15</p>
          <h2 style={{ fontSize: "clamp(34px,6vw,74px)", letterSpacing: "-.055em", lineHeight: 1.04, margin: "15px 0 24px" }}>一緒に、バスケを楽しもう。</h2>
          <p style={{ fontSize: 18, color: muted, lineHeight: 1.9, margin: "0 auto 32px", maxWidth: 760 }}>2026年に始まった新しいチームです。仙台市太白区を中心に、一緒にバスケを楽しむ仲間を募集中です。まずは保護者の方から、お気軽にご相談ください。練習日時や会費、入団の流れをご説明します。</p>
          <a href={formUrl} target="_blank" rel="noopener noreferrer" data-growth-id="gream-sendai-club-final-intake" style={button}>GREAM仙台 U15 参加相談・入団希望フォーム ↗</a>
          <p style={{ color: muted, fontSize: 13, lineHeight: 1.85, margin: "22px auto 12px", maxWidth: 700 }}>申込フォームへの入力は無料。送信のみで入団や参加枠は確定せず、決済も発生しません。未成年者は保護者が入力してください。</p>
          <p style={{ fontSize: 14, lineHeight: 1.85 }}>お問い合わせ：<a href="mailto:riot.training.base@gmail.com" style={{ color: ink, fontWeight: 800 }}>riot.training.base@gmail.com</a>　｜　<a href="/ja/policies" style={{ color: ink, fontWeight: 800 }}>参加・安全・個人情報の方針</a></p>
        </div>
      </section>
      <aside id="sponsor-film" aria-label="地域の企業・お店の皆さまへ" style={{ padding: "28px max(20px,6vw)", borderTop: "1px solid #dddad3", background: "#f5f2ea" }}>
        <div style={{ maxWidth: 1200, margin: "auto", display: "flex", flexWrap: "wrap", gap: "12px 32px", justifyContent: "space-between", alignItems: "center" }}>
          <div><h2 style={{ fontSize: 19, margin: "0 0 6px" }}>地域の企業・お店の皆さまへ</h2><p style={{ margin: 0, color: muted, lineHeight: 1.7, fontSize: 14 }}>GREAM仙台の活動を支える地域パートナーを募集しています。</p></div>
          <a href="/ja/gream-sendai/partners" data-growth-id="sendai-member-page-partners" style={{ color: ink, fontSize: 14, fontWeight: 800, padding: "12px 0", textUnderlineOffset: 4 }}>地域スポンサーのご案内 →</a>
        </div>
      </aside>
      <CorporateSupportStrip locale="ja" />
    </main>
  </SiteFrame>;
}