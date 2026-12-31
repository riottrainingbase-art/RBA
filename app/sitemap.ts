import type { MetadataRoute } from "next";
import rtbJournal from "./ja/rtb/journal/articles.json";
import { malayPaths } from "@/lib/malay-public-pages";
import { getPublicJournalPosts, type ContentLocale } from "@/lib/public-content";
import { journalLearningPaths } from "@/lib/journal-learning-paths";

export const revalidate=300;

const base="https://riotbasketballacademy.com";
const locales=["","/ja","/zh-tw","/zh-cn","/ko"] as const;
const core=["/regional-program","","/players","/families","/coaches","/home-court","/my-homecourt","/my-homecourt/players","/my-homecourt/families","/my-homecourt/coaches","/community","/impact","/d-hub","/d-hub/coaches","/d-hub/players","/united","/connect","/organizer","/about","/approach","/schedule","/payments","/clinic-request","/events/torsten-loibl-online-clinic","/asia","/partners","/contact","/social","/policies","/registration","/camp","/faq","/international","/network","/opportunities","/platform","/regional-host","/sponsor","/team","/verified","/journal","/journal/coaches"] as const;
const japanExperiencePages=locales.flatMap(locale=>[`${locale}/international/japan-experience`,`${locale}/international/partner-with-us`,`${locale}/international/academy-partnership`]);
const japanCourtExchangePages=locales.map(locale=>`${locale}/international/japan-court-exchange`);
const taiwanPages=locales.flatMap(locale=>[`${locale}/taiwan`,`${locale}/taiwan/exchange`]);
const governancePages=locales.map(locale=>`${locale}/about/governance`);
const journalPathPages=["/ja/journal/paths",...journalLearningPaths.map(path=>`/ja/journal/paths/${path.key}`)];
const journalFamilyPages=["/ja/journal/families","/ja/journal/families/references"];
const publicStatusPages=["/ja/updates"] as const;
const productPages=["/ja/rtb","/ja/rtb/sendai","/ja/rtb/pricing","/ja/rtb/reserve","/ja/rtb/membership","/ja/rtb/privacy","/ja/legal","/ja/privacy","/ja/services","/services","/zh-tw/services","/zh-cn/services","/ko/services","/ja/services/advanced","/ja/sponsors","/ja/national-tour","/ja/development-projects","/ja/support","/ja/support/terms","/ja/support/downloads","/ja/after-clinic","/ja/after-application","/ja/bring-rba","/ja/clinic-interest","/ja/family-basketball","/ja/team-development","/ja/homecourt-plus","/ja/development","/ja/store"];
const regionalPages=["/ja/membership","/ja/sendai","/ja/sendai-school","/ja/u12","/ja/u15","/ja/gream","/ja/gream/support","/ja/gream-okinawa","/ja/gream-akita","/ja/gream-sendai/partners","/ja/gream-sendai","/ja/gream-sendai/monthly-trial","/ja/gream-sendai/girls","/ja/gream-sendai/u12-pathway","/ja/events/aichi-clinic-2027","/ja/events/shinjo-clinic-2027","/ja/events/shinshun-sc-clinic-2027","/ja/events/miyako-clinic-2027","/ja/events/sendai-clinic-2027-01-04","/ja/events/kobe-20270105","/zh-cn/events/kobe-20270105","/zh-cn/events/shinshun-sc-clinic-2027","/zh-cn/events/sendai-clinic-2027-01-04","/zh-cn/events/miyako-clinic-2027","/zh-cn/events/kobe-boys-u14-exchange-2027","/zh-cn/events/sendai-2days-clinic-2027","/zh-cn/events/shizugawa-united-2027","/zh-cn/events/shinjo-clinic-2027","/zh-cn/events/backbone-chiba-2027-round1","/zh-cn/events/aichi-clinic-2027","/zh-cn/events/chiba-development-camp-2027","/zh-cn/events/kanzaki-international-youth-cup-2027","/zh-cn/events/nikaho-clinic-2027","/zh-cn/events/fukuoka-global-youth-cup-2027","/zh-cn/sendai-school","/zh-cn/u12","/zh-cn/u15","/zh-cn/gream","/zh-cn/rtb","/ja/events/shizugawa-united-2027","/ja/events/nikaho-clinic-2027","/ja/events/kobe-boys-u14-exchange-2027","/ja/events/fukuoka-global-youth-cup-2027","/ja/events/sendai-2days-clinic-2027","/ja/okinawa","/ja/events/shizugawa-development-camp-2026","/ja/events/kobe-development-camp-2026","/ja/u12-school","/ja/events/okinawa-international-camp-2026","/ja/events/kagoshima-clinic-2026-11-29","/ja/regions","/ja/fukuoka","/ja/saga","/ja/okinawa-coach","/ja/events/okinawa-clinic-2026-11-14"];
const legacy=["/authentics","/field-notes","/work-with-rba","/ja/work-with-rba","/ja/u15-skill-up","/ja/team-visit-clinic","/ja/team-training","/ja/minibasket-support","/radio","/sponsors"] as const;
const localeMap:{prefix:string;locale:ContentLocale}[]=[
  {prefix:"",locale:"en"},
  {prefix:"/ja",locale:"ja"},
  {prefix:"/zh-tw",locale:"zh-tw"},
  {prefix:"/zh-cn",locale:"zh-cn"},
  {prefix:"/ko",locale:"ko"},
];

export default async function sitemap():Promise<MetadataRoute.Sitemap>{
  const localized=locales.flatMap(locale=>core.map(path=>locale+path));
  const journalPosts=(await Promise.all(localeMap.map(async item=>{
    try{
      const posts=await getPublicJournalPosts(item.locale,500);
      return posts.map(post=>({
        path:`${item.prefix}/journal/${post.slug}`,
        lastModified:post.reviewed_at||post.updated_at||post.published_at,
      }));
    }catch{
      return [];
    }
  }))).flat();

  const entries=[
    ...localized.map(path=>({path,lastModified:null as string|null})),
    ...legacy.map(path=>({path,lastModified:null as string|null})),
    ...japanExperiencePages.map(path=>({path,lastModified:"2026-11-30T00:00:00Z"})),
    ...japanCourtExchangePages.map(path=>({path,lastModified:"2026-11-30T00:00:00Z"})),
    ...taiwanPages.map(path=>({path,lastModified:"2026-10-13T00:00:00Z"})),
    ...governancePages.map(path=>({path,lastModified:"2026-11-16T00:00:00Z"})),
    ...journalPathPages.map(path=>({path,lastModified:"2026-09-27T00:00:00Z"})),
    ...journalFamilyPages.map(path=>({path,lastModified:"2026-09-28T12:31:00Z"})),
    ...publicStatusPages.map(path=>({path,lastModified:"2026-11-16T00:00:00Z"})),
    ...productPages.map(path=>({path,lastModified:"2026-09-27T00:00:00Z"})),
    {path:"/ja/rtb/journal",lastModified:"2026-12-30T00:00:00Z"},
    ...rtbJournal.map(article=>({path:`/ja/rtb/journal/${article.slug}`,lastModified:article.updated})),
    ...regionalPages.map(path=>({path,lastModified:path==="/ja/sendai-school"?"2026-11-09T00:00:00Z":path==="/ja/okinawa"?"2026-11-15T00:00:00Z":path==="/ja/okinawa-coach"?"2026-10-05T00:00:00Z":"2026-10-04T00:00:00Z"})),
    ...locales.map(locale=>({path:`${locale}/events/okinawa-unify-clinic-2026-12-21`,lastModified:"2026-12-03T00:00:00Z"})),
    {path:"/ja/registration",lastModified:"2026-12-05T00:00:00Z"},
    {path:"/ja/events/chiba-development-league-2027-01-24",lastModified:"2026-12-05T00:00:00Z"},
    {path:"/ja/events/chiba-development-camp-2027",lastModified:"2026-12-13T00:00:00Z"},
    {path:"/events/chiba-development-camp-2027",lastModified:"2026-12-13T00:00:00Z"},
    {path:"/events/chiba-development-league-2027-01-24",lastModified:"2026-12-05T00:00:00Z"},
    {path:"/zh-tw/events/chiba-development-league-2027-01-24",lastModified:"2026-12-05T00:00:00Z"},
    {path:"/zh-cn/events/chiba-development-league-2027-01-24",lastModified:"2026-12-28T00:00:00Z"},
    {path:"/zh-cn/events/taipei-development-clinic-2026",lastModified:"2026-12-28T00:00:00Z"},
    {path:"/zh-cn/events/torsten-loibl-online-clinic",lastModified:"2026-12-28T00:00:00Z"},
    {path:"/ko/events/chiba-development-league-2027-01-24",lastModified:"2026-12-05T00:00:00Z"},
    {path:"/ja/d-hub/coaches",lastModified:"2026-12-05T00:00:00Z"},
    {path:"/ja/d-hub/coaches/spec",lastModified:"2026-12-27T00:00:00Z"},
    {path:"/ja/d-hub/partners",lastModified:"2026-12-27T00:00:00Z"},
    {path:"/ja/d-hub/players",lastModified:"2026-12-05T00:00:00Z"},
    {path:"/ja/national-clinic-tour",lastModified:"2026-12-30T00:00:00Z"},
    {path:"/backbone/chiba",lastModified:"2026-12-03T00:00:00Z"},
    {path:"/ja/events/torsten-loibl-online-clinic/share",lastModified:"2026-10-28T00:00:00Z"},
    {path:"/ja/my-homecourt/fukuoka-u13-2027",lastModified:"2026-11-30T00:00:00Z"},
    {path:"/ja/international/rizehope-japan-2027",lastModified:"2026-11-30T00:00:00Z"},
    {path:"/international/rizehope-japan-2027",lastModified:"2026-11-30T00:00:00Z"},
    {path:"/zh-tw/international/rizehope-japan-2027",lastModified:"2026-12-27T00:00:00Z"},
    {path:"/ko/international/rizehope-japan-2027",lastModified:"2026-12-27T00:00:00Z"},
    {path:"/zh-cn/international/rizehope-japan-2027",lastModified:"2026-12-27T00:00:00Z"},
    {path:"/mn/international/rizehope-japan-2027",lastModified:"2026-12-27T00:00:00Z"},
    {path:"/zh-cn/international",lastModified:"2026-12-25T00:00:00Z"},
    {path:"/stories/chemnitz",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/ja/stories/chemnitz",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/results",lastModified:"2026-12-27T00:00:00Z"},
    {path:"/ja/results",lastModified:"2026-12-27T00:00:00Z"},
    {path:"/zh-tw/results",lastModified:"2026-12-28T00:00:00Z"},
    {path:"/zh-cn/results",lastModified:"2026-12-28T00:00:00Z"},
    {path:"/zh-tw/stories/chemnitz",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/ko/stories/chemnitz",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/zh-cn/stories/chemnitz",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/mn/stories/chemnitz",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/international/india",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/mn/international",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/international/okinawa-camp-2026",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/zh-cn/international/okinawa-camp-2026",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/zh-tw/international/okinawa-camp-2026",lastModified:"2026-12-26T00:00:00Z"},
    {path:"/ms/d-hub",lastModified:"2026-12-14T00:00:00Z"},
    {path:"/ms/d-hub/coaches",lastModified:"2026-12-14T00:00:00Z"},
    {path:"/ms/d-hub/players",lastModified:"2026-12-14T00:00:00Z"},
    {path:"/ms/registration",lastModified:"2026-12-14T00:00:00Z"},
    ...malayPaths.map(key=>({path:"/ms"+(key?"/"+key:""),lastModified:"2026-12-07T00:00:00Z"})),
    {path:"/saga",lastModified:"2026-12-07T00:00:00Z"},
    {path:"/ja/network/hbc-wolves",lastModified:"2026-12-09T00:00:00Z"},
    {path:"/ja/network/biildact",lastModified:"2026-12-09T00:00:00Z"},
    ...journalPosts,
  ];

  const seen=new Set<string>();
  return entries.filter(entry=>{if(seen.has(entry.path))return false;seen.add(entry.path);return true;}).map(entry=>({
    url:base+(entry.path||"/"),
    lastModified:entry.lastModified?new Date(entry.lastModified):new Date("2026-09-27T00:00:00Z"),
    changeFrequency:entry.path.includes("/journal/")||entry.path.includes("schedule")||entry.path.includes("opportunities")||entry.path.includes("torsten")||(entry.path.includes("/saga")||entry.path.includes("/okinawa-coach"))?"weekly":"monthly",
    priority:entry.path===""?1:entry.path.includes("my-homecourt")||entry.path.includes("torsten")?0.95:entry.path.includes("schedule")||entry.path.includes("opportunities")||entry.path.includes("journal")||entry.path.includes("asia")||(entry.path.includes("/saga")||entry.path.includes("/okinawa-coach"))?0.9:0.8,
  }));
}


