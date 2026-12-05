import styles from "./rba-service-showcase.module.css";

const services=[
 {id:"homecourt",tag:"01 / PLAYER DEVELOPMENT",title:"MY HOME COURT",lead:"クリニックで学んだことを、普段の練習へ。",description:"練習や試合を振り返り、次に取り組むテーマを見つける。所属チームを変えずに、次の目標や参加できる活動を見つけられます。",features:["無料RBA ID・活動検索・公開記事","参加履歴と振り返り","学ぶ → 試す → 次を決める"],price:"無料から / PLUS 月額3,300円",href:"/ja/my-homecourt",secondary:"/ja/homecourt-plus",secondaryLabel:"PLUSの提供内容・料金",cta:"MY HOME COURTを知る"},
 {id:"dhub",tag:"02 / COACH EDUCATION",title:"D-HUB COACH LAB",lead:"学びを、明日の練習に。",description:"毎週火曜20:00〜21:30のオンライン学習枠と実践課題を通じて、技術・戦術・練習設計を継続的に学ぶ指導者向けプログラム。",features:["年間48テーマ・12モジュールのカリキュラム","会員教材・実践ケース・ワークシート","練習設計・ゲーム理解・振り返り"],price:"月額3,300円（税込・自動更新）",href:"/ja/d-hub/coaches",secondary:"/ja/coaches",secondaryLabel:"指導者向け情報",cta:"教材・会員特典を見る"},
 {id:"journal",tag:"03 / EDITORIAL",title:"RBA JOURNAL",lead:"育成を、もっと深く知る。",description:"選手・保護者・指導者へ。技術だけでなく、育成環境やコーチングの考え方を読み解く公開記事。",features:["育成・指導・練習の考え方","公開記事から学ぶ"],price:"公開記事",href:"/ja/journal",secondary:"/ja/journal/coaches",secondaryLabel:"COACH JOURNAL",cta:"記事を読む"},
 {id:"torsten",tag:"04 / GLOBAL COACH CLINIC",title:"TORSTEN LOIBL",lead:"世界の指導現場から、日々の練習へ。",description:"2026年11月25日開催のVol.2は、シューターの育成・練習設計・ゲーム判断を扱った日本語逐次通訳付き特別講習。",features:["通常のD-HUB会費とは別企画","録画の販売・視聴条件は公式案内で確認"],price:"開催済み / 録画条件は詳細へ",href:"/ja/events/torsten-loibl-online-clinic",secondary:"/ja/d-hub/coaches",secondaryLabel:"継続的に学ぶ",cta:"講習内容を見る"},
 {id:"team",tag:"05 / TEAM DEVELOPMENT",title:"TEAM TRAINING",lead:"チームの課題に合わせた訪問指導。",description:"対象年代・人数・現場の課題に応じて、技術と判断を結びつけた訪問指導やクリニックを提案します。",features:["地域主催・チーム単位の相談","育成目標に応じたプログラム設計"],price:"参考：3時間33,000円〜 / 個別見積",href:"/ja/team-training",secondary:"/ja/clinic-request",secondaryLabel:"開催を無料で相談",cta:"チーム指導を見る"},
 {id:"japan",tag:"06 / INTERNATIONAL",title:"JAPAN EXPERIENCE",lead:"日本のコートで、新しい経験を。",description:"海外のクラブ・学校・アカデミー向けに、年代や人数、目標に合わせた合同練習や交流試合をご提案します。",features:["育成・交流のスポーツ企画","旅行手配は適格な事業者と別途確認"],price:"無料相談 / 企画別見積",href:"/ja/international/japan-experience",secondary:"/ja/international",secondaryLabel:"海外交流の全体像",cta:"日本遠征・交流を見る"}
] as const;

export function RbaServiceShowcase(){
 return <section id="rba-learning-services" className={styles.section} aria-labelledby="rba-service-title">
  <div className={styles.heading}><div><p className={styles.kicker}>THE RBA EXPERIENCE / 02</p><h2 id="rba-service-title">コートの外でも、<br/>成長は続く。</h2></div><p>クリニックやキャンプでの経験を、その後の成長につなげるためのサービスです。選手・保護者・指導者・チーム、それぞれに合う学び方をお選びください。</p></div>
  <div className={styles.grid}>{services.map((s,i)=><article key={s.id} data-service={s.id} className={styles.card}>
    <div className={styles.meta}><span>{s.tag}</span><span aria-hidden="true">0{i+1}</span></div>
    <h3>{s.title}</h3><strong>{s.lead}</strong><p>{s.description}</p>
    <ul>{s.features.map(feature=><li key={feature}>{feature}</li>)}</ul>
    <div className={styles.price}>{s.price}</div>
    <a className={styles.primary} href={s.href} data-growth-id={"home-service-"+s.id}>{s.cta}<span aria-hidden="true">↗</span></a>
    <a className={styles.secondary} href={s.secondary}>{s.secondaryLabel}<span aria-hidden="true">→</span></a>
  </article>)}</div>
  <p className={styles.note}>公開内容・有料会員の範囲、開催条件、契約・更新・解約条件は各公式案内をご確認ください。既存会員・入金済みの方は再登録や再決済をする必要はありません。</p>
  <a className={styles.all} href="/ja/services">すべての公式サービス・料金を比較する →</a>
 </section>;
}
