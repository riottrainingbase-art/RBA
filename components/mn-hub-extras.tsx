import { ArrowRight } from "lucide-react";
import styles from "./mn-hub-extras.module.css";

/**
 * Extra sections for the Mongolian international hub (/mn/international),
 * inserted after AsiaHostingMn. Concise Mongolian (Cyrillic) equivalent of
 * the CN hub extras: purpose pathways, programme overview, process, contact.
 * Terminology follows asia-hosting-mn.tsx (Сэндай, сагсан бөмбөг, клиник,
 * кэмп, бичгэн үнийн санал; RBA UNITED / RIZEHOPE / D-HUB kept in Latin).
 * No new prices are published here, and nothing promises a reply in
 * Mongolian — enquiry languages stay as published on the hub.
 */
const teamForm = "https://form.jotform.com/263084520901047";
const quickForm = "https://form.typeform.com/to/n2R1ELcV";
const wa = "https://wa.me/818032483703?text=" + encodeURIComponent("Сайн байна уу, RBA-ийн Япон дахь сагсан бөмбөгийн солилцооны талаар асуух зүйл байна. Байгууллага, насны ангилал, хүссэн огноо, зорилгоо бичье:");

const pathways = [
  { num: "01", title: "Баг Японд айлчлах", body: "Багаа Япон руу авчрах: Японы сургууль, клубын багуудтай хамтарсан сургалт, нөхөрсөг тоглолт, RBA-ийн клиник сургалт. Огноо, насны ангилал, өрсөлдөгч багийг аливаа амлалт өгөхөөс өмнө бичгээр баталгаажуулна.", href: "/international/japan-experience", cta: "Япон дахь солилцоо (англи хуудас)" },
  { num: "02", title: "RBA-г орон нутагтаа урих", body: "RBA-ийн дасгалжуулагчдыг өөрийн хотдоо клиник эсвэл кэмп зохион байгуулахаар урихыг хүсвэл баг, талбай, хүссэн огноогоо хэлнэ үү. Боломжтой хэлбэрийг эхлээд баталгаажуулна.", href: "/organizer", cta: "Зохион байгуулагчийн хуудас (англи)" },
  { num: "03", title: "Тоглогч ганцаараа оролцох", body: "Тоглогч бүхэл багаараа явах шаардлагагүй. RBA UNITED-ээр дамжин тоглогч сургууль эсвэл клубынхаа харьяаллыг хадгалж, хөтөлбөрийн хугацаанд UNITED багт нэгдээд, дараа нь өөрийн баг руугаа буцдаг.", href: "/opportunities", cta: "Оролцооны боломжууд (англи хуудас)" },
  { num: "04", title: "Дасгалжуулагчийн суралцах, хөгжих", body: "D-HUB-ийн дасгалжуулагчийн сургалтын агуулга, Япон дахь сургалт, талбай дээрх ажиглалтаар орчин үеийн сагсан бөмбөгийн сургалтын зохион байгуулалт, өсвөрийн хөгжлийн аргыг суралцаж, өөрийн багтаа авч явна.", href: "/d-hub", cta: "D-HUB дасгалжуулагчийн сургалт (англи)" },
  { num: "05", title: "RBA-тай хамтран ажиллах", body: "Сургууль, сагсан бөмбөгийн академи, аяллын үйлчилгээ үзүүлэгч, брэндүүд өсвөрийн сагсан бөмбөгийн солилцоо эсвэл хамтын хөтөлбөр хэрэгжүүлэхийг хүсвэл хамтын ажиллагааны санаагаа эхлээд бичнэ үү. Нөхцөлийг зүйл бүрээр баталгаажуулна.", href: "/international/partner-with-us", cta: "Хамтын ажиллагаа (англи хуудас)" },
];

const programmes = [
  { title: "Академийн сургалт", body: "Сэндайг түшиглэсэн өдөр тутмын сургалт — нас, үе шатанд тааруулан тоглогчдыг тасралтгүй хөгжүүлдэг RBA-ийн хөгжлийн үндэс." },
  { title: "Клиникүүд", body: "Япон болон гадаадад зохион байгуулагддаг, тодорхой хөгжлийн сэдэвтэй богино хугацааны эрчимтэй сургалтууд." },
  { title: "Кэмпүүд", body: "Окинавагийн олон улсын кэмп шиг сургалт, тоглолт, багийн амьдралыг хэдэн өдөрт нэгтгэсэн байрлах хэлбэрийн хөтөлбөрүүд." },
  { title: "RBA UNITED", body: "Тоглогч өөрийн харьяаллаа хадгалсан чигээрээ UNITED багаар тэмцээн, солилцоонд оролцдог — ганцаарчилсан тоглогчдын олон улсын талбарт гарах зам." },
  { title: "RIZEHOPE JAPAN", body: "Сэндайн ойролцоо зохион байгуулагддаг олон улсын өсвөрийн солилцооны наадам; гадаадын багууд болон ганцаарчилсан тоглогчид оролцох боломжтой." },
  { title: "Японд хүлээн авах", body: "Гадаадын багуудад зориулсан Япон дахь солилцооны зохион байгуулалт: хөтөлбөрийн зохион байгуулалт, өрсөлдөгч тааруулах, талбай, арга хэмжээний үйл ажиллагаа — нөхцөлийг зүйл бүрээр бичгэн үнийн саналаар баталгаажуулна." },
  { title: "D-HUB", body: "Дасгалжуулагчдад зориулсан суралцах, хөгжих тогтолцоо — RBA-ийн хөгжлийн арга, туршлагыг талбайдаа авч явах боломжтой агуулга болгон зохион байгуулсан." },
];

const steps = [
  { num: "АЛХАМ 1", title: "Асуулт", body: "Доорх маягтаар байгууллага, улс, насны ангилал, ойролцоо тоо, хүссэн огноо, тоглогчдыг юу сураасай гэж хүсч байгаагаа бичнэ үү. Асуулт үнэ төлбөргүй бөгөөд заавал биш." },
  { num: "АЛХАМ 2", title: "Саналыг нэгтгэх", body: "RBA таны зорилгод тааруулан санал боловсруулдаг: сургалт, тоглолтын агуулга, өрсөлдөгч баг, талбайн боломж, явцын дарааллыг зүйл бүрээр бичгэн үнийн саналаар танилцуулна." },
  { num: "АЛХАМ 3", title: "Төлбөр, нөхцөлийг бичгээр баталгаажуулах", body: "Төлбөр, хамрах хүрээ, цуцлалт ба буцаан олголт, даатгал, харгалзалтын зохицуулалтыг төлбөр хийхээс өмнө бичгээр бичдэг. Бичгэн нөхцөлийг хүлээн зөвшөөрсний дараа л төлбөрийн шат руу орно." },
  { num: "АЛХАМ 4", title: "Хэрэгжүүлэх ба дүгнэх", body: "Хөтөлбөр бичгэн саналын дагуу хэрэгжинэ; дууссаны дараа тоглогчид, дасгалжуулагчидтай хамт дүгнэж, сурсан зүйлээ өдөр тутмын сургалт руугаа авч явна." },
];

export function MnHubExtras() {
  return (
    <div className={styles.wrap}>
      <section className={`${styles.band} ${styles.bandIvory}`} aria-label="Зорилгоор зам сонгох">
        <div className={styles.inner}>
          <p className={styles.kicker}>ЭНДЭЭС ЭХЭЛ · PATHWAYS</p>
          <h2>Эхлээд зорилгоороо замаа сонгоорой</h2>
          <p className={styles.lead}>Энэ хуудсанд ирэх шалтгаан өөр өөр: багаа Япон руу авчрах, RBA-г орон нутагтаа урих, тоглогч ганцаараа оролцох, дасгалжуулагч суралцах, эсвэл RBA-тай хамтран ажиллах. Зорилгодоо хамгийн ойр байгаа нэгийг олоорой.</p>
          <div className={styles.grid5}>
            {pathways.map((p) => (
              <article className={styles.card} key={p.num}>
                <p className={styles.num}>{p.num}</p>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <a href={p.href}>{p.cta} →</a>
              </article>
            ))}
            <article className={styles.card}>
              <p className={styles.num}>АСУУЛТ</p>
              <h3>Замаа хараахан шийдээгүй бол эхлээд асуугаарай</h3>
              <p>Зорилго тодорхойгүй байсан ч болно. Нөхцөл байдлаа бичнэ үү — тохирох замыг эхлээд хамтдаа нэгтгэж, дараа нь санал, төлбөрийн тухай ярилцана.</p>
              <a href={teamForm} target="_blank" rel="noopener noreferrer">Багийн саналын маягт ↗</a>
            </article>
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandWhite}`} aria-label="RBA болон хөтөлбөрийн тогтолцоо">
        <div className={styles.inner}>
          <p className={styles.kicker}>RBA-ИЙН ТУХАЙ · ABOUT</p>
          <h2>RBA болон хөтөлбөрийн тогтолцоо</h2>
          <p className={styles.lead}>Riot Basketball Academy (RBA) нь Японы Сэндай хотод байрлах, 2020 онд байгуулагдсан өсвөрийн сагсан бөмбөгийн хөгжлийн академи юм. Бидний ажил бол Японы хөгжлийн талбарыг дэлхийтэй холбох — тоглогч бүрд үе шатанд нь тохирсон сургалт, тоглолт, солилцоог хүргэх явдал юм. RBA-ийн хөгжил нь сонгон шалгаруулалт биш: эрт ялалтыг хөөцөлдөхгүй, орчин үеийн сагсан бөмбөгийн суурь болон урт хугацааны өсөлтийг төвд тавьж, FIBA WABC зэрэг олон улсын өсвөрийн хөгжлийн сургалтын агуулгыг тусгадаг — гэхдээ ямар ч мэргэшил, гэрчилгээг хэтрүүлэн амладаггүй.</p>
          <div className={styles.gridProg}>
            {programmes.map((p) => (
              <article className={styles.card} key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandIvory}`} aria-label="Асуултаас хэрэгжүүлэх хүртэлх явц">
        <div className={styles.inner}>
          <p className={styles.kicker}>ЯВЦ · PROCESS</p>
          <h2>Асуултаас хэрэгжүүлэх хүртэлх явц</h2>
          <div className={styles.steps}>
            {steps.map((s) => (
              <div className={styles.step} key={s.num}>
                <b>{s.num}</b>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.note}>Төлбөр: хүлээн авалт, солилцооны төлбөрийг бичгэн үнийн саналын нийт дүнгээр нэг удаа бүрэн урьдчилан төлнө; буцаан олголтын стандарт нь энэ хуудасны дээрх «Дэлгэрэнгүй нөхцөл»-тэй ижил байна (хөтөлбөрийн эхний өдрөөс тоолно: 8 ба түүнээс дээш хоногийн өмнө 100%, 7–4 хоногийн өмнө 50%, 3 хоногийн өмнөөс зарчмын хувьд буцаан олголтгүй).</p>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandDark}`} aria-label="Асуулт ба холбоо барих">
        <div className={styles.inner}>
          <p className={styles.kicker}>АСУУЛТ · CONTACT</p>
          <h2>Нэг асуултаас эхлээрэй</h2>
          <p className={styles.lead}>Байгууллага, насны ангилал, хүссэн огноо, зорилгоо бичнэ үү — ойролцоо байхад хангалттай, үлдсэнийг нь хамтдаа нэгтгэе. Асуултыг англи, япон, уламжлалт хятад, солонгос хэлээр илгээж болно.</p>
          <div className={styles.ctaRow}>
            <a className={styles.ctaPrimary} href={teamForm} target="_blank" rel="noopener noreferrer">Багийн саналын маягт<ArrowRight size={17} /></a>
            <a className={styles.ctaGhost} href={quickForm} target="_blank" rel="noopener noreferrer">Түргэн асуулт (англи маягт)</a>
            <a className={styles.ctaGhost} href={wa} target="_blank" rel="noreferrer">WhatsApp-аар асуух</a>
            <a className={styles.ctaGhost} href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a>
          </div>
        </div>
      </section>
    </div>
  );
}
