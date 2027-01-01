import Link from "next/link";
import Image from "next/image";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND_ROMAJI } from "./ikusei-media";

/*
 * Korean edition of the media 「育つ現場」 — brand name in Korean is
 * 「성장 현장」 (SODATSU GENBA), tagline 「승패보다 먼저, 자라는 모습을 보자.」.
 * The Korean edition starts with the hub, the about / editorial-policy page,
 * data article 「현재 위치」 #1, the world / Asia desk and the Saga scene
 * report. The remaining articles live in the Japanese edition (/ja/media)
 * and are linked as Japanese articles — no Korean routes are faked.
 */
export const MEDIA_BRAND_KO = "성장 현장";
export const MEDIA_TAGLINE_KO = "승패보다 먼저, 자라는 모습을 보자.";
export const MEDIA_DESCRIBE_KO = "데이터와 현장의 목소리로 유소년 농구를 기록합니다.";

const pillarsKo = [
  {
    num: "PILLAR 01",
    title: "육성 데이터와 진로",
    text: "등록 통계, 진로의 구조, 제도의 변화. 출처를 밝혀 쌓아 올리는, 이 미디어의 토대입니다. 가장 많이 인용되는 자산으로 만들겠습니다.",
  },
  {
    num: "PILLAR 02",
    title: "지도자 인터뷰",
    text: "학교, 클럽, B리그 유스, 아카데미. 입장이 다른 지도자에게 판단과 제약을 묻습니다. 듣는 상대는 RBA 관계자에 한정하지 않습니다.",
  },
  {
    num: "PILLAR 03",
    title: "대회 기록",
    text: "육성 연령대의 대회를 순위가 아니라 '무엇이 보였는가'로 기록합니다. 주최자와 함께 만든 공식 기록도 여기에 남습니다.",
  },
  {
    num: "PILLAR 04",
    title: "학부모 해설",
    text: "진로, 비용, 지역 이관, 부상과 성장. 가정이 판단하는 데 필요한 정보를 부추기지 않고, 숫자와 함께 전합니다.",
  },
] as const;

/* ---------- shared "read next" navigation ---------- */

const nextItemsKo = [
  {
    key: "hub",
    cat: "미디어",
    title: `${MEDIA_BRAND_KO} 톱`,
    summary: "기사 목록과, 이 미디어가 다루는 범위.",
    href: "/ko/media",
  },
  {
    key: "position-01",
    cat: "데이터 기사",
    title: "현재 위치 ①——일본의 육성을 세계의 잣대로 재다",
    summary: "약 58만 명의 토대와 655명의 가늘함. 일본 육성의 현재 위치를 세계 쪽에서 잽니다.",
    href: "/ko/media/position-01",
  },
  {
    key: "world",
    cat: "세계·아시아 데스크",
    title: "세계·아시아 데스크——일본의 육성을 세계의 잣대로 재는 창구",
    summary: "FIBA 랭킹과 아시아 각지의 현장. 대만, 말레이시아, 한국, 중국의 육성 사정을 전합니다.",
    href: "/ko/media/world",
  },
  {
    key: "saga-2026",
    cat: "현장 리포트",
    title: "사가 WINTER CLINIC——이틀, 다섯 개 부의 기록",
    summary: "2026년 12월 28·29일, 사가. 현을 넘어 모인 선수들과 361° Japan의 시상을, 당일 단체 사진으로 기록합니다.",
    href: "/ko/media/saga-winter-clinic-2026",
  },
  {
    key: "report",
    cat: "일본어 기사",
    title: "일본 유소년 농구 육성 리포트 2027(미니판)",
    summary: "일본 육성의 전체 그림을 데이터와 제도로 그리는 창간 특집. 일본어판에 있습니다.",
    href: "/ja/media/report-2027",
  },
  {
    key: "nba-question",
    cat: "일본어 기사",
    title: "일본에서 NBA 선수는 나올 수 있는가——토양과 현재 위치 사이",
    summary: "해외에서 가장 많이 받는 질문에, 토양과 도달점의 숫자로 답합니다. 일본어판에 있습니다.",
    href: "/ja/media/nba-question",
  },
  {
    key: "world-taiwan",
    cat: "일본어 기사",
    title: "세계의 육성 사정 ① 대만——학교 리그가 아레나를 채우는 나라",
    summary: "일본과 구조가 가장 가까운 나라. 체육반, 코치 라이선스, 진학과의 직결——학교 안에서 전문화하는 완성형. 일본어판에 있습니다.",
    href: "/ja/media/world-taiwan",
  },
  {
    key: "world-germany",
    cat: "일본어 기사",
    title: "세계의 육성 사정 ② 독일——학교가 아니라 클럽이 키우는 나라",
    summary: "회원 28만 8천 명, 클럽 2,123곳. 클럽이 키우는 나라는 입구의 넓이와 지도의 질을 어떻게 보장하는가. 일본어판에 있습니다.",
    href: "/ja/media/world-germany",
  },
  {
    key: "about",
    cat: "편집 방침",
    title: "이 미디어에 대하여·편집 방침",
    summary: "운영자 고지와, 취재와 게재의 규칙.",
    href: "/ko/media/about",
  },
] as const;

export function MediaNextNavKo({ current }: { current: string }) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <p className={styles.sectionIndex}>CONTINUE</p>
        <h2 className={`${styles.sectionTitle} ${styles.serif}`}>이어서 읽기</h2>
        <ul className={styles.list}>
          {nextItemsKo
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

/* ---------- hub ---------- */

export function MediaHomeKo() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.mastTop}>
            <p className={styles.mastName}>{MEDIA_BRAND_ROMAJI}</p>
            <p className={styles.mastKind}>YOUTH BASKETBALL DEVELOPMENT MEDIA</p>
          </div>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>{MEDIA_BRAND_KO}</h1>
          <p className={`${styles.heroTagline} ${styles.serif}`}>{MEDIA_TAGLINE_KO}</p>
          <p className={styles.heroLead}>
            일본 농구의 '육성'을 전문으로 취재하는 미디어입니다. 학교 부활동(동아리 활동), 지역 클럽, B리그 유스팀, 아카데미. 아이가 자라는 곳은 한 곳이 아닙니다. 그 모든 장소를 가로질러, 데이터와 현장 지도자의 목소리로 기록합니다.
          </p>
          <p className={styles.heroMeta}>
            독자는 진로를 고민하는 학부모와, 매일 지도에 서는 코치입니다. 운영: Riot Basketball Academy(RBA, 센다이). 이 미디어는 RBA가 운영합니다. 운영자 고지와 편집 규칙은 먼저 공개해 두었습니다.
          </p>
        </div>
      </header>

      <section className={styles.dataDesk} aria-label="숫자로 보는 육성의 현재 위치">
        <div className={styles.wrap}>
          <p className={styles.dataHead}>
            <span className={styles.dataHeadEn}>DATA DESK</span>
            <span className={`${styles.dataHeadJa} ${styles.serif}`}>숫자로 보는, 육성의 현재 위치</span>
          </p>
          <div className={styles.dataGrid}>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>약 58만 명</p>
              <p className={styles.dataLabel}>JBA 등록 선수(2024년도)</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>135,458명</p>
              <p className={styles.dataLabel}>U18 등록 선수</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>655명</p>
              <p className={styles.dataLabel}>U18 중 B유스·클럽 측</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.dataNumSm} ${styles.serif}`}>29위·6위</p>
              <p className={styles.dataLabel}>FIBA 유스 세계 랭킹(남자·여자)</p>
            </div>
          </div>
          <p className={styles.dataNote}>
            출처: JBA 공식 자료 / 대만 SPARTANS 집계 / FIBA. 각 수치의 출처와 성격(1차 자료 / 2차 집계)은 관련 기사의 출처란에 밝혀 두었습니다.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>START HERE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>먼저 읽을 세 편</h2>
          <p className={styles.sectionLead}>
            한국어판은 이제 시작합니다. 먼저 읽을 세 편을 골랐습니다. 전체 기사는 일본어판에 있습니다.
          </p>
          <ul className={styles.list}>
            <li className={`${styles.item} ${styles.hasThumb}`}>
              <span className={styles.itemCat}>데이터 기사</span>
              <div className={styles.itemThumb}>
                <Image
                  src="/media/shizugawa-2026/court.webp"
                  alt="학교 체육관에서 열리는 육성 연령대 경기(2026년 11월, 미야기·시즈가와)"
                  fill
                  sizes="(max-width: 720px) 100vw, 184px"
                />
              </div>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ko/media/position-01">현재 위치 ①——일본의 육성을 세계의 잣대로 재다</Link>
                </h3>
                <p className={styles.itemSummary}>
                  등록 선수 약 58만 명의 토대와, B유스·클럽 측 655명의 가늘함. 일본의 육성이 세계 어디에 있는지를 치켜세우기가 아니라 숫자로 보여주는 연재의 첫 회입니다.
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>공개 중</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>세계·아시아 데스크</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ko/media/world">세계·아시아 데스크——일본의 육성을 세계의 잣대로 재는 창구</Link>
                </h3>
                <p className={styles.itemSummary}>
                  FIBA 유스 세계 랭킹에서 일본은 남자 29위, 여자 6위입니다. 그리고 아시아의 현장——대만, 말레이시아, 한국, 중국——에서 RBA가 보고 들은 육성의 모습을 전합니다.
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>공개 중</span>
            </li>
            <li className={`${styles.item} ${styles.hasThumb}`}>
              <span className={styles.itemCat}>현장 리포트</span>
              <div className={styles.itemThumb}>
                <Image
                  src="/media/saga-2026/group-1.jpg"
                  alt="사가 WINTER CLINIC 단체 사진(2026년 12월, 사가)"
                  fill
                  sizes="(max-width: 720px) 100vw, 184px"
                  style={{ objectPosition: "50% 30%" }}
                />
              </div>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ko/media/saga-winter-clinic-2026">사가 WINTER CLINIC——이틀, 다섯 개 부의 기록</Link>
                </h3>
                <p className={styles.itemSummary}>
                  2026년 12월 28·29일, 사가. 현을 넘어 모인 선수들과 다섯 개 부, 361° Japan의 시상을 당일 단체 사진으로 그대로 기록합니다.
                </p>
              </div>
              <span className={`${styles.itemState} ${styles.itemStateLive}`}>공개 중</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>IN JAPANESE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>일본어판에 있는 기사</h2>
          <p className={styles.sectionLead}>
            창간 특집 리포트와 학부모 해설, 지도자 인터뷰는 일본어판에서 먼저 나갑니다. 한국어판은 한 편씩 늘려 갑니다. 준비 중인 것은 준비 중이라고 씁니다.
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>특집 리포트</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/report-2027">일본 유소년 농구 육성 리포트 2027(미니판)</Link>
                </h3>
                <p className={styles.itemSummary}>
                  U18 등록 선수의 99.5%는 학교 부활동에 있고, B유스의 길은 655명입니다. 진로로 고민하는 학부모에게도, 현장의 지도자에게도 전체 그림이 필요합니다. 숫자의 출처는 모두 밝혔습니다.
                </p>
              </div>
              <span className={styles.itemState}>일본어 기사</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>학부모 해설</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media">학부모를 위한 해설——진로·비용·지역 이관·부상과 성장</Link>
                </h3>
                <p className={styles.itemSummary}>
                  진로(부활동·클럽·B유스, 세 길의 차이), 비용, 지역 이관, 부상과 성장. 가정이 판단하는 데 필요한 것을 부추기지 않고 숫자와 함께 쓴 네 편입니다.
                </p>
              </div>
              <span className={styles.itemState}>일본어 기사</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>지도자 인터뷰</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/interviews">지도자 인터뷰——입장이 다른 네 사람에게 듣다</Link>
                </h3>
                <p className={styles.itemSummary}>
                  중학교 부활동 고문, B유스 코치, 지역 클럽 대표, 고등학교 지도자. 등장하는 사람은 모두 RBA 밖의 지도자입니다. '정답'이 아니라 '판단과 제약'을 묻습니다.
                </p>
              </div>
              <span className={styles.itemState}>제1탄 취재 준비 중</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>IN OTHER LANGUAGES</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>다른 언어로 읽기</h2>
          <p className={styles.sectionLead}>
            일본의 육성은 해외에도 전합니다. 언어마다 내는 장소와 형태가 다릅니다.
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>日本語</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media">育つ現場(일본어판)</Link>
                </h3>
                <p className={styles.itemSummary}>
                  이 미디어의 본편입니다. 특집 리포트, '현재 위치' 연재, 세계의 육성 사정, 대회 인덱스, 연령별 레벨, 학부모 해설과 지도자 인터뷰가 모두 여기에 있습니다.
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>简体中文</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media">成长现场(중국어 간체판)</Link>
                </h3>
                <p className={styles.itemSummary}>
                  이 미디어의 중국어 간체판입니다. '현재 위치' 연재, 세계의 육성 사정, 대회 인덱스, 연령별 레벨, 지도자 인터뷰를 일본어판과 같은 무게로 냅니다.
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>繁體中文</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-tw/media">成長現場(중국어 번체판)</Link>
                </h3>
                <p className={styles.itemSummary}>
                  중국어 번체판의 입구입니다. 세계의 육성 사정·대만 편은 대만 독자를 위해 대만의 말로 다시 쓴 번체판을 실었습니다.
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>ENGLISH</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <a href="https://japanyouthhoopsinsider.substack.com">Japan Youth Hoops(Substack)</a>
                </h3>
                <p className={styles.itemSummary}>
                  영어 저널입니다. 일본 육성의 구조와 현장을 편지 형식으로 해외 지도자와 클럽 관계자에게 전합니다. 구독은 Substack 페이지에서 합니다.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>WHAT WE COVER</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>네 가지 기둥</h2>
          <p className={styles.sectionLead}>{MEDIA_DESCRIBE_KO} 다루는 범위는 이 네 가지로 좁힙니다.</p>
          <div className={styles.pillars}>
            {pillarsKo.map((p) => (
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
          <h2 className={`${styles.bandTitle} ${styles.serif}`}>운영자와, 편집 규칙에 대하여</h2>
          <p className={styles.bandText}>
            운영자는 아카데미인 RBA 본인입니다. 자기 주최 사업을 어떻게 다루는지, 광고와 기사를 어떻게 구분하는지, 잘못을 어떻게 바로잡는지, 미성년자 사진을 어떻게 다루는지. 불리한 부분까지 포함해, 규칙을 먼저 공개하고 시작합니다.
          </p>
          <Link className={styles.textLink} href="/ko/media/about">
            이 미디어에 대하여·편집 방침 →
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ---------- about / editorial policy ---------- */

export function MediaAboutKo() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>ABOUT / EDITORIAL POLICY</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>이 미디어에 대하여</h1>
          <p className={styles.heroLead}>
            {MEDIA_BRAND_KO}는 일본 농구의 '육성'을 전문으로 취재하는 미디어입니다. 학교 부활동(동아리 활동), 지역 클럽, B리그 유스팀, 아카데미. 아이가 자라는 모든 장소를 가로질러, 데이터와 현장 지도자의 목소리로 기록합니다. 독자는 진로를 고민하는 학부모와, 매일 지도에 서는 코치입니다.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>DISCLOSURE</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>운영자에 대하여(고지)</h2>
          <div className={styles.ruleList}>
            <p>이 미디어는 Riot Basketball Academy(RBA, 센다이)가 운영합니다. 숨기지 않습니다.</p>
            <p>
              RBA는 육성 연령대의 지도와 국제교류를 하는 아카데미이며, 이 미디어의 발행인인 니시오 마사토는 RBA의 지도자입니다. 즉 우리는 '밖에서 바라보는 보도'가 아니라 '현장에 있는 당사자의 기록'입니다. 강점(현장에 들어갈 수 있다는 것)과 약점(자기 홍보로 보일 수 있다는 것)은 알고 있습니다. 그래서 규칙을 먼저 공개하고, 그 규칙에 따라 운영합니다.
            </p>
            <p>
              {MEDIA_BRAND_KO}가 지향하는 것은 일본을 대표하는 육성 세대 미디어 파트너가 되는 것입니다. 대회와 클럽, 학교 같은 현장의 주체들과 나란히 서서, 육성의 기록과 진로를 고민하는 데 필요한 재료를 쌓아 갑니다. 그 역할을 맡는 입장에서 씁니다.
            </p>
            <p>
              편집의 축은 일본의 육성을 세계 농구와 이어서 보는 것, 그리고 일본의 현재 위치를 데이터에 근거해 솔직하게 보여주는 것입니다. 치켜세우기 위한 기사는 쓰지 않습니다. 현재 위치를 모르면, 다음에 무엇을 해야 할지도 정할 수 없기 때문입니다.
            </p>
            <p>
              덧붙여, RBA에는 지도자가 등록하고 연수와 연결 속에서 서로 배우는 네트워크 'D-HUB'가 또 하나 있습니다. {MEDIA_BRAND_KO}는 읽기 위한 미디어, D-HUB는 참여하기 위한 장치——역할이 다른 두 개의 입구입니다. 지도자께서는 함께 봐 주십시오.
              <Link className={styles.textLink} href="/ko/d-hub">D-HUB 보기 →</Link>
            </p>
          </div>

          <p className={styles.sectionIndex} style={{ marginTop: 56 }}>RULES</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>취재와 게재의 규칙</h2>
          <div className={styles.ruleList}>
            <h3>1. 자기 주최 사업을 다루는 법</h3>
            <p>
              RBA가 주최·공동 주최하는 대회나 클리닉을 다루는 기사에는, 맨 앞에 '주최자 발표'임을 밝힙니다. 독립적인 보도의 겉모습으로 자기 사업을 소개하지 않습니다. 대회의 순위나 육성 데이터를 다루는 특집에서는, RBA의 프로그램도 다른 단체와 같은 기준으로 나란히 놓거나, 빼는 경우에는 그 이유를 씁니다.
            </p>
            <h3>2. 광고와 기사의 구분</h3>
            <p>
              돈이나 물품의 제공을 받고 싣는 내용에는, 기사 맨 앞에 '광고' 또는 'PR'이라고 분명히 표시합니다. 표시는 작은 글자나 해시태그 속에 묻히게 하지 않습니다. 광고 상대방을 보통의 취재 기사에서 우대하거나, 랭킹이나 데이터 특집에 포함하는 일도 없습니다.
            </p>
            <h3>3. 잘못을 바로잡는 법</h3>
            <p>
              잘못이 확인되면, 기사 끝에 '정정'으로, 언제·무엇을·어떻게 고쳤는지를 날짜와 함께 덧붙입니다. 몰래 고쳐 쓰지 않습니다. 정정 목록은 이 페이지 아래쪽에 모아, 누구나 확인할 수 있게 합니다. 잘못에 대한 지적은 48시간 이내 확인을 목표로 접수합니다.
            </p>
            <h3>4. 비판적으로 쓸 때의 약속</h3>
            <p>
              특정 단체나 지도자의 방침에 의문을 제기하는 기사에서는, 공개 전에 해당하는 부분의 원고를 상대방에게 보여주고, 반론이나 보충이 있으면 함께 싣습니다. 놀라게 하기 위한 방식의 공개는 하지 않습니다.
            </p>
            <h3>5. 무엇을 취재하고, 무엇을 취재하지 않는가</h3>
            <p>
              해마다, 취재한 대회·단체의 목록과 고른 이유를 공개합니다. '아는 사람만 다루는 것 아니냐'는 말을 듣지 않기 위한 최소한의 설명 책임입니다. 취재 신청은 언제든 받습니다. 게재의 대가를 요구하는 일은 없습니다.
            </p>
            <h3>6. 미성년자의 사진·영상에 대하여</h3>
            <p>
              육성 연령대 선수의 사진·영상은, 주최자가 정한 규칙과 보호자의 동의가 있을 때만 사용합니다. 공식 대회에서는 초상의 권리가 주최 단체에 귀속되고, 주최자가 인정한 미디어만 이용할 수 있는 것이 원칙입니다. 우리는 그 승인의 범위 안에서만 촬영·게재합니다.
            </p>
            <p>
              RBA 주최 행사에서는, 참가 신청과 별도로 미디어 게재에 대한 동의를 보호자에게 확인합니다. 동의하지 않더라도 참가 자체에 어떤 불이익도 없습니다. 초등학생(U12) 선수에 대해서는, 얼굴과 이름과 학교 이름이 함께 드러나는 형태의 게재는 보호자의 명시적인 동의가 있을 때로 한정합니다. 특정 선수 개인의 체격이나 체중에 대한 논평은 쓰지 않습니다.
            </p>
            <h3>7. 개인정보와 취재원</h3>
            <p>
              취재로 얻은 개인정보는 기사의 목적 이외에는 사용하지 않습니다. 익명을 조건으로 말씀해 주신 분의 정보는, 추측이 가능하더라도 특정으로 이어지는 방식으로 쓰지 않습니다.
            </p>
          </div>

          <p className={styles.sectionIndex} style={{ marginTop: 56 }}>CORRECTIONS</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>정정 기록</h2>
          <div className={styles.ruleList}>
            <p>현재, 정정 기록은 없습니다. 잘못이 있으면 여기에 날짜순으로 덧붙입니다.</p>
          </div>
        </div>
      </section>

      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          다른 언어로 읽기: <Link className={styles.textLink} href="/ja/media/about">일본어판</Link>
        </p>
      </div>
      <MediaNextNavKo current="about" />
    </div>
  );
}

/*
 * Data article series 「현재 위치」 #1, Korean edition.
 * Full translation of MediaPositionArticle (Japanese original).
 */
export function MediaPositionArticleKo() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            데이터 기사 / POSITION 01
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            현재 위치 ①——일본의 육성을 세계의 잣대로 재다
          </h1>
          <p className={styles.articleMeta}>
            발행: {MEDIA_BRAND_KO}(운영: Riot Basketball Academy) / 2027년 1월
            <br />
            수치는 모두 출처를 밝혔습니다. 출처의 성격(1차 자료 / 2차 집계)도 구분했습니다.
          </p>
          <p className={styles.disclosure}>
            고지: 이 기사는 RBA가 운영하는 미디어 '{MEDIA_BRAND_KO}'의 기사입니다. 편집 방침은 '<Link href="/ko/media/about">이 미디어에 대하여</Link>'에 공개되어 있습니다.
          </p>
        </header>

        <div className={styles.body}>
          <p>
            이 미디어는 일본 농구를 치켜세우려고 만들지 않았습니다. 현재 위치를 보여주려고 만들었습니다. 치켜세우는 말은 읽는 사람을 잠깐 기분 좋게 합니다. 하지만 내 아이가 지금 어디에 서 있는지는, 거기서는 알 수 없습니다. 진로도, 훈련의 설계도, 현재 위치를 모르면 정할 방법이 없습니다.
          </p>
          <p>첫 회는 토대의 숫자를 나란히 놓습니다. 일본의 육성은 얼마나 크고, 얼마나 가는가. 세계 쪽에서 보면 어디에 있는가.</p>

          <h2>토대는, 약 58만 명</h2>
          <p>
            JBA(일본농구협회)의 등록 선수는 약 58만 명입니다(2024년도, 2025년 3월 1일 시점·JBA 공식 자료). 그 대부분이 U12·U15·U18, 즉 육성 연령대입니다. U18만 해도 135,458명입니다(대만 SPARTANS 농구 아카데미의 집계. 2차 집계입니다).
          </p>
          <p>
            약 58만 명이라는 숫자는 아시아 안에서도 큰 편에 들어갑니다. 학교 부활동(동아리 활동)은 기본적으로 무료이고, 재학생이면 누구나 들어갈 수 있습니다. 이 입구의 넓이가 바로 58만 명의 정체입니다. 재능 있는 아이만 모아 놓은 숫자가 아닙니다. 여기가 일본의 육성을 말할 때의 출발점입니다.
          </p>

          <h2>다만, 위쪽은 갑니다</h2>
          <p>
            U18 등록 선수 135,458명 가운데 학교 팀에 소속된 선수는 99.5%입니다. B리그 유스나 클럽 측에 있는 선수는 655명입니다(모두 SPARTANS의 집계. 2차 집계입니다).
          </p>
          <p>
            B리그 유스팀은 U15가 51팀, U18이 40팀입니다(B.LEAGUE 발표, 2025년 9월). 전문 코치가 붙고, 주 3회 이상의 훈련이 요구되는 환경은 전국에 이만큼밖에 없습니다. 13만 명이 넘는 선수와 655명. 일본의 육성은 '넓은 토대와 가는 고속도로'의 이중 구조라고 말해 왔습니다만, 나란히 놓고 재 보면 가는 쪽은 상상 이상입니다.
          </p>
          <div className={styles.statGrid} role="group" aria-label="이 기사의 주요 숫자">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>약 58만 명</p>
              <p className={styles.statLabel}>JBA 등록 선수(2024년도)</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>135,458명</p>
              <p className={styles.statLabel}>U18 등록 선수</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>99.5%</p>
              <p className={styles.statLabel}>U18의 학교 팀 소속</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>655명</p>
              <p className={styles.statLabel}>B유스·클럽 측</p>
            </div>
          </div>
          <p className={styles.statNote}>출처는 기사 끝의 출처란에 밝혀 두었습니다.</p>
          <figure className={styles.bodyFigure}>
            <Image
              src="/media/shizugawa-2026/court.webp"
              alt="학교 체육관에서 열리는 육성 연령대 경기(2026년 11월, 미야기·시즈가와)"
              width={720}
              height={502}
              sizes="(max-width: 720px) 100vw, 720px"
            />
            <figcaption className={styles.photoCaption}>
              학교 체육관이 육성의 주전장입니다. 시즈가와 육성 CAMP의 경기에서(2026년 11월, 미야기). 촬영: RBA
            </figcaption>
          </figure>
          <p>
            학교와 클럽을 잇는 장치도 있습니다. 특별지정선수——재학 중에 B리그 경기에 나갈 수 있는 제도——의 이용자는 2016-17 시즌 32명에서 2019-20 시즌 52명으로 늘었습니다(FIBA 공표 자료). 연결은 굵어지고 있습니다. 다만, 52명입니다. 약 58만 명의 끝에 52명. 이 기울기가 일본의 현재 위치입니다.
          </p>

          <h2>세계의 잣대로 보면</h2>
          <p>
            2023년 월드컵에서 일본 대표팀은 평균 신장 192cm로, 출전국 가운데 가장 작은 팀이었습니다. 그런데도 아시아 팀 가운데 가장 좋은 성적을 남겼습니다(The Jordan Letters의 집계에 따른 단일 출처의 숫자입니다).
          </p>
          <p>
            개인의 도달점도 학교의 길에서 나왔습니다. 하치무라 루이는 센다이의 메이세이 고등학교에서 윈터컵 3연패를 이루고, 곤자가 대학을 거쳐 2019년 NBA 드래프트에서 9순위로 지명됐습니다. 가와무라 유키는 172cm입니다. 그 신장으로 세계 최고 리그에 닿았다는 사실은, '일본은 체격에서 밀리니 무리'라는 말을 적어도 가드에 대해서는 부정합니다.
          </p>
          <p>
            신장은 사실입니다. 하지만 판결은 아닙니다. 192cm라는 평균은 일본이 '큰 선수를 모으는 경쟁'에서는 이길 수 없다는 것을 보여주는 동시에, '작은 선수를 어떻게 키울 것인가'의 설계로 세계와 싸워 왔다는 증거이기도 합니다. 어느 한쪽만 말하는 것은 정직하지 않습니다.
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>신장은 사실이다. 하지만 판결은 아니다.</p>

          <h2>재지 못한 숫자가 있습니다</h2>
          <p>
            솔직히 씁니다. 훈련 일수, 한 번에 몇 시간 하는지, 가정이 실제로 부담하는 비용. 이런 '현장의 숫자'는 일본의 공적 통계에 정리된 형태로 존재하지 않습니다. JBA의 등록 통계는 공표돼 있지만, 연령과 소속 형태를 교차한 내역은 공적 자료의 형태로 구할 수 없습니다(<Link href="/ja/media/report-2027">대표 리포트 2027</Link>에 쓴 대로입니다).
          </p>
          <p>
            즉 일본의 육성은 토대의 크기는 재고 있는데, 일상의 모습은 재지 못하고 있습니다. 그 공백을 메우기 위해, 이 미디어는 현장에 직접 묻기로 했습니다. RBA의 Instagram 팔로워에게 훈련 일수, 비용에 대한 체감, 지역(커뮤니티) 클럽으로의 이관에 대한 받아들임을 순서대로 묻습니다.
          </p>
          <p>
            미리 밝혀 둡니다. 응답자는 RBA의 팔로워입니다. 전국의 학부모와 지도자를 무작위로 뽑은 표본이 아닙니다. 결과는 '현장의 목소리 집계'로, 응답 수와 질문을 그대로 붙여서 냅니다. 표본의 정직함까지 포함해서, 데이터를 다루는 방식입니다.
          </p>
          <p>
            다음 회는 해외 독자에게서 가장 많이 받는 질문을 다룹니다. '<Link href="/ja/media/nba-question">일본에서 NBA 선수는 나올 수 있는가</Link>'입니다.
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>출처</h2>
          <ol>
            <li>
              JBA 등록 선수 수(2024년도): 일본농구협회 공식 자료(2025년 3월 1일 시점)
              https://www.japanbasketball.jp/wp-content/uploads/athlete_2024.pdf
            </li>
            <li>U18 등록 내역(135,458명 / 학교 99.5% / 클럽 측 655명): 대만 SPARTANS 농구 아카데미의 집계. RBA 『일본 청소년 농구 발전 백서 2027』 주1을 거친 2차 집계</li>
            <li>B.LEAGUE 유스팀 수(U15 51 / U18 40): B.LEAGUE 발표(2025년 9월)</li>
            <li>특별지정선수 수의 추이(32명→52명): FIBA 공표 자료</li>
            <li>2023년 월드컵 일본 대표팀의 평균 신장(192cm·출전국 최소)과 아시아 팀 중 최고 성적: 말레이시아 The Jordan Letters의 집계(단일 출처). RBA 『일본 청소년 농구 발전 백서 2027』 주2를 거침</li>
            <li>하치무라 루이의 경력(메이세이 고등학교·윈터컵 3연패·곤자가 대학·2019년 드래프트 9순위): RBA 『일본 청소년 농구 발전 백서 2027』 제1장에서 확인</li>
            <li>가와무라 유키의 신장(172cm): 같은 백서 제3장</li>
          </ol>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          다른 언어로 읽기: <Link className={styles.textLink} href="/ja/media/position-01">일본어판</Link> ／ <Link className={styles.textLink} href="/zh-cn/media/position-01">중국어 간체판</Link>
        </p>
      </div>
      <MediaNextNavKo current="position-01" />
    </article>
  );
}

/* ---------- world / Asia desk ---------- */

export function MediaWorldHubKo() {
  return (
    <div>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>WORLD / ASIA DESK</p>
          <h1 className={`${styles.heroTitle} ${styles.serif}`}>세계·아시아 데스크</h1>
          <p className={styles.heroLead}>
            일본의 육성을 세계의 잣대로 재는 창구입니다. 일본을 재려면, 먼저 세계의 잣대가 필요합니다. 토대, 길, 학교와 클럽의 균형, 가정의 부담, 출구. 같은 항목으로 나라마다 육성의 모습을 기록하고, RBA가 아시아의 현장에서 실제로 보고 들은 것을 함께 전합니다.
          </p>
          <p className={styles.heroMeta}>
            아래 랭킹은 FIBA 공식 발표 기준이며, 2027년 1월 1일에 확인했습니다.
          </p>
        </div>
      </header>

      <section className={styles.dataDesk} aria-label="FIBA 세계 랭킹에서 본 일본의 위치">
        <div className={styles.wrap}>
          <p className={styles.dataHead}>
            <span className={styles.dataHeadEn}>DATA DESK</span>
            <span className={`${styles.dataHeadJa} ${styles.serif}`}>FIBA 세계 랭킹——일본의 위치</span>
          </p>
          <div className={styles.dataGrid}>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>29위</p>
              <p className={styles.dataLabel}>유스 남자 일본(439.5점)</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>6위</p>
              <p className={styles.dataLabel}>유스 여자 일본(658.2점)</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>22위</p>
              <p className={styles.dataLabel}>시니어 남자 일본</p>
            </div>
            <div className={styles.dataCell}>
              <p className={`${styles.dataNum} ${styles.serif}`}>9위</p>
              <p className={styles.dataLabel}>시니어 여자 일본</p>
            </div>
          </div>
          <p className={styles.dataNote}>
            출처: FIBA 공식 랭킹. 2027년 1월 1일 확인.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>WORLD DESK</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>세계의 육성 사정</h2>
          <p className={styles.sectionLead}>
            나라마다 육성의 모습을 같은 항목으로 기록하는 연재입니다. 아래 기사들은 일본어판에 있습니다.
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>요약</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world-position">세계 속 일본의 현재 위치</Link>
                </h3>
                <p className={styles.itemSummary}>
                  유스 세계 랭킹 남자 29위, 여자 6위. 토대의 넓이와 위쪽의 가늘함을 세계의 숫자와 나란히 놓고, 일본의 육성이 어디에 서 있는지를 정리한 요약편입니다.
                </p>
              </div>
              <span className={styles.itemState}>일본어 기사</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>제1회</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world-taiwan">대만——학교 리그가 아레나를 채우는 나라</Link>
                </h3>
                <p className={styles.itemSummary}>
                  일본과 구조가 가장 가까운 나라. 체육반이 전담 코치와 훈련 상한을 법규에 쓰고, 학교 리그의 코치에게 라이선스를 요구합니다. 학교 안에서 전문화하는 완성형입니다.
                </p>
              </div>
              <span className={styles.itemState}>일본어 기사</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>제2회</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/world-germany">독일——학교가 아니라 클럽이 키우는 나라</Link>
                </h3>
                <p className={styles.itemSummary}>
                  토대는 자원봉사로 돌아가는 2,123곳의 클럽입니다. 입구의 넓이는 클럽의 수가, 지도의 질은 자격 제도가 보장합니다. 일본과 역할 분담이 정반대인 나라입니다.
                </p>
              </div>
              <span className={styles.itemState}>일본어 기사</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>ASIA GROUND</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>아시아의 현장에서</h2>
          <p className={styles.sectionLead}>
            RBA는 아시아 각지에서 클리닉과 교류를 이어 왔습니다. 숫자로 재는 데스크와 함께, 발로 닿은 현장을 기록합니다.
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>대만</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>SPARTANS——대만의 파트너</h3>
                <p className={styles.itemSummary}>
                  대만 SPARTANS는 RBA의 파트너입니다. 2026년 12월에는 오키나와에서 청소년 교류가 열렸습니다. 학교 리그가 강한 나라와의 교류는, 일본의 학교 중심 육성과 마주 보는 거울이 됩니다.
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>말레이시아</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>페낭·쿠알라룸푸르——여러 차례의 클리닉</h3>
                <p className={styles.itemSummary}>
                  페낭과 쿠알라룸푸르에서는 이미 여러 차례 클리닉을 열었습니다. 2026년 12월에는 페낭 주 여자 팀과 공동 캠프를 열었고, U15 여자 선수의 육성을 지원하고 있습니다.
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>한국</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>한국——2027년 서울·경기 클리닉 개최 결정</h3>
                <p className={styles.itemSummary}>
                  한국은 이 페이지를 읽는 여러분의 현장이자, RBA가 클리닉 개최를 결정한 무대입니다. 2027년 서울·경기에서 클리닉을 엽니다. 일정과 장소는 조율 중입니다. 정해지는 대로 이 데스크에서 알립니다.
                </p>
              </div>
              <span className={styles.itemState}>일정 조율 중</span>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>중국</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>선전 유소년 팀——2027년 2월 일본 방문 결정</h3>
                <p className={styles.itemSummary}>
                  중국 선전의 유소년 팀이 2027년 2월 11~16일 일본을 방문하는 일정이 정해졌습니다. 교류의 기록은 방문 뒤에 남깁니다.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>IN OTHER LANGUAGES</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>다른 언어로 읽기</h2>
          <p className={styles.sectionLead}>
            세계의 육성 사정은 일본어판이 본편입니다. 중국어판과 영어 저널에서도 같은 주제를 전합니다.
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>日本語</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media">育つ現場(일본어판)</Link>
                </h3>
                <p className={styles.itemSummary}>
                  세계의 육성 사정 연재와 특집 리포트를 포함한, 이 미디어의 본편입니다.
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>简体中文</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-cn/media">成长现场(중국어 간체판)</Link>
                </h3>
                <p className={styles.itemSummary}>
                  세계의 육성 사정을 일본어판과 같은 무게로 내는 중국어 간체판입니다.
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>繁體中文</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/zh-tw/media">成長現場(중국어 번체판)</Link>
                </h3>
                <p className={styles.itemSummary}>
                  대만 편은 대만 독자를 위해 대만의 말로 다시 쓴 번체판을 실었습니다.
                </p>
              </div>
            </li>
            <li className={styles.item}>
              <span className={styles.itemCat}>ENGLISH</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <a href="https://japanyouthhoopsinsider.substack.com">Japan Youth Hoops(Substack)</a>
                </h3>
                <p className={styles.itemSummary}>
                  일본 육성의 구조와 현장을 편지 형식으로 전하는 영어 저널입니다.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <MediaNextNavKo current="world" />
    </div>
  );
}

/*
 * Scene report #1, Korean edition — photo-led record of the Saga WINTER
 * CLINIC, 2026-12-28/29. Same facts, images and captions structure as the
 * Japanese original (MediaSagaReport).
 */
export function MediaSagaReportKo() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            현장 리포트 / SCENE REPORT — SAGA
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            사가 WINTER CLINIC——이틀, 다섯 개 부의 기록
          </h1>
          <p className={styles.articleMeta}>
            2026년 12월 28일·29일 / 사가현 내 체육관(2곳)
            <br />
            주최: Riot Basketball Academy / 시상 지원: 361° Japan
          </p>
          <p className={styles.disclosure}>
            고지: 이것은 RBA가 직접 주최한 클리닉의 기록입니다. 홍보가 아니라, 당일 현장을 그대로 남기기 위한 '현장 리포트'로 씁니다. 편집 방침은 '<Link href="/ko/media/about">이 미디어에 대하여</Link>'에 공개되어 있습니다.
          </p>
        </header>

        <div className={`${styles.body} ${styles.bodyWide}`}>
          <p>
            연말의 사가에서, 이틀 동안 클리닉을 열었습니다. 모인 것은 사가의 선수만이 아니었습니다. 오이타, 후쿠오카, 나가사키, 히로시마. 현을 넘어 체육관까지 와 주었습니다.
          </p>
          <p>
            구성은 첫날이 세 개 부, 둘째 날이 두 개 부. 모두 다섯 개 부에 48명의 선수가 참가했습니다. 각 부가 끝날 때마다 361° Japan의 우수상을 전했습니다.
          </p>

          <div className={styles.reportFacts} role="group" aria-label="개최 기록">
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>일정</span>
              <span>2026년 12월 28일(월)·29일(화)</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>장소</span>
              <span>사가현 내 체육관(2곳)</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>참가</span>
              <span>선수 48명(사가·오이타·후쿠오카·나가사키·히로시마에서)</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>구성</span>
              <span>모두 5개 부(첫날 3개 부 / 둘째 날 2개 부)</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>시상</span>
              <span>361° 우수상(각 부)</span>
            </p>
            <p className={styles.reportFactRow}>
              <span className={styles.reportFactKey}>주최</span>
              <span>Riot Basketball Academy</span>
            </p>
          </div>

          <figure className={`${styles.sceneFigure} ${styles.sceneFigureCenter}`}>
            <Image
              src="/media/saga-2026/group-2.jpg"
              alt="사가 WINTER CLINIC 단체 사진(2026년 12월 29일, 사가)"
              width={1108}
              height={1477}
              sizes="(max-width: 720px) 100vw, 600px"
              priority
            />
            <figcaption className={styles.photoCaption}>
              단체 사진. 앞쪽의 보드는 361° 우수상의 것입니다. 이 이틀 동안, 각 부가 끝날 때마다 이런 형태로 사진을 찍었습니다.
            </figcaption>
          </figure>

          <p>
            학년도, 소속 팀도 제각각입니다. 그래도 같은 체육관에서 같은 공을 쫓으면, 이름을 외우는 데 시간은 걸리지 않습니다. 클리닉 현장은 언제나 그런 곳입니다.
          </p>

          <div className={styles.sceneGrid}>
            <figure className={styles.sceneFigure}>
              <Image
                src="/media/saga-2026/group-1.jpg"
                alt="사가 WINTER CLINIC 단체 사진(2026년 12월, 사가)"
                width={1108}
                height={1477}
                sizes="(max-width: 720px) 100vw, 440px"
              />
              <figcaption className={styles.photoCaption}>각 부가 끝날 때의 단체 사진에서.</figcaption>
            </figure>
            <figure className={styles.sceneFigure}>
              <Image
                src="/media/saga-2026/group-3.jpg"
                alt="사가 WINTER CLINIC 단체 사진(2026년 12월, 사가)"
                width={1108}
                height={1477}
                sizes="(max-width: 720px) 100vw, 440px"
              />
              <figcaption className={styles.photoCaption}>시상 보드와 함께. 건네는 쪽보다, 들고 있는 쪽의 손이 조금 더 자랑스러워 보였습니다.</figcaption>
            </figure>
          </div>

          <p>
            첫날은 밤 부까지 세 개 부를 이어서 진행했습니다. 창밖이 완전히 어두워져도, 마지막까지 목소리는 나왔습니다.
          </p>

          <figure className={`${styles.sceneFigure} ${styles.sceneFigureCenter}`}>
            <Image
              src="/media/saga-2026/group-4.jpg"
              alt="사가 WINTER CLINIC, 밤 체육관에서의 단체 사진(2026년 12월, 사가)"
              width={1108}
              height={1477}
              sizes="(max-width: 720px) 100vw, 600px"
            />
            <figcaption className={styles.photoCaption}>
              밤의 체육관에서. 창밖은 이미 새까매져 있었습니다.
            </figcaption>
          </figure>

          <p>
            참가해 준 선수들, 보내 주신 보호자 여러분, 공동 주최를 맡아 준 지역 여러분, 시상을 지원해 준 361° Japan 여러분, 감사합니다. 현장의 기록은 여기에 남깁니다.
          </p>
          <p className={styles.photoCaption}>
            사진은 모두 2026년 12월 28·29일, 사가의 회장에서 촬영한 당일 단체 사진입니다(촬영: RBA).
          </p>
        </div>
      </div>
      <div className={styles.wrap}>
        <p className={styles.articleMeta}>
          다른 언어로 읽기: <Link className={styles.textLink} href="/ja/media/saga-winter-clinic-2026">일본어판</Link>
        </p>
      </div>
      <MediaNextNavKo current="saga-2026" />
    </article>
  );
}
