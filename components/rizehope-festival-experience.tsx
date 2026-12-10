import Image from "next/image";
import styles from "@/components/event-registration.module.css";

const event = "/ja/international/rizehope-japan-2027";
const home = "/ja/my-homecourt/participants";
const store = "/ja/store";
const overseas = "https://form.jotform.com/263325036938057";
const contact = "mailto:riot.training.base@gmail.com";
const shirt = "https://form.jotform.com/263334807284057";

export function RizehopeFestivalExperience({locale, open}: {locale:"ja"|"en";open:boolean}) {
 const ja = locale === "ja";
 const cards = ja ? [
  ["01 / TEAMS & PROGRAM", "出場チーム・大会プログラム", "正式承認と掲載許諾を得たチームのみ、対戦日程・会場案内とともに順次掲載します。現在は準備中です。"],
  ["02 / GAME PRESENTATION", "全選手が主役の大会演出", "全チーム紹介、MC・地域パフォーマンス、入場・閉会演出を計画。会場設備、安全、休息、出演条件の確認後に実施します。"],
  ["03 / MEDIA", "公式撮影・参加記録", "全選手に公平な撮影機会を計画。撮影・限定販売・公開・広告利用は別々の保護者同意で管理します。写真販売は未開始です。"],
  ["04 / FAN ZONE", "家族・地域の皆さまへ", "地域の協力店舗、シュート体験、フォトスポット等を検討中。利用可能区画・観覧条件・安全計画の確定後に公開します。"],
 ] : [
  ["01 / TEAMS & PROGRAM", "Teams and official programme", "Only formally accepted teams with publication permission will be listed. Fixtures and spectator details are being prepared."],
  ["02 / GAME PRESENTATION", "Every player matters", "Team introductions, MC, local performances and ceremonies are planned, subject to venue approval, safety and adequate player rest."],
  ["03 / MEDIA", "Official photos and participation records", "Equal opportunities for photos are planned. Photography, restricted sales, public use and advertising require separate guardian permissions. Photo sales are not open."],
  ["04 / FAN ZONE", "Families and local community", "Local partners, shooting activities and a photo spot are being explored. Details are subject to venue and safety approval."],
 ];
 return <section id="festival-experience" className={styles.section} lang={locale}>
   <p className={styles.kicker}>RIOT BASKETBALL ACADEMY / FESTIVAL EXPERIENCE</p>
   <h2>{ja?"試合の先に、次の成長を。":"More than a game."}</h2>
   <p><a className={styles.primary} href={ja?"/ja/international/rizehope-japan-2027/teams":"/international/rizehope-japan-2027/teams"}>{ja?"出場チーム・受付状況・協賛専用ページ":"Teams, entry status and partner hub"}</a></p>
   <div className={styles.grid}>{cards.map(([tag,title,body])=><article key={tag} className={styles.panel}><p className={styles.kicker}>{tag}</p><h3>{title}</h3><p>{body}</p></article>)}</div>
   <div id="shibata-community-festival" className={styles.panel}>
     <p className={styles.kicker}>SHIBATA / SENNAN COMMUNITY FESTIVAL</p>
     <h3>{ja?"バスケットボールから、地域のお祭りへ。":"From basketball to a community festival."}</h3>
     <p>{ja?"試合に出る選手だけでなく、ご家族や地域の皆さまにも楽しんでいただける2日間を目指し、仙南の食、ものづくり、地域文化を紹介する機会を準備しています。":"We are exploring a two-day celebration of basketball, local food, craftsmanship and culture for players, families and local residents."}</p>
     <div className={styles.grid}>
       {(ja ? [["食と物産","地域の菓子・農産加工品・軽食等の紹介や販売を検討。"],["文化とステージ","地域のチア・ダンス、音楽等の出演相談。"],["親子の体験","シュート体験、地域の仕事・ものづくりの紹介等を検討。"],["企業・団体の協力","現金協賛、物品・サービス協力、出店・地域発信の相談。"]] : [["Food and local products","Exploring local sweets, packaged foods and refreshments."],["Culture and performance","Enquiries from local cheer, dance and performance groups."],["Family experiences","Exploring shooting activities and local craftsmanship demonstrations."],["Community partnerships","Discuss sponsorship, in-kind support, vendors and local promotion."]]).map(([title,body])=><article key={title} className={styles.panel}><h4>{title}</h4><p>{body}</p></article>)}
     </div>
     <p className={styles.small}>{ja?"企画段階です。出店・食品提供・屋外利用・観覧・出演等は施設の許可、安全計画、必要な営業許可等の確認後に決定します。火気使用を前提とせず、店舗・団体・大学の参加や一般入場を確約するものではありません。":"All activities are in planning. Vendors, food service, outdoor use, spectators and performances depend on venue permission, safety planning and applicable permits. No open-flame activity is assumed. No vendor, university, partner or public admission is confirmed."}</p>
     {open && <div className={styles.grid}>
       <a className={styles.primary} href="https://form.jotform.com/263334944010046">{ja?"地域のお店・出店の無料相談":"Local vendor enquiry (free)"}</a>
       <a className={styles.secondary} href="https://form.jotform.com/263222129730046">{ja?"企業協賛・地域連携の無料相談":"Sponsorship and community enquiry (free)"}</a>
       <a className={styles.secondary} href="https://form.jotform.com/263334797237063">{ja?"チア・ダンス出演の無料相談":"Performance enquiry (free)"}</a>
     </div>}
     <p className={styles.small}>{ja?"相談のみで予約・決済・契約は発生しません。正式な開催内容は確定後に発表します。":"Enquiries do not create a booking, payment or contract. Confirmed details will be announced separately."}</p>
   </div>
   <div id="team-budget-support" className={styles.panel}>
     <p className={styles.kicker}>TEAM PLANNING / RBA SPORTS SUPPORT</p>
     <h3>{ja?"チームの予算・追加指導も相談できます":"Plan your team's sporting experience"}</h3>
     {ja ? <>
       <p>国内チーム参加費66,000円（税込）を参加選手数で単純に割った場合、8名なら1名8,250円、10名なら6,600円、12名なら5,500円です。あくまで負担額の参考であり、参加人数の規定や個人参加料金ではありません。</p>
       <p>前日・大会後の追加クリニック、練習試合、チーム単位のスポーツ運営支援などもご相談いただけます。希望内容に応じ、競技参加費とは別に見積もります。</p>
     </> : <>
       <p>Ask about optional coaching sessions, additional practice games or host-side sporting coordination before or after the festival. RBA will prepare a separate sports-services quotation once your schedule, roster size and needs are known.</p>
       <p lang="zh-Hant">如有賽前或賽後訓練、交流賽或體育活動支援需求，可另外提出，由 RBA 確認內容及費用後提供書面報價。</p>
     </>}
     <p className={styles.small}>{ja?"追加指導は任意です。宿泊・交通・旅行関連サービスは別契約・別決済となります。見積相談は無料で、予約や決済を伴いません。":"Optional sports services are separate from the competition fee. Accommodation, transportation and travel services are separately contracted and paid to appropriate providers. Enquiries are free and do not book or charge anything."}</p>
     {open && <a className={styles.primary} href="https://form.jotform.com/263277680404056">{ja?"チームの遠征・追加指導を相談する（無料）":"Request a team planning quotation (free) / 團隊行程諮詢"}</a>}
   </div>
   {!ja && <div id="festival-business-opportunities" className={styles.panel}>
     <p className={styles.kicker}>PARTNERSHIPS / FESTIVAL COMMUNITY</p>
     <h3>Support youth basketball in Miyagi</h3>
     <p>Festival-specific sponsorship proposals: Main Partner JPY 300,000; Official Partner JPY 150,000; Community Partner JPY 100,000. Rights, tax treatment, cancellation terms and invoicing require a written agreement. No guaranteed attendance, media reach or overseas team participation.</p>
     <p>Vendor proposal: JPY 5,000 for one day / JPY 10,000 for two days, or 10% of eligible actual sales (not both). Venue permission and written operating terms are required. Vendors are responsible for their own sales, payments and returns.</p>
     <p lang="zh-Hant">企業贊助、攤位合作及商品銷售均須先確認條件及書面協議；諮詢免費，不會自動收款。</p>
     {open && <div className={styles.grid}>
       <a className={styles.primary} href="https://form.jotform.com/263222129730046">Discuss sponsorship (free)</a>
       <a className={styles.secondary} href="https://form.jotform.com/263334944010046">Discuss vendor partnership (free)</a>
       <a className={styles.secondary} href="https://form.jotform.com/263334797237063">Discuss dance / cheer participation (free)</a>
     </div>}
     <p className={styles.small}>Forms may contain Japanese fields. For assistance: <a href={contact}>contact RBA</a>. This festival-specific sponsorship is separate from RBA&apos;s general corporate partnerships.</p>
   </div>}
   <div id="roster-homecourt" className={styles.panel}>
     <h3>{ja?"ロスター登録とMY HOME COURT":"Roster and MY HOME COURT"}</h3>
     <p>{ja?"参加承認後、成人のチーム代表者にロスター登録方法をご案内します。保護者への個別招待と選手情報の紐付けは準備中です。":"Following team acceptance, RBA will invite the adult team representative to submit the roster. Individual guardian invitations and player linking are in preparation."}</p>
     <p>{ja?"選手本人のメールではなく保護者の連絡先を基本とします。既存RBA IDは再利用し、兄弟姉妹は選手単位で管理します。無料RBA ID登録は任意であり、参加・出場機会の条件ではありません。":"Use guardian contacts rather than children's email addresses. Existing RBA IDs should be reused and siblings managed as separate players. Free RBA ID registration is optional and does not affect playing eligibility or opportunity."}</p>
     <a className={styles.secondary} href={home}>{ja?"MY HOME COURTの利用案内":"MY HOME COURT information (Japanese)"}</a>
     {open && <p><a href={ja?contact:overseas}>{ja?"ロスターについて問い合わせる（個人情報はメールに記載しないでください）":"International roster form — invited teams only"}</a></p>}
   </div>
   <div id="rba-event-store" className={styles.panel}>
     <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={54} height={76} style={{objectFit:"contain"}}/>
     <p className={styles.kicker}>RBA STORE / EVENT COLLECTION</p>
     <h3>{ja?"RBA直営・大会記念商品":"RBA-operated event merchandise"}</h3>
     <p>{ja?"RIZEHOPEは大会名です。記念TシャツはRBAが制作・販売を計画しています。予定価格3,500円、正式価格・仕様・納期等は未確定。売店・写真販売は施設許可・契約等の確定後にご案内します。":"RIZEHOPE is the event name. RBA plans to produce and sell commemorative T-shirts (indicative JPY 3,500). Final prices, specifications and delivery terms are pending. On-site sales and photos are subject to approvals and contracts."}</p>
     {open && <a className={styles.primary} href={ja?"#goods":shirt}>{ja?"記念Tシャツの無料購入希望登録へ":"Register merchandise interest (free; Japanese form)"}</a>}
     <p className={styles.small}>{ja?"購入希望登録は購入義務・在庫確保・決済を伴いません。既存RBAアパレルとは別の商品です。":"Interest registration does not reserve stock, create a purchase obligation or collect payment. Separate from the existing RBA apparel collection."}</p>
     <a className={styles.secondary} href={store}>{ja?"RBA公式オンラインショップ":"RBA official online store (Japanese)"}</a>
   </div>
   <p className={styles.small}>{ja?"一般の大会情報はログイン不要です。未成年の氏名・連絡先・写真は公開しません（別途公開許諾を得た内容を除く）。":"Public event information does not require login. Minors' names, contacts and images are not published without appropriate permission."}</p>
   {!ja&&<p><a href={event}>日本語大会ページ / Japanese event page</a></p>}
 </section>;
}
