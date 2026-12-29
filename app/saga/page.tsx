import type {Metadata} from "next";
import Link from "next/link";
import {SiteFrame} from "@/components/site-frame";
import {sagaAllOffers,sagaWinterGrades,sagaWinterEarlybird,isSagaWinterEarlybirdOpen,isSagaDirectCheckoutOpen,sagaEntryMode} from "@/lib/saga-winter-2026";
import {sagaAdmin} from "@/lib/saga-winter-server";
import styles from "@/components/simple-english-entry.module.css";
import { SagaWinterReport, SagaNextSteps } from "@/components/saga-winter-report";

export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Saga Winter Clinic | 28–29 December 2026",description:"Youth basketball clinic in Saga, Japan. Compare all ten plans, fees and current official registration and payment arrangements.",alternates:{canonical:"https://riotbasketballacademy.com/saga",languages:{en:"https://riotbasketballacademy.com/saga",ja:"https://riotbasketballacademy.com/ja/saga"}},openGraph:{title:"Saga Winter Clinic 2026",description:"28–29 December · ten participation plans · official registration",locale:"en_US",url:"https://riotbasketballacademy.com/saga",images:["/rba-logo-original.jpg"]}};
const titles:Record<keyof typeof sagaAllOffers,string>={am:"28 Dec · morning (09:00–12:00)",pm:"28 Dec · afternoon (13:00–16:00)",evening:"28 Dec · evening (17:00–19:00)",daytime:"28 Dec · daytime (09:00–16:00)",full:"28 Dec · all 3 sessions",day2am:"29 Dec · morning (09:00–12:00)",day2pm:"29 Dec · afternoon (13:00–16:00)",day2full:"29 Dec · full day (09:00–16:00)",bothdaytime:"Both days · 4 daytime sessions",bothfull:"Both days · all 5 sessions"};
const jpy=(amount:number)=>"JPY "+amount.toLocaleString("en-US");
const contact="https://form.jotform.com/262590542634055";
export default async function SagaEnglish(){
 const now=new Date().getTime(),early=isSagaWinterEarlybirdOpen(now);let ready=false;
 if(isSagaDirectCheckoutOpen()){try{const admin=sagaAdmin();if(admin){const {data,error}=await admin.from("saga_winter_cutover").select("ready").eq("id",true).maybeSingle();ready=!error&&data?.ready===true;}}catch{/* Remain closed if the backend is unavailable. */}}
 const mode=sagaEntryMode(process.env,ready);
 const plans=Object.entries(sagaAllOffers).map(([id,p])=>({id,title:titles[id as keyof typeof sagaAllOffers],regular:p.amount,price:p.amount-(early?sagaWinterEarlybird.amountOff:0),open:now<Date.parse(p.starts)-3600000}));
 const accepting=plans.some(p=>p.open);
 return <SiteFrame locale="en"><div className={styles.page}>
 <header className={styles.hero}><p className={styles.kicker}>RBA / SAGA WINTER CLINIC 2026</p><h1>Train. Learn. Play.</h1><p className={styles.intro}>28–29 December 2026 · Saga, Japan · elementary and junior-high school players, boys and girls. Choose one of ten plans. All prices are in Japanese yen, tax included, per player.</p><div className={styles.actions}>{accepting?<a className={styles.primary} href="#entry">Choose a plan</a>:<Link className={styles.primary} href="/journal/saga-winter-clinic-2026-report">Read the clinic report</Link>}<Link className={styles.secondary} href="/ja/saga">日本語の開催情報</Link></div></header>
 <SagaWinterReport locale="en"/>
 {!accepting&&<SagaNextSteps locale="en"/>}
 <section id="entry" className={styles.section}><h2>{accepting?"Dates, plans & registration":"Past event: dates, plans & registration record"}</h2>{early&&<p>Early-bird rate: JPY 1,000 off each plan until 20 December, 23:59 Japan time. The current applicable price is shown below.</p>}<div className={styles.events}>{plans.map(p=><article key={p.id} className={styles.event}><strong>{p.title}</strong><div><p className={styles.fee}>{jpy(p.price)}</p>{early&&<del>{jpy(p.regular)}</del>}</div><span>{p.open?"Check availability":"Registration closed"}</span></article>)}</div>
 <aside className={styles.help}><strong>Already registered or paid?</strong><p>Do not submit another application or pay twice. Use your existing reference when asking RBA for assistance.</p><a className={styles.secondary} href={contact}>Check my application</a></aside>
 {!accepting?<p>New registrations have closed.</p>:mode==="maintenance"?<p role="status">Registration is temporarily paused while RBA verifies the payment system. Please contact RBA. Existing reservations remain subject to the original terms.</p>:mode==="manual"?<div className={styles.help}><h2>Apply once</h2><p>Choose the same dates and plan on the official Japanese registration form. RBA checks the application and available places and sends a payment invitation by email. Do not pay before that invitation.</p><Link href="/ja/saga#entry" className={styles.primary}>Open official registration (Japanese) →</Link><a href={contact} className={styles.secondary}>Ask for English assistance</a></div>:<form className={styles.englishSagaForm} method="post" action="/api/clinics/saga-winter-20261228/checkout">
 <h2>Register &amp; pay in one step</h2><input type="hidden" name="locale" value="en"/><input type="hidden" name="early" value={early?"yes":"no"}/>
 <label>Participation plan<select name="plan" defaultValue="" required><option value="" disabled>Choose dates and price</option>{plans.map(p=><option key={p.id} value={p.id} disabled={!p.open}>{p.title} — {jpy(p.price)}{p.open?"":" (closed)"}</option>)}</select></label>
 {([["guardian","Guardian full name","text",100],["email","Guardian email","email",200],["phone","Emergency telephone","tel",30],["player","Player full name","text",100]] as const).map(([name,label,type,max])=><label key={name}>{label}<input name={name} type={type} required maxLength={max}/></label>)}
 <label>School grade<select name="grade" required defaultValue=""><option value="" disabled>Select grade</option>{sagaWinterGrades.map((g,i)=><option key={g} value={g}>Grade {i+1}</option>)}</select></label>
 <label className={styles.checkbox}><input type="checkbox" name="consent" value="yes" required/> I am the responsible guardian and consent to participation and emergency contact.</label>
 <label className={styles.checkbox}><input type="checkbox" name="terms" value="yes" required/> I agree to the fee, dates, cancellation rules and official participation terms.</label>
 <p>Cancellation: 100% refund through 20 Dec; 50% from 21–24 Dec; generally no refund from 25 Dec onward. RBA cancellation: full refund or agreed transfer; applicable law takes priority.</p><button type="submit" className={styles.primary}>Check availability &amp; continue to Stripe</button><p>Payment alone does not confirm attendance. RBA verifies the application and payment first.</p>
 </form>}
 <p>Read the <Link href="/policies">safety and participation summary (English)</Link> and <Link href="/ja/policies">official terms (Japanese)</Link>.</p>
 </section><section className={styles.section}><h2>Venue &amp; preparation</h2><p>28 December: Saga City; details provided to applicants. 29 December: Hokuryo High School Gym, Saga. Maximum 30 players per session. Participants bring basketball shoes, a ball, water and suitable training clothing; verify the event instructions on the official page.</p><Link className={styles.secondary} href="/ja/saga#venue">Venue information (Japanese)</Link></section></div></SiteFrame>;
}
