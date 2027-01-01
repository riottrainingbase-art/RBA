import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND_ROMAJI } from "./ikusei-media";

/*
 * Chinese (Traditional) edition of the media 「育つ現場」 — brand name in
 * Chinese is 「成長現場」, decided 2027-01-01 (BRAND.md / NAMING.md in
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/).
 * Taiwan readers get the world-desk Taiwan profile in Traditional Chinese
 * with Taiwan vocabulary — a full edition, not a summary. Further articles
 * are published in the Simplified edition (/zh-cn/media) and linked from
 * the hub below.
 * Text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_01_TAIWAN_TW.md
 */
export const MEDIA_BRAND_TW = "成長現場";
export const MEDIA_TAGLINE_TW = "勝負之前，先看成長。";
export const MEDIA_DESCRIBE_TW = "以數據和一線的聲音，追蹤籃球的青訓。";

const pillarsTw = [
  {
    num: "PILLAR 01",
    title: "青訓數據與升學路徑",
    text: "登錄統計、升學路徑的結構、制度的變化。所有數字都標註出處，逐篇累積——這是本媒體的地基，也是我們希望最常被引用的資產。",
  },
  {
    num: "PILLAR 02",
    title: "教練訪談",
    text: "學校、俱樂部、B聯賽青訓隊、籃球學院。向處境不同的教練，問他們的判斷與約束。受訪者不限於RBA相關人員。",
  },
  {
    num: "PILLAR 03",
    title: "賽事紀錄",
    text: "紀錄青訓年齡段的比賽，不只記名次，更記「在場上看到了什麼」。與主辦方合作的官方紀錄，也會留在這裡。",
  },
  {
    num: "PILLAR 04",
    title: "給家長的解讀",
    text: "升學路徑、費用、社團活動向社區移轉、傷病與成長。把家庭做判斷所需的資訊，不煽動、不誇大，連同數字一起送到。",
  },
] as const;

const nextItemsTw = [
  {
    key: "hub",
    cat: "媒體",
    title: `${MEDIA_BRAND_TW} 首頁`,
    summary: "文章一覽，以及本媒體關注的範圍。",
    href: "/zh-tw/media",
  },
  {
    key: "world-taiwan",
    cat: "世界青訓圖景",
    title: "世界青訓圖景① 台灣——學校聯賽能坐滿體育館的地方",
    summary: "與日本結構最接近的國家。體育班、教練執照與升學優待——學校內部專業化的完成形態。",
    href: "/zh-tw/media/world-taiwan",
  },
  {
    key: "hub-cn",
    cat: "简体中文版",
    title: "成長現場（简体中文版）",
    summary: "「當前位置」與「世界青訓圖景」等連載的简体中文版，在這裡陸續刊出。",
    href: "/zh-cn/media",
  },
  {
    key: "levels-cn",
    cat: "分年齡層級（简体中文版）",
    title: "分年龄层级——梯子的全图",
    summary: "從U12到出口，把日本每個年齡層級的結構、數字與世界的相對位置並排放置的索引。目前在简体中文版刊出。",
    href: "/zh-cn/media/levels",
  },
] as const;

export function MediaNextNavTw({ current }: { current: string }) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <p className={styles.sectionIndex}>CONTINUE</p>
        <h2 className={`${styles.sectionTitle} ${styles.serif}`}>接著讀</h2>
        <ul className={styles.list}>
          {nextItemsTw
            .filter((n) => n.key !== current)
            .map((n) => (
              <li key={n.key} className={styles.item}>
                <span className={styles.itemCat}>{n.cat}</span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    <Link href={n.href}>{n.title}</Link>
                  </h3>
                  <p className={styles.itemSummary}>{n.summary}</p>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

export function MediaHomeTw() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>{MEDIA_BRAND_ROMAJI} — YOUTH BASKETBALL DEVELOPMENT MEDIA</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>{MEDIA_BRAND_TW}</h1>
          <p className={`${styles.heroTagline} ${styles.serif}`}>{MEDIA_TAGLINE_TW}</p>
          <p className={styles.heroLead}>
            專門追蹤日本籃球「青訓」的媒體。學校社團、社區俱樂部、B聯賽的青訓隊、籃球學院——孩子成長的地方不止一處。我們跨越這些場所，用數據和一線教練的聲音，把它們紀錄下來。
          </p>
          <p className={styles.heroMeta}>
            讀者是正在考慮升學路徑的家長，和站在教學一線的教練。營運：Riot Basketball Academy（RBA，仙台）。本媒體由RBA營運。營運方的披露與編輯規則，已先行公開。
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>WORLD DESK</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>世界青訓圖景</h2>
          <p className={styles.sectionLead}>
            衡量日本，需要先有世界的尺度。這個連載用同一套項目——地基、路徑、學校與俱樂部的平衡、家庭的負擔、出口——逐國紀錄各國的青訓圖景。第1回，從台灣開始。
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>第1回</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-tw/media/world-taiwan">台灣——學校聯賽能坐滿體育館的地方</Link>
                </h3>
                <p className={styles.itemSummary}>
                  與日本結構最接近的國家。體育班把專任教練與訓練上限寫入法規，學校聯賽的教練被要求持有執照。學校內部專業化的完成形態。
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>已發布</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>简体中文版</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media">成長現場（简体中文版）</Link>
                </h3>
                <p className={styles.itemSummary}>
                  「當前位置①——用世界的尺度，衡量日本的青訓」「日本能培養出NBA球員嗎」與世界青訓圖景第2回・德國篇，在简体中文版刊出。
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>WHAT WE COVER</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>四個欄目</h2>
          <p className={styles.sectionLead}>{MEDIA_DESCRIBE_TW}我們關注的範圍，就收在這四件事裡。</p>
          <div className={styles.pillars}>
            {pillarsTw.map((p) => (
              <div key={p.num} className={styles.pillar}>
                <p className={styles.pillarNum}>{p.num}</p>
                <h3 className={`${styles.pillarTitle} ${styles.serif}`}>{p.title}</h3>
                <p className={styles.pillarText}>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.band}>
        <div className={styles.wrap}>
          <h2 className={`${styles.bandTitle} ${styles.serif}`}>關於營運方與編輯規則</h2>
          <p className={styles.bandText}>
            營運方是籃球學院RBA自身。自家主辦業務如何處理、廣告與文章如何區分、錯誤如何更正、未成年人的照片如何使用——包括不方便的部分在內，規則都先公開，再開始。
          </p>
          <Link className={styles.textLink} href="/ja/media/about">
            關於本媒體・編輯方針（日文版） →
          </Link>
        </div>
      </section>
    </div>
  );
}

/*
 * World desk profile #1 — Taiwan, Traditional Chinese edition.
 * Full text source of truth:
 * ~/workspace/proactivity/rba-media-domestic-2027-01-01/content/WORLD_01_TAIWAN_TW.md
 */
export function MediaWorldTaiwanTw() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            世界青訓圖景 / WORLD 01 — TAIWAN
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            世界青訓圖景① 台灣——學校聯賽能坐滿體育館的地方
          </h1>
          <p className={styles.articleMeta}>
            發行：{MEDIA_BRAND_TW}（營運：Riot Basketball Academy）／ 2027年1月
            <br />
            文中數字全部標註出處，並區分了出處的性質（一手資料／二手彙總）。
            <br />
            連載「世界青訓圖景」：用同一套項目，逐國紀錄各國的青訓圖景。
          </p>
          <p className={styles.disclosure}>
            披露：本文為RBA營運的媒體「{MEDIA_BRAND_TW}」的文章。編輯方針已在「
            <Link href="/ja/media/about">關於本媒體</Link>」（日文版）中公開。
          </p>
        </header>

        <div className={styles.body}>
          <p>台灣高中籃球的決賽，是在體育館裡打的。</p>
          <p>
            HBL（高級中等學校籃球聯賽）決賽的場地，是台北小巨蛋。從2024-25學年起，決賽改為付費售票（教育部發布）。2019年的決賽，體育館滿座，當時的總統也到場觀看了女子決賽（據Taipei Times報導，為單一出處的數據）。
          </p>
          <p>
            學校社團的決賽，能填滿一座萬人規模的場館。在同為學校中心型的國家裡，學校體育的到達方式可以差這麼多。台灣，是我們應該最先用日本的尺度去量的國家。
          </p>

          <h2>地基的數字，握在學校聯賽手裡，不在協會手裡</h2>
          <p>
            先老實交代：中華民國籃球協會（CTBA）公布的「註冊球員總數」，我們沒能確認到。協會章程規定的任務裡包括球員註冊制度，但總人數的一手公布沒有找到。
          </p>
          <p>取而代之顯示地基規模的，是學校聯賽的參賽數字。</p>
          <p>
            國小學生的全國聯賽（EBL），2023學年從縣市預賽起有441支球隊參加，進入全國決賽的有105支球隊、1,764名球員（教育部體育署新聞稿）。國中生的JHBL，2023學年甲級、乙級合計有470所學校參加（據教育部體育署主辦的會議資料）。高中的HBL乙級（相當於二級），2024學年全國有349支球隊參加（據報導高中體總記者會的NOWnews報導，為單一出處）。
          </p>
          <p>
            量地基的方式，和日本不同。日本有JBA登錄統計給出的「58萬人」這一個數字；台灣是每個學段的學校聯賽參賽數，分別累加。不是哪種量法更正確的問題，而是「誰在數」映出了結構本身。在台灣數青訓的，不是協會，而是教育行政。
          </p>

          <h2>路只有一條，在學校裡筆直向上</h2>
          <p>
            台灣青訓的路，是學校聯賽的金字塔。國小的EBL、國中的JHBL、高中的HBL、大學的UBA。從下到上，以學段即組別銜接（台灣的學制是6-3-3-4制，教育部統計）。
          </p>
          <p>
            營運的承擔者，和日本不同。HBL與JHBL由教育部主辦、高級中等學校體育總會（高中體總）營運（各聯賽競賽規程）。UBA由大專院校體育總會負責，EBL由少年籃球發展協會負責。也就是說，學校聯賽不是籃球協會在轉，而是教育行政與學校體育團體在轉。CTBA的工作，是國家隊，以及球員註冊、教練資格這些制度層面的事。
          </p>
          <p>
            金字塔的塔尖設計得很窄。HBL甲級（一級）上限為男子16支球隊、女子12支球隊，超出就要打預賽（HBL競賽規程）。JHBL甲級也是同樣的上限。塔尖之窄本身和日本相似，但在台灣，這份窄寫在規程的數字裡，看得見。
          </p>
          <p>
            也有防止球員集中的機制。JHBL、HBL要求球員必須擁有在籍學校的學籍，轉學生需要在轉入學校擁有滿一年的學籍（監察院調查報告）。用學籍規則壓住強校對球員的吸附，就是這樣設計的。
          </p>

          <h2>學校裡面，有「體育班」</h2>
          <p>台灣青訓與日本最大的不同，是體育班。</p>
          <p>
            國小、國中、高中可以依法規在校內設置專門的體育班（教育部《高級中等以下學校體育班設立辦法》）。設置從國小五年級起步。每班15人以上，每校至少配置1名專任運動教練。訓練原則上以每天3小時為上限，以學校代表身分參加比賽每年不超過30天。截至2021學年，體育班遍布全國705所學校、1,986個班、38,097人（教育年報；為全部運動項目的合計，僅籃球的細分未公布）。
          </p>
          <p>
            日本的社團活動，基本形態是「放學後由教師以顧問身分帶隊」。台灣的體育班則是在學校內部，把專任教練的配置和訓練時間的上限寫進法規。同樣是學校型，但在指導的專業性、以及對過度訓練的煞車上，制度先走了一步。
          </p>
          <p>
            聯賽成績，還直接連著升學。在HBL、JHBL的最高組別打進前8名，就能取得大學升學體育優待制度（升學甄試）的申請資格（監察院調查報告引用相關法規）。在學校體育裡打出成績，本身就成為升學的材料。這種連接的清晰，是支撐HBL熱度的一塊地基。
          </p>
          <p>
            教練資格，也覆蓋到了學校聯賽。從2024學年起，JHBL、HBL的教練與助理教練，必須持有CTBA的C級教練執照（在有效期內），成為參賽登記的要件（轉載教育部公文的學校公文）。不是「因為是顧問老師，所以由他帶」，而是由有資格的人來帶。在日本與社團活動向社區移轉並行討論的議題，在台灣已經先在學校聯賽內部制度化了。
          </p>

          <h2>俱樂部，在金字塔之外</h2>
          <p>
            民間俱樂部和學院是存在的。例如EMPOWER（引爆），面對8到15歲，以週為單位運轉球隊訓練與比賽的俱樂部體系，已在台灣7個縣市展開（營運方自身公布）。也有職業俱樂部旗下的青訓例子：台中的夢想家青年隊，由職業球隊與市政府合作，於2020年創立，由基金會營運（台中市政府發布）。
          </p>
          <p>
            但是，學校聯賽的參賽資格只限學校球隊。民間俱樂部是官方青訓金字塔之外的補充層。這與日本的社區俱樂部正試圖進入制度、成為社團活動的承接方，位置恰好相反。
          </p>
          <p>
            職業聯賽一側，聯賽統一的青訓學院制度，在一手資料中也沒能確認。台灣的職業籃球是多個聯賽並存，青訓分散在各球隊與基金會各自的專案裡。
          </p>

          <h2>家庭的負擔，沒有公布的統計</h2>
          <p>
            關於學校球隊「家庭負擔多少」，沒能確認到官方統計。從規程能知道的，只到這一層：HBL、JHBL甲級在預賽階段由參賽學校自擔費用，沒有補助（HBL競賽規程）。正賽的營運費，由教育行政對營運團體的部分補助與贊助商承擔（監察院調查報告）。
          </p>
          <p>
            民間的價格，可以從營運方公布的數字看到實例。EMPOWER的俱樂部（8到15歲）公布月費為新台幣3,400到5,000元（營運方官方網站；這是一家營運方的價格，不是台灣的平均）。學校的路由公共資金支撐，外側存在民間的付費市場。負擔的雙層結構與日本相似，但學校一側的負擔金額本身，在台灣同樣沒有成為公開數字。
          </p>

          <h2>出口——從大學聯賽，到日本的B聯賽</h2>
          <p>
            從台灣青訓走到NBA的球員，沒能確認到。林書豪（Jeremy Lin）是美籍華裔球員，但他成長於美國的學校與大學，不算作台灣學校體系的產物。
          </p>
          <p>
            實際的出口，是亞洲的頂級聯賽。後衛劉錚從台灣的SBL進入中國的CBA，在上海打球（FIBA球員檔案）。陳盈駿也在CBA作為主力打過多個賽季（據國際成績資料庫的二手資料；本人經由美國的大學）。
          </p>
          <p>
            而在2024年，帶領政治大學拿下UBA四連冠的游艾喆，與滋賀湖泊（Shiga Lakes）簽約，進入了B聯賽（FIBA官方名單／中央通訊社）。從台灣大學聯賽的頂點，到日本的職業聯賽。學校→大學→職業這條台灣的路，與日本的路直接接上的實例，就是他。
          </p>

          <h2>與日本的不同／可以帶回去的東西</h2>
          <p>
            台灣，是與日本結構最接近的國家。學校是青訓的中心，民間市場在它的外側。而台灣與日本的不同，主要在兩點。
          </p>
          <p>
            第一點是<strong>在學校內部推進專業化的方式</strong>。台灣以體育班的形式，把專任教練的配置與訓練時間的上限寫進法規，並要求聯賽教練持有協會執照。日本的社團改革裡，「由誰來教」「練到什麼程度」一直留給現場判斷的部分，台灣用制度先定下了。
          </p>
          <p>
            第二點是<strong>學校體育的呈現方式，以及它與升學的連接</strong>。HBL決賽在體育館舉辦並售票，聯賽成績與升學優待直接掛鉤。學校體育不只是被當作「教育的一環」來守護，還被設計成社會看得見的形態、能作為升學通貨使用的東西——這正是那份熱度的來源。
          </p>
          <p>
            可以帶回去的，是這兩套設計。對正在把承接方建到學校之外的日本（社團活動向社區移轉）來說，台灣是「留在學校內部時完成形態」的尺度。往外移，還是在內部專業化。台灣篇，就是把這個比較的一側固定下來的文章。
          </p>

          <table>
            <thead>
              <tr>
                <th>項目</th>
                <th>台灣</th>
                <th>日本</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>青訓的主角</td>
                <td>學校聯賽（EBL→JHBL→HBL→UBA）</td>
                <td>學校的社團活動</td>
              </tr>
              <tr>
                <td>營運的承擔者</td>
                <td>教育行政＋學校體育團體（協會負責國家隊與資格制度）</td>
                <td>學校＋學校體育團體，登錄在JBA</td>
              </tr>
              <tr>
                <td>地基的數字</td>
                <td>協會的註冊總數未公布。以JHBL 470所學校（2023學年）等聯賽參賽數來量</td>
                <td>JBA登錄約58萬人（2024年度）</td>
              </tr>
              <tr>
                <td>學校內的專業化</td>
                <td>體育班：專任教練配置、訓練每天3小時上限，寫入法規</td>
                <td>顧問以教師為中心。專業教練的配置因校而異</td>
              </tr>
              <tr>
                <td>教練資格</td>
                <td>學校聯賽教練須持CTBA C級以上（2024學年起）</td>
                <td>社團顧問沒有資格要求</td>
              </tr>
              <tr>
                <td>較高年齡段的塔尖</td>
                <td>HBL甲級 男子16支／女子12支球隊</td>
                <td>全國高中綜合體育大會／冬季盃為全國錦標賽形式</td>
              </tr>
              <tr>
                <td>出口的實例</td>
                <td>UBA→B聯賽（游艾喆）、SBL→CBA（劉錚）</td>
                <td>學校→大學→B聯賽為主幹路線</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出處</h2>
          <ol>
            <li>
              HBL決賽的場地（台北小巨蛋）、電視／網路轉播、改為付費售票（2024-25）：教育部新聞稿
              https://www.edu.tw/News_Content.aspx?n=9E7AC85F1954DDA8&s=37C3B3C3FCA53AA2 ／付費化的詳情見民視新聞網的報導
            </li>
            <li>
              2019年決賽滿座、總統觀賽：Taipei Times（2019年3月18日）。觀眾人數「約15,000人」為單一出處
              https://www.taipeitimes.com/News/sport/archives/2019/03/18/2003711708
            </li>
            <li>
              EBL的規模（預賽441支球隊、決賽105支球隊・1,764人，2023學年）：教育部體育署新聞稿（2024年5月1日）
              https://www.edu.tw/News_Content.aspx?n=9E7AC85F1954DDA8&sms=169B8E91BB75571F&s=25D6C906706D8C72
            </li>
            <li>
              JHBL參賽學校數470所（2023學年）：教育部體育署主辦「中等學校籃球聯賽轉學生學籍規定座談會」會議紀錄（2024年1月29日）
              https://www.ldsh.ilc.edu.tw/var/file/15/1015/attach/54/pta_117469_1667458_17378.pdf
            </li>
            <li>
              HBL乙級349支球隊（2024學年）：報導高中體總記者會的NOWnews（單一出處）
              https://www.nownews.com/news/6680675
            </li>
            <li>
              HBL的主辦、學校單位、甲級上限（男子16支／女子12支）：中華民國高級中等學校體育總會《112學年度高級中等學校籃球聯賽競賽規程》
              https://www.ctssf.org.tw/files/message/1526/112%E5%AD%B8%E5%B9%B4%E5%BA%A6%E9%AB%98%E7%B4%B2%E7%9A%84%E4%B8%AD%E7%AD%89%E5%AD%B8%E6%A0%A1%E7%B1%83%E7%90%83%E8%81%AF%E8%B3%BD%E7%AB%B6%E8%B3%BD%E8%A6%8F%E7%A8%8B-%E5%A2%9E%E8%A8%82%E9%98%B2%E8%B3%B2%E6%A2%9D%E6%AC%BE%E6%A0%B8%E5%AE%9A%E7%89%88.pdf
            </li>
            <li>
              JHBL的主辦與營運委託、轉學生的學籍要求、聯賽成績與升學優待（升學甄試）的連接：監察院「調查報告」
              https://cybsbox.cy.gov.tw/CYBSBoxSSL/edoc/download/71204
            </li>
            <li>
              UBA的主辦與構成：中華民國大專院校體育總會《111學年度籃球運動聯賽競賽規程》
              https://www.ctusf.org.tw/upload/news/20220913094924_1.pdf
            </li>
            <li>
              體育班的設置要求（國小五年級起、專任教練、訓練每天3小時上限、參賽每年不超過30天）：教育部《高級中等以下學校體育班設立辦法》
              https://edu.law.moe.gov.tw/LawContentHistory.aspx?hid=134105&id=GL001107
            </li>
            <li>
              體育班的規模（705所學校、1,986個班、38,097人，2021學年、全部項目）：中華民國教育年報111（引用教育部體育署《110學年度學校體育統計年報》）
              https://teric.naer.edu.tw/wSite/PDFReader?xmlId&fileName=1720599004152&format=pdf
            </li>
            <li>
              學校聯賽教練的CTBA C級執照要求（2024學年起）：轉載教育部公文的學校公文（鼓山高中）
              https://www.kusjh.kh.edu.tw/news_s/14688
            </li>
            <li>
              EMPOWER的俱樂部體系與公布價格（月費新台幣3,400到5,000元）：EMPOWER官方網站
              https://www.empower.com.tw/club-team/spark/
            </li>
            <li>
              夢想家青年隊（2020年創立，市政府＋職業球隊＋基金會）：台中市政府新聞
              https://www.taichung.gov.tw/8868/8872/9962/1541262/
            </li>
            <li>
              CTBA的任務（註冊、資格、國家隊）：中華民國籃球協會章程
              https://ctba.meetagile.com/files/message/1518/%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B%E7%B1%83%E7%90%83%E5%8D%94%E6%9C%83%E7%AB%A0%E7%A8%8B1061220%E4%BF%AE%E8%A8%82%20(1).pdf
            </li>
            <li>
              劉錚的經歷與所屬：FIBA球員檔案
              https://www.fiba.basketball/en/player/210539/Cheng-Liu
            </li>
            <li>
              游艾喆與滋賀湖泊簽約（2024年）：FIBA官方名單／中央通訊社（Taiwan News轉載）
              https://www.taiwannews247.com/first-time-a-taiwanese-graduate-joins-japans-pro-hoops-basketball-league-this-is-an-original-article-from-cna-focus-taiwan/
            </li>
            <li>日本一側的數字：JBA登錄約58萬人（2024年度，JBA官方資料）——與「當前位置①」的出處表相同</li>
          </ol>
          <h2 className={styles.serif}>沒能確認的事項（未寫入正文）</h2>
          <ul>
            <li>CTBA註冊球員、註冊球隊的總數（無一手公布）</li>
            <li>學校球隊中家庭負擔金額的官方統計（無。只到規程上的「預賽由參賽學校自擔」為止）</li>
            <li>體育班中專攻籃球的學校數與人數（公布的只有全部項目合計）</li>
            <li>HBL決賽的官方入場人數（主辦方未公布。報導中的數字已在正文標明為單一出處）</li>
          </ul>
        </div>
      </div>
      <MediaNextNavTw current="world-taiwan" />
    </article>
  );
}
