import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./hosting-manual.module.css";

/**
 * Hosting manual section — the Japan-visit manual (PDF) and the quick
 * inquiry form, wired into the international hubs.
 * Visual rule (user, 2026-12-26): player-centred photography only — players,
 * teams and venues. The director is never the visual face of a programme.
 * Facts follow LINKAGE.md (inbound-manual pack, 2026-12-26): the manual
 * carries no prices; the quotation comes after the consultation.
 */
type Point = { label: string; title: string; body: string };
type ManualCopy = {
  kicker: string;
  title: string;
  lead: string;
  photoAlt: string;
  photoCaption: string;
  points: Point[];
  formCta: string;
  formHref: string;
  pdfCta: string;
  pdfHref: string;
  note?: React.ReactNode;
};

const zhCopy: ManualCopy = {
  kicker: "接待手册 · HOSTING MANUAL",
  title: "赴日篮球交流接待手册",
  lead: "从第一次咨询到平安返程，这本手册把「来日本打球」这件事的每一步都写清楚了：RBA一站式接待的范围、行程推进的顺序、费用与退款、签证文件与出行准备。先看手册，再发咨询——您的问题，大半可以在里面找到答案。",
  photoAlt: "赴日交流的球员与教练团队在体育馆合影",
  photoCaption: "赴日交流球队与RBA教练团队的现场合影。本页照片均来自RBA自身的项目。",
  points: [
    { label: "手册内容", title: "RBA为您一站式接待", body: "项目设计、教练执教、场馆安排、与日本球队的交流比赛、住宿与餐饮、当地交通、抵达接站、签证邀请文件、文化交流与应急支持——RBA负责的范围逐项写明，贵方需要自理的事项也同样写明。" },
    { label: "推进顺序", title: "咨询 → 报价 → 预付 → 准备 → 抵达", body: "咨询（免费、无约束力）→ 沟通确认 → RBA逐项书面报价 → 一次性全额预付后预订成立 → 签证文件与行前准备 → 抵达日本。任何口头沟通都不构成预订。" },
    { label: "两份资料", title: "训练内容看项目资料，来日流程看接待手册", body: "RBA的训练如何进行、课程如何设计，请看《RBA训练营项目资料》；怎么来日本、谁负责什么、费用与退款如何处理，请看这本接待手册。" },
  ],
  formCta: "咨询赴日行程",
  formHref: "https://form.typeform.com/to/upvFgxrc",
  pdfCta: "下载接待手册（PDF）",
  pdfHref: "/files/rba-hosting-manual-zh-cn.pdf",
  note: <>训练内容资料：<a href="/files/rba-clinic-programme-zh-cn.pdf" target="_blank" rel="noopener noreferrer">《RBA训练营项目资料》（PDF）</a>——课程设计、训练流程与营队安排。</>,
};

const enCopy: ManualCopy = {
  kicker: "HOSTING MANUAL",
  title: "Visiting Japan with RBA — the hosting manual",
  lead: "From your first enquiry to the trip home, the manual sets out how a visit to Japan with RBA works: what RBA attends to end to end, the order things happen in, fees and refunds, visa documents and what to prepare. Read it first — most questions are answered inside.",
  photoAlt: "Visiting players and coaches together on court",
  photoCaption: "A visiting group with RBA coaches on court. Photographs on this page are from RBA's own programmes.",
  points: [
    { label: "WHAT'S INSIDE", title: "One team attends to everything", body: "Programme design, RBA coaching, venues, friendly matches against Japanese teams, lodging and meals, local transport, arrival pickup, visa invitation documents, cultural exchange and emergency support — what RBA handles, and what your side arranges, are both written down item by item." },
    { label: "THE ORDER", title: "Enquiry → quotation → payment → preparation → arrival", body: "Enquiry (free, no obligation) → consultation → an itemised written quotation → a single advance payment confirms the booking → visa documents and preparation → arrival in Japan. No verbal exchange ever forms a booking." },
    { label: "TWO DOCUMENTS", title: "Training content in the clinic programme; the visit itself in this manual", body: "For how RBA coaches and designs its sessions, see the RBA clinic programme documents. For how the trip works — who handles what, what it costs and how refunds work — this manual is the document." },
  ],
  formCta: "Enquire about a visit to Japan",
  formHref: "https://form.typeform.com/to/n2R1ELcV",
  pdfCta: "Hosting manual — how a visit to Japan works (PDF)",
  pdfHref: "/files/rba-hosting-manual-en.pdf",
};

const zhTwCopy: ManualCopy = {
  kicker: "接待手冊 · HOSTING MANUAL",
  title: "與RBA一起赴日——接待手冊",
  lead: "從第一次洽詢到返程，這本手冊說明了與RBA一起赴日的整個流程：RBA全程負責的事項、事情推進的順序、費用與退款、簽證文件與需要準備的事項。請先閱讀手冊——大多數問題都能在裡面找到答案。",
  photoAlt: "來訪球員與教練在球場上合影",
  photoCaption: "來訪團隊與RBA教練在球場上。本頁照片均來自RBA自身的活動。",
  points: [
    { label: "手冊內容", title: "一支團隊全程負責", body: "活動設計、RBA教練指導、場地、與日本球隊的友誼賽、住宿與餐食、當地交通、抵達接送、簽證邀請文件、文化交流與緊急支援——RBA負責的事項，以及貴方需要安排的事項，都逐項寫明。" },
    { label: "推進順序", title: "洽詢 → 報價 → 付款 → 準備 → 抵達", body: "洽詢（免費、無義務）→ 諮詢溝通 → 逐項書面報價 → 一次性預付後預訂成立 → 簽證文件與行前準備 → 抵達日本。任何口頭溝通都不構成預訂。" },
    { label: "兩份資料", title: "訓練內容看訓練營項目資料，赴日流程看這本手冊", body: "想了解RBA如何執教與設計課程，請看RBA訓練營項目資料；想了解赴日行程如何進行——誰負責什麼、費用多少、退款如何處理——請看這本手冊。" },
  ],
  formCta: "洽詢赴日行程",
  formHref: "https://form.typeform.com/to/n2R1ELcV",
  pdfCta: "接待手冊——赴日行程說明（英文版PDF）",
  pdfHref: "/files/rba-hosting-manual-en.pdf",
};

const koCopy: ManualCopy = {
  kicker: "HOSTING MANUAL",
  title: "RBA와 함께하는 일본 방문 — 호스팅 매뉴얼",
  lead: "첫 문의부터 귀국까지, 이 매뉴얼은 RBA와 함께하는 일본 방문이 어떻게 진행되는지 설명합니다: RBA가 처음부터 끝까지 맡는 것, 진행 순서, 비용과 환불, 비자 서류와 준비 사항. 먼저 읽어 보세요 — 대부분의 질문에 대한 답이 안에 있습니다.",
  photoAlt: "방문 선수와 코치가 코트에서 함께 있는 모습",
  photoCaption: "방문 그룹과 RBA 코치가 코트에서. 이 페이지의 사진은 모두 RBA 자체 프로그램의 것입니다.",
  points: [
    { label: "수록 내용", title: "한 팀이 모든 것을 맡습니다", body: "프로그램 설계, RBA 코칭, 체육관, 일본 팀과의 교류 경기, 숙소와 식사, 현지 이동, 도착 픽업, 비자 초청 서류, 문화 교류와 비상 지원 — RBA가 맡는 것과 귀 팀이 준비하는 것을 모두 항목별로 적었습니다." },
    { label: "진행 순서", title: "문의 → 견적 → 결제 → 준비 → 도착", body: "문의(무료, 의무 없음) → 상담 → 항목별 서면 견적 → 일시 선불 결제로 예약 확정 → 비자 서류와 준비 → 일본 도착. 구두 대화만으로는 예약이 성립하지 않습니다." },
    { label: "두 가지 자료", title: "훈련 내용은 클리닉 프로그램, 방문 자체는 이 매뉴얼", body: "RBA가 어떻게 지도하고 세션을 설계하는지는 RBA 클리닉 프로그램 자료를, 여행이 어떻게 진행되는지 — 누가 무엇을 맡는지, 비용과 환불은 어떻게 되는지 — 는 이 매뉴얼을 확인하세요." },
  ],
  formCta: "일본 방문 문의하기",
  formHref: "https://form.typeform.com/to/n2R1ELcV",
  pdfCta: "호스팅 매뉴얼 — 일본 방문 안내 (영어 PDF)",
  pdfHref: "/files/rba-hosting-manual-en.pdf",
};

const mnCopy: ManualCopy = {
  kicker: "ХҮЛЭЭН АВАХ ГАРЫН АВЛАГА · HOSTING MANUAL",
  title: "RBA-тай Япон руу — хүлээн авах гарын авлага",
  lead: "Эхний асуултаас гэртээ харих хүртэл энэ гарын авлагад RBA-тай Японд айлчлах явц хэрхэн өрнөдгийг бичсэн: RBA юуг эхнээс нь дуустал хариуцдаг, зүйлс ямар дарааллаар явдаг, төлбөр ба буцаан олголт, визний баримт бичиг, бэлтгэх зүйлс. Эхлээд уншаарай — ихэнх асуултын хариулт дотор нь бий.",
  photoAlt: "Айлчилж ирсэн тоглогчид, дасгалжуулагчид талбай дээр хамтдаа",
  photoCaption: "Айлчилсан баг RBA-ийн дасгалжуулагчидтай талбай дээр. Энэ хуудасны зургууд бүгд RBA-ийн өөрийн хөтөлбөрүүдээс.",
  points: [
    { label: "ДОТОР НЬ ЮУ БАЙГАА ВЭ", title: "Нэг баг бүгдийг хариуцдаг", body: "Хөтөлбөрийн зохион байгуулалт, RBA-ийн дасгалжуулалт, талбай, Японы багуудтай нөхөрсөг тоглолт, байр ба хоол, орон нутгийн тээвэр, ирэхэд тосох, визний урилгын баримт бичиг, соёлын солилцоо, яаралтай тусламж — RBA юуг хариуцаж, танай тал юуг зохицуулахыг зүйл бүрээр бичсэн." },
    { label: "ДАРААЛАЛ", title: "Асуулт → үнийн санал → төлбөр → бэлтгэл → ирэх", body: "Асуулт (үнэгүй, заавал биш) → зөвлөгөө → зүйлчилсэн бичгэн үнийн санал → нэг удаагийн бүрэн урьдчилгаа төлбөрөөр захиалга баталгаажна → визний баримт бичиг ба бэлтгэл → Японд ирэх. Аман яриа хэзээ ч захиалга болдоггүй." },
    { label: "ХОЁР БАРИМТ БИЧИГ", title: "Сургалтын агуулга — клиникийн хөтөлбөрт, айлчлал өөрөө — энэ гарын авлагад", body: "RBA хэрхэн дасгалжуулж, хичээлээ хэрхэн зохион байгуулдаг талаар RBA-ийн клиникийн хөтөлбөрийн баримт бичгээс үзээрэй. Аялал хэрхэн өрнөдөг — хэн юуг хариуцдаг, үнэ хэд вэ, буцаан олголт яаж вэ — гэдгийг энэ гарын авлагаас үзээрэй." },
  ],
  formCta: "Японд айлчлах талаар асуух (англи маягт)",
  formHref: "https://form.typeform.com/to/n2R1ELcV",
  pdfCta: "Хүлээн авах гарын авлага — Японд айлчлах тухай (англи PDF)",
  pdfHref: "/files/rba-hosting-manual-en.pdf",
};

function HostingManualSection({ c }: { c: ManualCopy }) {
  return (
    <div className={styles.wrap}>
      <section className={styles.band} aria-label={c.kicker}>
        <div className={styles.inner}>
          <p className={styles.kicker}>{c.kicker}</p>
          <h2>{c.title}</h2>
          <p className={styles.lead}>{c.lead}</p>
          <div className={styles.layout}>
            <figure className={styles.photo}>
              <Image src="/media/support/players-and-coaches.jpg" alt={c.photoAlt} width={1536} height={1152} sizes="(max-width: 820px) 100vw, 50vw" />
              <figcaption>{c.photoCaption}</figcaption>
            </figure>
            <div className={styles.points}>
              {c.points.map((p) => (
                <article key={p.title}>
                  <p className={styles.label}>{p.label}</p>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
          <div className={styles.ctaRow}>
            <a className={styles.ctaPrimary} href={c.formHref} target="_blank" rel="noopener noreferrer">{c.formCta}<ArrowRight size={17} /></a>
            <a className={styles.ctaGhost} href={c.pdfHref} target="_blank" rel="noopener noreferrer">{c.pdfCta}<ArrowRight size={17} /></a>
          </div>
          {c.note && <p className={styles.note}>{c.note}</p>}
        </div>
      </section>
    </div>
  );
}

export function HostingManualCn() {
  return <HostingManualSection c={zhCopy} />;
}

export function HostingManualEn() {
  return <HostingManualSection c={enCopy} />;
}

export function HostingManualZhTw() {
  return <HostingManualSection c={zhTwCopy} />;
}

export function HostingManualKo() {
  return <HostingManualSection c={koCopy} />;
}

export function HostingManualMn() {
  return <HostingManualSection c={mnCopy} />;
}
