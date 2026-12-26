import type {Metadata} from "next";
import { RizehopeFestivalExperience } from "@/components/rizehope-festival-experience";
import Image from "next/image";
import {SiteFrame} from "@/components/site-frame";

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
 const open = new Date().getTime() < Date.parse("2027-02-27T00:00:00+09:00");
 const navy="#132943",line="#d7dbdd";
 return <SiteFrame locale="en">
  <main lang="en" style={{background:"#f8f7f4",color:navy,minHeight:"100vh"}}>
   <div style={{maxWidth:1100,margin:"0 auto",padding:"34px 18px 85px"}}>
    <a href="/international" style={{fontSize:13,textDecoration:"underline",color:"#425c72"}}>← RBA International</a>
    <header style={{display:"flex",alignItems:"center",gap:19,padding:"34px 0 30px",borderBottom:"1px solid #d6d9dc"}}>
      <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy official logo" width={83} height={83} style={{objectFit:"contain",borderRadius:3}}/>
      <div><p style={{fontSize:12,letterSpacing:".14em",fontWeight:800,margin:"0 0 9px"}}>RBA INTERNATIONAL / MIYAGI, JAPAN</p>
       <h1 style={{fontSize:"clamp(29px,4.6vw,53px)",lineHeight:1.16,margin:0}}>RIZEHOPE JAPAN 2027</h1></div>
    </header>
    <div style={{padding:"30px 0 22px",maxWidth:820}}>
      <p style={{fontSize:14,fontWeight:700,letterSpacing:".08em",color:"#967650"}}>27–28 FEBRUARY 2027 · SHIBATA / NEAR SENDAI</p>
      <p style={{fontSize:15,fontWeight:800,letterSpacing:".04em",color:"#8a3b0e",margin:"2px 0 0"}}>Applications close: January 12, 2027</p>
      <h2 style={{fontSize:"clamp(26px,4.3vw,41px)",lineHeight:1.28,margin:"12px 0"}}>Bring your U12 team to Miyagi.</h2>
      <p style={{lineHeight:1.9,color:"#3d5065",fontSize:17}}>An international U12 youth basketball exchange is being prepared in Miyagi Prefecture. Visiting clubs may wish to combine the exchange with a longer stay, additional learning and experiences in northern Japan. Tell us what fits your team; we will help plan the basketball side and introduce appropriate travel providers.</p>
      <a href="https://form.jotform.com/263325036938057" target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",background:navy,color:"white",padding:"15px 21px",fontWeight:800,textDecoration:"none",marginTop:11}}>International team application</a>
      <p style={{fontSize:13,color:"#596b7a",lineHeight:1.8}}>Applying is free. Use the same club name and adult contact email throughout. Select “Apply for a Team Place” to request the fee in JPY, any early-entry rate and its deadline. RBA reviews eligibility and sends terms and payment instructions individually.</p>
      <p>Returning clubs can respond to a written offer or submit a full replacement roster through the same form. Please enter player details only when RBA invites your team to submit its roster.</p>
    </div>
    <RizehopeFestivalExperience locale="en" open={open}/>
    <section style={{padding:"27px 0",borderTop:`1px solid ${line}`}} aria-labelledby="stay">
      <h2 id="stay" style={{fontSize:27}}>Choose a visit that suits your club</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:16}}>
        {plans.map(p=><article key={p.nights} style={{background:"#fff",padding:23,border:`1px solid ${line}`}}>
          <p style={{fontSize:11,fontWeight:800,letterSpacing:".12em",color:"#93734d"}}>{p.label}</p>
          <h3 style={{fontSize:22,margin:"12px 0 8px"}}>{p.nights}</h3>
          <strong style={{fontSize:13}}>{p.dates}</strong>
          <p style={{fontSize:14,lineHeight:1.85,color:"#4d5e6b"}}>{p.details}</p>
        </article>)}
      </div>
      <p style={{fontSize:13,lineHeight:1.8,color:"#516579"}}>Possible activities include Sendai, Matsushima Bay and regional Tohoku cultural experiences; all are optional and depend on season, opening hours, weather, budget, child supervision and supplier confirmation.</p>
    </section>
    <section style={{padding:"30px 0",borderTop:`1px solid ${line}`}} aria-labelledby="fees">
      <h2 id="fees" style={{fontSize:27}}>Fees confirmed in a written quotation</h2>
      <p style={{lineHeight:1.85,maxWidth:830}}>There is no single published fee for overseas teams. After your free application, RBA confirms the sports participation fee, deadlines and conditions for your team in a written quotation, and only then sends individual payment instructions. Travel costs are not included in the participation fee: international flights, accommodation, transport, meals, visa/passport charges and personal travel-medical insurance are arranged and paid separately with the appropriate providers, unless a written quotation states otherwise.</p>
    </section>
    <section style={{padding:"26px 0",borderTop:`1px solid ${line}`}} aria-labelledby="responsibility">
     <h2 id="responsibility" style={{fontSize:27}}>One clear plan. Separate responsibilities.</h2>
     <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:14}}>
     {topics.map(([h,b])=><article key={h} style={{padding:"18px 20px",background:"#fff",border:`1px solid ${line}`}}><h3 style={{fontSize:17,margin:"0 0 9px"}}>{h}</h3><p style={{fontSize:14,lineHeight:1.8,margin:0,color:"#4f6072"}}>{b}</p></article>)}
     </div>
    </section>
    <section style={{marginTop:18,background:navy,color:"#fff",padding:"28px 26px"}} aria-labelledby="next">
      <h2 id="next" style={{fontSize:27,marginTop:0}}>Still exploring a visit?</h2>
      <p style={{lineHeight:1.85,maxWidth:740}}>An adult club representative can share the country and city, estimated U12 birth years, number of players and adult chaperones, travel window, preferred airport and whether your group prefers more games, training or cultural experiences. We will discuss a tailored plan once we know your priorities.</p>
      <a href="https://form.jotform.com/263325036938057" target="_blank" rel="noopener noreferrer" style={{display:"inline-block",padding:"14px 20px",background:"#fff",color:navy,fontWeight:800,textDecoration:"none",margin:"10px 0"}}>International team enquiry</a>
      <p style={{fontSize:13,opacity:.87,lineHeight:1.7}}>Do not submit children&apos;s names, passports or medical records in ordinary email or public messaging. For group enquiries: <a style={{color:"#fff"}} href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a>. No deposit is requested.</p>
    </section>
   </div>
  </main>
 </SiteFrame>;
}
