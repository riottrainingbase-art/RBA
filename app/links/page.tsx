import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { InnerPage } from "@/components/inner-page";
import { GrowthClickTracking } from "@/components/growth-click-tracking";


export const metadata: Metadata = { title:"RBA Links", description:"Official RBA applications, communities, learning and supporter links.", robots:{index:false,follow:true}, alternates:{canonical:"https://riotbasketballacademy.com/links"} };


const groups=[
  {label:"JOIN & DEVELOP",items:[
    ["Upcoming programmes","Clinics, camps, tournaments and current participation conditions","/opportunities","events"],
    ["Players & families","Development guidance and opportunities for families","/families","families"],
    ["Coach education","Learning and development resources for coaches","/coaches","coaches"],
    ["MY HOME COURT","RBA ID and ongoing development","/my-homecourt","homecourt"],
    ["D-HUB","Coach education and player development programmes","/d-hub","dhub"],
    ["Japan Experience","Team visits, training and exchange enquiries","/international/japan-experience","japan-experience"],
    ["Work with RBA","Team training, clinics and collaboration enquiries","/work-with-rba","teams"],
    ["Regional hosts","Create local development opportunities","/organizer","organizer"],
  ]},
  {label:"LEARN & CONNECT",items:[
    ["RBA JOURNAL","Development articles and coaching insights","/journal","journal"],
    ["Instagram","Clinics, practice and RBA activity","https://www.instagram.com/riot.basketball.academy/","instagram"],
    ["Threads","Development ideas and open conversation","https://www.threads.com/@riot.basketball.academy","threads"],
    ["Japanese official links","Local programmes, coaching and family information","/ja/links","ja"],
  ]},
  {label:"PARTNER & SUPPORT",items:[
    ["Corporate partnerships","Sponsorship and joint programme enquiries","/partners","partners"],
    ["RBA supporters","Current supporter options and renewal terms (Japanese)","/ja/supporters","supporters"],
    ["Contact","Official enquiries","/contact","contact"],
  ]},
] as const;

export default function LinksPage(){return <InnerPage index="07" kicker="OFFICIAL LINKS" title={<>Everything RBA.<br />One clear place.</>} intro="Current social channels, applications, learning spaces, communities and supporter routes—organised from RBA’s official link hub." next={{label:"Contact RBA",href:"/contact"}}><GrowthClickTracking/><section className="links-directory section-pad">{groups.map(g=><div className="link-group" key={g.label}><p className="section-index">{g.label}</p>{g.items.map(([title,desc,href,id])=><a href={href} data-growth-id={`bio-en-${id}`} target={href.startsWith("http")?"_blank":undefined} rel={href.startsWith("http")?"noreferrer":undefined} key={title}><div><h2>{title}</h2><p>{desc}</p></div><ArrowUpRight size={22}/></a>)}</div>)}</section><section className="source-note section-pad"><p>For current dates, prices, application conditions and payment options, use the relevant official programme or service page.</p><a href="/policies" data-growth-id="bio-en-policies">Terms, safety and cancellation <ArrowUpRight size={16}/></a></section></InnerPage>}
