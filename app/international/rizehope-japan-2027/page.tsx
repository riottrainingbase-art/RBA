import type {Metadata} from "next";
import { RizehopeJapan2027Localized } from "@/components/rizehope-japan-2027-localized";
import {SiteFrame} from "@/components/site-frame";
import styles from "@/components/event-registration.module.css";

export const metadata:Metadata={
 title:"RIZEHOPE JAPAN 2027 | International U12 Basketball & Tohoku Stays",
 description:"Explore a youth basketball exchange in Miyagi on 27–28 February 2027. Applications close on 12 January 2027. Overseas team fees are confirmed per team in a written quotation; no team acceptance or travel booking yet.",
 alternates:{canonical:"https://riotbasketballacademy.com/international/rizehope-japan-2027"},
 openGraph:{title:"RIZEHOPE JAPAN 2027 | Basketball, Tohoku & Cultural Exchange",description:"Basketball on 27–28 February 2027. Applications close on 12 January 2027. Explore 3-, 4- and 6-night Japan visits for overseas U12 teams. Fees are confirmed per team in a written quotation. Non-binding planning only.",type:"website",url:"https://riotbasketballacademy.com/international/rizehope-japan-2027",images:["/rba-logo-original.jpg"]},
};
const plans=[
 {label:"FOCUSED VISIT",nights:"3 nights / 4 days",dates:"26 February – 1 March",details:"Arrival, two basketball exchange days, departure. Includes planned team meals and local travel, subject to quotes."},
 {label:"BASKETBALL + SENDAI",nights:"4 nights / 5 days",dates:"26 February – 2 March",details:"An additional day to explore Sendai or Matsushima and share experiences as a team."},
 {label:"TOHOKU DISCOVERY",nights:"6 nights / 7 days",dates:"24 February – 2 March",details:"More time for an optional development clinic, cultural experiences and regional discovery before or after the event."},
];
const topics=[
 ["What RBA can coordinate","Development-focused games, Japanese club introductions subject to acceptance, additional coaching or training concepts, host-side communication and child-safe sporting operations."],
 ["What travel professionals arrange","Hotel rooms, group coach transport, excursions and relevant travel services are quoted, booked, contracted and charged by suitable registered travel providers or direct suppliers. RBA does not sell a confirmed bundled tour here."],
 ["Food and health","Request group-level dietary and accessibility numbers first. Specific allergen, cross-contact, medical action plans and guardian consents are handled securely only when necessary and by authorised staff."],
 ["When a place is confirmed","Final age rules, national and regional sports approvals where applicable, facility conditions, adult supervision, team capacity, cancellation terms and written acceptance must all be in place first."],
];
export const dynamic = "force-dynamic";
export default function RizehopeInternational(){
 return <SiteFrame locale="en">
  <RizehopeJapan2027Localized locale="en"/>
  <div className={styles.event} lang="en">
   <section className={styles.section} aria-labelledby="stay">
    <h2 id="stay">Choose a visit that suits your club</h2>
    <div className={styles.grid}>
     {plans.map(p=><article key={p.nights} className={styles.panel}>
       <p className={styles.kicker}>{p.label}</p>
       <h3>{p.nights}</h3>
       <strong>{p.dates}</strong>
       <p>{p.details}</p>
     </article>)}
    </div>
    <p className={styles.small}>Possible activities include Sendai, Matsushima Bay and regional Tohoku cultural experiences; all are optional and depend on season, opening hours, weather, budget, child supervision and supplier confirmation.</p>
   </section>
   <section className={styles.section} aria-labelledby="fees">
    <h2 id="fees">Fees confirmed in a written quotation</h2>
    <div className={styles.panel}>
     <p>There is no single published fee for overseas teams. After your free application, RBA confirms the sports participation fee, deadlines and conditions for your team in a written quotation, and only then sends individual payment instructions. Travel costs are not included in the participation fee: international flights, accommodation, transport, meals, visa/passport charges and personal travel-medical insurance are arranged and paid separately with the appropriate providers, unless a written quotation states otherwise.</p>
    </div>
   </section>
   <section className={styles.section} aria-labelledby="responsibility">
    <h2 id="responsibility">One clear plan. Separate responsibilities.</h2>
    <div className={styles.grid}>
     {topics.map(([h,b])=><article key={h} className={styles.panel}><h3>{h}</h3><p>{b}</p></article>)}
    </div>
   </section>
   <section className={styles.section} aria-labelledby="next">
    <h2 id="next">Still exploring a visit?</h2>
    <div className={styles.panel}>
     <p>An adult club representative can share the country and city, estimated U12 birth years, number of players and adult chaperones, travel window, preferred airport and whether your group prefers more games, training or cultural experiences. We will discuss a tailored plan once we know your priorities.</p>
     <a className={styles.primary} href="https://form.jotform.com/263325036938057" target="_blank" rel="noopener noreferrer">International team enquiry</a>
     <p className={styles.small}>Do not submit children&apos;s names, passports or medical records in ordinary email or public messaging. For group enquiries: <a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a>. No deposit is requested.</p>
    </div>
   </section>
  </div>
 </SiteFrame>;
}
