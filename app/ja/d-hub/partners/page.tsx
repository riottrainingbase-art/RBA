import type {Metadata} from "next";
import {SiteFrame} from "@/components/site-frame";
import {GrowthClickTracking} from "@/components/growth-click-tracking";
import styles from "./partners.module.css";

export const metadata:Metadata={
  title:"D-HUB パートナー｜自治体・学校の指導者研修、ゲストコーチ登壇、スポンサー｜RBA",
  description:"D-HUBの法人・団体向け案内。自治体・学校向け90日パイロット研修（成果物と終了時レポートで定義）、ゲストコーチ特別講習の企画フォーマットと登壇相談、D-HUBスポンサーのメニュー案をまとめました。",
  alternates:{canonical:"https://riotbasketballacademy.com/ja/d-hub/partners"},
  openGraph:{title:"指導者の学びを、地域と一緒に。｜D-HUB パートナー",description:"自治体・学校の指導者研修、ゲストコーチ登壇、スポンサー協賛の案内。",url:"https://riotbasketballacademy.com/ja/d-hub/partners",type:"website"}
};

const navy="#0B1F3A";
const basicButton={display:"inline-flex",alignItems:"center",justifyContent:"center",minHeight:52,padding:"13px 20px",background:navy,color:"#fff",fontSize:15,fontWeight:800,textDecoration:"none",borderRadius:4} as const;
const secondary={...basicButton,background:"#fff",border:"1px solid #bbc7d3",color:navy} as const;

const pilotDeliverables=[
  {n:"01",t:"開始時ヒアリング＋課題整理シート",b:"担当者と30分。地域の指導者課題を整理し、90日の進め方を共有します。"},
  {n:"02",t:"オンライン研修 全6回",b:"隔週・録画あり。練習設計／年代別指導／保護者対応・セーフガーディング／怪我・成長期／試合の見方／振り返り。"},
  {n:"03",t:"そのまま使える練習プラン",b:"毎回、U12/U15向けの完成練習プランを配布。現場ですぐ使える形で渡します。"},
  {n:"04",t:"ケース相談 月1回",b:"現場の悩みを持ち寄る相談の場を、期間中に月1回開きます。"},
  {n:"05",t:"終了時レポート",b:"出席・実施内容・参加者の声・次年度提案をまとめた報告書。予算要求や事業説明の材料としてそのまま使える形で提出します。"},
];

const guestFormat=[
  {k:"形式",v:"オンライン特別講習 60〜90分。英語講義の場合は日本語逐次通訳つきの形式も選べます（開催実績のある形式です）"},
  {k:"テーマ",v:"育成年代の現場に直結する1テーマに絞り、登壇者と事前に書面で確定します"},
  {k:"対象と料金",v:"D-HUB会員と一般参加の線引き、料金の有無は企画ごとに事前に明示します。月会費に含まれるかどうかも必ず明記します"},
  {k:"録画",v:"許諾範囲内でのみ公開し、視聴期限を事前に明示します"},
  {k:"掲載",v:"登壇は、書面承諾・演題・公開範囲・写真使用許諾が確定してから掲載します。確定していない講師の名前は出しません"},
  {k:"謝礼・条件",v:"個別にご相談のうえ決定します。このページで金額を約束することはありません"},
];

export default function Page(){
  return (
    <SiteFrame locale="ja">
      <GrowthClickTracking/>
      <main>
        <section style={{padding:"64px 22px 54px",background:"#F7F3EB"}}>
          <div style={{maxWidth:1080,margin:"0 auto"}}>
            <p style={{fontSize:12,letterSpacing:2.3,fontWeight:800,color:"#704f2d",margin:"0 0 14px"}}>D-HUB / FOR PARTNERS</p>
            <h1 style={{fontSize:"clamp(30px,4.6vw,46px)",lineHeight:1.25,letterSpacing:"-.03em",margin:"0 0 18px",color:navy}}>指導者の学びを、<br/>地域と一緒に作る。</h1>
            <p style={{fontSize:15.5,lineHeight:2,color:"#475A73",maxWidth:840,margin:"0 0 28px"}}>
              D-HUBは、全国の育成指導者が毎週学び続けるRBAの指導者ネットワークです（週次セッション年48回・12モジュール、会員教材70本以上・19領域、特別講習の開催実績あり）。
              このページでは、自治体・学校向けの指導者研修、ゲストコーチの登壇、スポンサー協賛の3つの関わり方をまとめます。
            </p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              <a href="/ja/contact" style={basicButton} data-growth-click="dhub-partners-contact">相談・問い合わせをする</a>
              <a href="/ja/d-hub/coaches/spec" style={secondary} data-growth-click="dhub-partners-spec">指導者向けの仕様を見る</a>
            </div>
          </div>
        </section>

        <section className={styles.band}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>FOR MUNICIPALITIES &amp; SCHOOLS</p>
            <h2>90日パイロット研修 — 成果物で定義する指導者研修。</h2>
            <div className={styles.steps}>
              {pilotDeliverables.map(d=>(
                <article key={d.n}><span>{d.n}</span><h3>{d.t}</h3><p>{d.b}</p></article>
              ))}
            </div>
            <p className={styles.note}>
              対象は、自治体・学校が指名する地域クラブ・部活動指導者 最大10名（実名登録制）。
              価格モデル（案）は ¥99,000／90日・10名まで、継続は年契約 ¥330,000／年（案）です。価格は確定次第、正式な見積書でご案内します。
              最初の一歩は契約ではなく、30分の課題ヒアリングです。部活動の地域展開で「指導者の質をどう担保し、どう説明するか」という自治体の課題に、終了時レポートまで含めて応えます。
            </p>
            <p className={styles.note}>
              RBAのプログラムは青少年の育成と国際交流を目的とし、参加費・研修費は施設費・指導・運営の実費相当です。営利事業ではありません。
              料金区分の判断材料として、この前提をご確認ください。
            </p>
          </div>
        </section>

        <section className={styles.light}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>GUEST COACH SESSION</p>
            <h2>ゲストコーチ特別講習 — 登壇の型が決まっています。</h2>
            <p className={styles.lead}>
              国内外の指導者に登壇いただく特別講習は、次のフォーマットで企画します。登壇をご検討の指導者・所属先の方は、この型をご確認のうえご相談ください。
              開催実績として、2026年11月25日にトーステン・ロイブル氏（レバンガ北海道ヘッドコーチ）の特別講習「現代バスケットボールにおけるシューターの育成と活用」を開催しました。
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <tbody>
                  {guestFormat.map(g=>(
                    <tr key={g.k}><td style={{fontWeight:800,color:navy,whiteSpace:"nowrap"}}>{g.k}</td><td>{g.v}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.fineprint}>
              講師の選定では、プロ・代表・公認大会・育成現場における実績を、所属クラブや主催者等の公式記録で確認します。
              講師の所属・認定・経歴は本人の実績であり、RBAやD-HUBに対する公認・推薦・後援を意味しません。
            </p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:22}}>
              <a href="/ja/contact" style={basicButton} data-growth-click="dhub-partners-guest">登壇について相談する</a>
            </div>
          </div>
        </section>

        <section className={styles.light} style={{background:"#fff"}}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>SPONSOR</p>
            <h2>D-HUB スポンサー — 指導者というオーディエンスへ。</h2>
            <p className={styles.lead}>
              D-HUBの読者・会員は、選手や保護者ではなく、全国の育成年代の指導者です。チームの購買や進路に影響を持つ指導者層へ、
              学びの場を通じて継続的に届くことが、D-HUB協賛の価値です。以下はメニューの案です。内容・価格は相談のうえ正式にご案内します。
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead><tr><th>メニュー（案）</th><th>価格（案）</th><th>露出・価値</th></tr></thead>
                <tbody>
                  <tr>
                    <td><strong>D-HUB サポーター</strong></td>
                    <td className={styles.price}>¥110,000／年</td>
                    <td>このページへのロゴ掲載、会員向け案内でのご紹介</td>
                  </tr>
                  <tr>
                    <td><strong>研修・教材パートナー</strong></td>
                    <td className={styles.price}>¥150,000／年</td>
                    <td>サポーターの内容＋練習プラン・教材へのクレジット表記、ケース検討会の協賛表記</td>
                  </tr>
                  <tr>
                    <td><strong>特別講習パートナー</strong></td>
                    <td className={styles.price}>¥300,000／年</td>
                    <td>上記＋ゲストコーチ特別講習への冠協賛、自治体パイロット報告の場でのご紹介</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className={styles.fineprint}>
              価格は全て案です。RBA全体のスポンサー制度（大会協賛等）との組み合わせも可能です。まずは相談からご連絡ください。
            </p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:22}}>
              <a href="/ja/contact" style={basicButton} data-growth-click="dhub-partners-sponsor">スポンサーについて相談する</a>
              <a href="/ja/d-hub/coaches" style={secondary} data-growth-click="dhub-partners-coaches">COACH LABの内容を見る</a>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
