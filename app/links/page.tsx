import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { InnerPage } from "@/components/inner-page";


export const metadata: Metadata = { title:"RBA Links", description:"Official RBA applications, communities, learning and supporter links.", alternates:{canonical:"/links"} };


const groups=[
  {label:"JOIN & DEVELOP",items:[
    ["Upcoming programmes","Clinics, camps, tournaments and current participation conditions","/opportunities"],
    ["MY HOME COURT","RBA ID and ongoing development","/my-homecourt"],
    ["D-HUB","Coach education and player development programmes","/d-hub"],
    ["Japan Experience","Team visits, training and exchange enquiries","/international/japan-experience"],
  ]},
  {label:"LEARN & CONNECT",items:[
    ["RBA JOURNAL","Development articles and coaching insights","/journal"],
    ["Instagram","Clinics, practice and RBA activity","https://www.instagram.com/riot.basketball.academy/"],
    ["Threads","Development ideas and open conversation","https://www.threads.com/@riot.basketball.academy"],
    ["Japanese official links","Local programmes, coaching and family information","/ja/links"],
  ]},
  {label:"PARTNER & SUPPORT",items:[
    ["Corporate partnerships","Sponsorship and joint programme enquiries","/partners"],
    ["RBA supporters","Current supporter options and renewal terms (Japanese)","/ja/supporters"],
    ["Contact","Official enquiries","/contact"],
  ]},
] as const;

export default function LinksPage(){return <InnerPage index="07" kicker="OFFICIAL LINKS" title={<>Everything RBA.<br />One clear place.</>} intro="Current social channels, applications, learning spaces, communities and supporter routes—organised from RBA’s official link hub." next={{label:"Contact RBA",href:"/contact"}}><section className="links-directory section-pad">{groups.map(g=><div className="link-group" key={g.label}><p className="section-index">{g.label}</p>{g.items.map(([title,desc,href])=><a href={href} target={href.startsWith("http")?"_blank":undefined} rel={href.startsWith("http")?"noreferrer":undefined} key={title}><div><h2>{title}</h2><p>{desc}</p></div><ArrowUpRight size={22}/></a>)}</div>)}</section><section className="source-note section-pad"><p>For current dates, prices, application conditions and payment options, use the relevant official programme or service page.</p><a href="/ja/links">Japanese official link hub <ArrowUpRight size={16}/></a></section></InnerPage>}
