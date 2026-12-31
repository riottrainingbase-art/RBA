import type {Metadata} from "next";
import {SiteFrame} from "@/components/site-frame";
import {GrowthClickTracking} from "@/components/growth-click-tracking";
import styles from "./spec.module.css";

export const metadata:Metadata={
  title:"D-HUB COACH LAB の使い方・仕様｜週のリズム、練習プラン、ケース相談｜RBA",
  description:"D-HUB COACH LABを毎週使い続けるための仕様ページ。火曜セッションから週末の現場までの1週間のリズム、年代×時間×人数で引ける練習プランライブラリ、ケース相談の運用ルール、料金と認定コーチへの道筋をまとめました。",
  alternates:{canonical:"https://riotbasketballacademy.com/ja/d-hub/coaches/spec"},
  openGraph:{title:"明日の練習を、10分で組む。｜D-HUB COACH LAB 仕様",description:"指導者の1週間に組み込むための、D-HUB COACH LABの使い方と仕様。",url:"https://riotbasketballacademy.com/ja/d-hub/coaches/spec",type:"website"}
};

const navy="#0B1F3A";
const basicButton={display:"inline-flex",alignItems:"center",justifyContent:"center",minHeight:52,padding:"13px 20px",background:navy,color:"#fff",fontSize:15,fontWeight:800,textDecoration:"none",borderRadius:4} as const;
const secondary={...basicButton,background:"#fff",border:"1px solid #bbc7d3",color:navy} as const;

const rhythm=[
  {day:"火曜 20:00–21:30",title:"オンラインセッション",body:"週次セッション（年間48テーマ・12モジュール）に参加。聞くだけ参加・途中参加も可。欠席した週はアーカイブと要点シートで追えます。",time:"90分"},
  {day:"水曜",title:"次の練習を1枚引く",body:"練習プランライブラリから、年代・時間・人数・テーマで完成プランを引き、1枚シートを保存・印刷します。",time:"10分"},
  {day:"週末",title:"現場で試す",body:"プランに付いた「観察点」は1つだけ。選手の反応を見て、成功・失敗ではなく選択の変化を観察します。",time:"練習内"},
  {day:"日曜〜月曜",title:"3行メモを残す",body:"起きたこと／選手の反応／次に変えること。実践メモに残すと、翌週のケース共有の素材になります。",time:"5分"},
];

const planParts=[
  "目的と場面設定（年代・人数・コート条件）",
  "手順（時間配分つき）と難易度調整の方法",
  "観察点と声かけ例",
  "振り返りの問い、選手への一言、保護者への一言",
];

export default function Page(){
  return (
    <SiteFrame locale="ja">
      <GrowthClickTracking/>
      <main>
        <section style={{padding:"64px 22px 54px",background:"#F7F3EB"}}>
          <div style={{maxWidth:1080,margin:"0 auto"}}>
            <p style={{fontSize:12,letterSpacing:2.3,fontWeight:800,color:"#704f2d",margin:"0 0 14px"}}>D-HUB COACH LAB / SPEC</p>
            <h1 style={{fontSize:"clamp(30px,4.6vw,46px)",lineHeight:1.25,letterSpacing:"-.03em",margin:"0 0 18px",color:navy}}>明日の練習を、10分で組む。<br/>学びを、毎週のリズムに。</h1>
            <p style={{fontSize:15.5,lineHeight:2,color:"#475A73",maxWidth:820,margin:"0 0 28px"}}>
              D-HUB COACH LABは、忙しい指導者が「いつ・何を・何分で」使えばいいかまで決まっている継続学習です。
              このページでは、1週間の使い方、練習プランライブラリの仕様、ケース相談の運用ルール、料金と認定コーチへの道筋をまとめます。
              料金は月3,300円（税込・毎月自動更新）。申込だけでは課金されません。
            </p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              <a href="/ja/d-hub/join?program=coach_lab" style={basicButton} data-growth-click="dhub-spec-join">COACH LABに入会を申し込む</a>
              <a href="/ja/d-hub/coaches" style={secondary} data-growth-click="dhub-spec-coaches">COACH LABの内容を見る</a>
            </div>
          </div>
        </section>

        <section className={styles.band}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>WEEKLY RHYTHM</p>
            <h2>コーチの1週間は、この4つで回ります。</h2>
            <div className={styles.steps}>
              {rhythm.map((r,i)=>(
                <article key={r.day}>
                  <span>{`0${i+1} / ${r.day}`}</span>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                  <p style={{marginTop:10,fontWeight:800,color:"#ffbf9d"}}>目安：{r.time}</p>
                </article>
              ))}
            </div>
            <p className={styles.note}>
              ライブ参加は必須ではありません。欠席した週も、アーカイブ・要点シート・翌週の実践課題で同じ学習サイクル（学ぶ → 試す → 観察する → 持ち寄る）が回ります。
              セッション以外の接点は、週あたり合計15分以内に設計しています。月1回はケース検討会（60分）で、現場の悩みを持ち寄ります。
            </p>
          </div>
        </section>

        <section className={styles.light}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>PRACTICE LIBRARY</p>
            <h2>練習プランは「条件で引ける完成品」です。</h2>
            <p className={styles.lead}>
              ライブラリは、年代（U10／U12／U15）× 時間（15〜120分）× 人数 × テーマ（12モジュール）× コート条件で引けるように整理しています。
              現在の在庫は、会員限定記事70本以上・19領域、実践ケース8本、練習設計ワークシート4種。週次セッションで扱ったテーマは、そのままプランとして蓄積されていきます。
            </p>
            <div className={styles.cards}>
              <article>
                <span>PLAN FORMAT</span>
                <h3>1プランの構成</h3>
                <ul>{planParts.map(p=><li key={p}>{p}</li>)}</ul>
              </article>
              <article>
                <span>FREE / MEMBER</span>
                <h3>無料で試せる範囲（案）</h3>
                <p>
                  入会前は、無料の実践カードと公開セミナー、練習プラン月2本までを目安に公開する設計を進めています（線引きは案内開始時に確定します）。
                  会員はライブラリ全開放に加え、週次セッションとアーカイブ、毎週の実践課題が使えます。
                </p>
              </article>
              <article>
                <span>ON YOUR PHONE</span>
                <h3>スマホで完結</h3>
                <p>
                  プランの引き出し、1枚シートの表示・印刷、実践メモ、ケース相談まで、すべてスマートフォンで完結します。
                  金曜の夜に翌日の練習を組む、という使い方を前提にしています。
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.light} style={{background:"#fff"}}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>CASE LAB</p>
            <h2>一人で抱えないための、ケース相談のルール。</h2>
            <p className={styles.lead}>
              相談の入口と運用ルールを、あらかじめ決めて公開します。カテゴリは「保護者対応」「出場機会・選考」「怪我・成長期」「チーム運営」の4つです。
            </p>
            <div className={styles.cards}>
              <article>
                <span>MEMBER</span>
                <h3>通常会員の相談</h3>
                <p>BANDでケースを持ち寄り、指導者同士で検討します。月1回のケース検討会では、事前に集めたケースを参加者で検討し、RBAの視点で整理します。匿名での相談も可能です。</p>
              </article>
              <article>
                <span>PREMIUM</span>
                <h3>個別相談（月1件）</h3>
                <p>COACH LAB PREMIUM（月5,980円・通常会費を含む総額）では、月に1件、自分のチームの場面を個別に相談できます。場面の共有 → 次の練習案1枚 → 実践後の振り返り1往復、が流れです。現在は募集準備中です。</p>
              </article>
              <article>
                <span>RULES</span>
                <h3>相談の約束ごと</h3>
                <p>選手が特定できる情報の投稿は禁止です。映像は関係者の同意があるものに限ります。怪我・成長期については一般情報の範囲で扱い、診断や治療の判断は行いません。</p>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.light}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>PLANS</p>
            <h2>料金と、無料・有料の線引き。</h2>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead><tr><th>プラン</th><th>料金</th><th>使えること</th><th>状態</th></tr></thead>
                <tbody>
                  <tr>
                    <td><strong>Community（無料）</strong></td>
                    <td className={styles.price}>¥0</td>
                    <td>無料COACH JOURNAL、無料実践カード、公開セミナーの案内、練習プラン月2本まで（案）</td>
                    <td>公開中</td>
                  </tr>
                  <tr>
                    <td><strong>COACH LAB（Member）</strong></td>
                    <td className={styles.price}>月3,300円（税込）</td>
                    <td>毎週火曜20:00〜21:30のオンライン学習（年48テーマ）、会員教材・ライブラリ全開放、毎週の実践課題、BANDでのケース検討、月1回ケース検討会</td>
                    <td>販売中</td>
                  </tr>
                  <tr>
                    <td><strong>COACH LAB PREMIUM</strong></td>
                    <td className={styles.price}>月5,980円（税込）</td>
                    <td>Memberの全内容＋月1件の個別相談（通常会費を含む総額）</td>
                    <td>募集準備中</td>
                  </tr>
                  <tr>
                    <td><strong>自治体・学校向け</strong></td>
                    <td className={styles.price}>価格モデル（案）</td>
                    <td>90日パイロット研修（最大10名・終了時レポートつき）／法人ライセンス。詳しくはパートナーページへ</td>
                    <td><a href="/ja/d-hub/partners">パートナー向け案内</a></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className={styles.fineprint}>
              特別講習（ゲストコーチ登壇等）と録画は、月会費とは別企画です。料金・視聴期限は企画ごとに事前に明示します。
              D-HUBはRBA独自の継続学習プログラムであり、FIBA・WABC・JBAの資格取得講座や公認プログラムではありません。
            </p>
          </div>
        </section>

        <section className={styles.light} style={{background:"#fff"}}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>PATHWAY TO CERTIFIED</p>
            <h2>続けた先に、認定コーチへの道筋。</h2>
            <p className={styles.lead}>
              RBAでは、D-HUBでの学びを土台に、RBAクリニックを任せられる認定コーチの仕組みを準備しています。
              認定は受講料で買える肩書きではなく、実績と審査で判断します。募集の開始時期・条件は、確定次第このページと会員案内でお知らせします（現在は準備中です）。
            </p>
            <div className={styles.pathway}>
              <article><p className={styles.stage}>STEP 1</p><h3>D-HUB 会員</h3><p>週次セッションと実践課題を継続し、セーフガーディング研修を修了します。</p></article>
              <article><p className={styles.stage}>STEP 2</p><h3>Assistant Coach</h3><p>RBAセッションの補助に入り、安全確認やドリル運営を担います。</p></article>
              <article><p className={styles.stage}>STEP 3</p><h3>Certified Coach</h3><p>計画書・実技観察・映像レビュー等の審査を経て、RBAクリニックの単独指導へ。</p></article>
              <article><p className={styles.stage}>STEP 4</p><h3>Lead / Partner</h3><p>地域拠点の責任者、他コーチの観察評価、法人・クラブ単位の拠点運営へ。</p></article>
            </div>
            <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:30}}>
              <a href="/ja/d-hub/join?program=coach_lab" style={basicButton} data-growth-click="dhub-spec-join-bottom">まずは会員として始める</a>
              <a href="/ja/d-hub/partners" style={secondary} data-growth-click="dhub-spec-partners">自治体・学校・スポンサーの方はこちら</a>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
