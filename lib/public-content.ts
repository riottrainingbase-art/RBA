import "server-only";
import { createClient } from "@supabase/supabase-js";

// Bound public CMS reads so a slow external response cannot stall page generation.
const CMS_TIMEOUT_MS = 8000;

export type ContentLocale="en"|"ja"|"zh-tw"|"zh-cn"|"ko";

const db=()=>{
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)return null;
  return createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  {auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const deadline=AbortSignal.timeout(CMS_TIMEOUT_MS);const signal=init?.signal?AbortSignal.any([init.signal,deadline]):deadline;return fetch(input,{...init,signal});}}}
  );
};

export type PublicUpdate={kind:"journal"|"programme"|"exchange"|"platform";locale:ContentLocale;title:string;summary:string|null;href:string;published_at:string};
export type PublicJournalPost={
  locale:ContentLocale;slug:string;category:string;audience:string;title:string;standfirst:string;reading:string;
  aside_title:string|null;aside_text:string|null;
  hero_image_url:string|null;hero_image_alt:string|null;
  sections:{heading:string;paragraphs:string[];bullets?:string[]}[];
  cta_title:string|null;cta_body:string|null;published_at:string|null;updated_at:string|null;
  evidence_level:string|null;evidence_summary:string|null;rba_interpretation:string|null;limitations:string|null;
  source_references:{title:string;source:string;year?:string|number|null;url:string;note?:string|null}[];
  reviewed_at:string|null;
  coach_application:{title:string;purpose:string;setup?:string[];constraints?:string[];observations?:string[];review_questions?:string[]}[];
};

// Preserve CMS data and replace only the known unavailable reference in the public read model.
function withVerifiedJournalReferences(post:PublicJournalPost):PublicJournalPost{
  if(post.locale!=="ja"||post.slug!=="philippines-jong-uichico-coaching-exchange-20261023")return post;
  return {...post,source_references:(post.source_references||[]).map(ref=>ref.url==="https://www.pna.gov.ph/articles/1122407"?{
    title:"PBA: NLEX fortifies coaching staff after adding Jong Uichico",
    source:"Daily Guardian",
    url:"https://www.dailyguardian.com.ph/blog/pba-nlex-fortifies-coaching-staff-after-adding-jong-uichico",
    note:"マナーマでのFIBA予選・代表指導とPBA9度の優勝実績を確認。旧PNA記事の直接リンクは閲覧不能のため差し替え。",
  }:ref)};
}

export async function getLatestPublicUpdate(locale:ContentLocale){
  try { const client=db();if(!client)return null;
  const {data,error}=await client.from("public_content_updates")
    .select("kind,locale,title,summary,href,published_at")
    .eq("locale",locale).eq("is_active",true)
    .order("published_at",{ascending:false}).limit(1).maybeSingle();
  return error?null:data as PublicUpdate|null;
  }catch{return null;}
}

export async function getPublicJournalPosts(locale:ContentLocale,limit=60){
  try { const client=db();if(!client)return [];
  const {data,error}=await client.from("public_journal_posts")
    .select("locale,slug,category,audience,title,standfirst,reading,aside_title,aside_text,hero_image_url,hero_image_alt,sections,cta_title,cta_body,published_at,updated_at,evidence_level,evidence_summary,rba_interpretation,limitations,source_references,reviewed_at,coach_application")
    .eq("locale",locale).eq("published",true)
    .order("published_at",{ascending:false}).limit(limit);
  return error?[]:((data||[]) as PublicJournalPost[]).map(withVerifiedJournalReferences);
  }catch{return [];}
}

export const JOURNAL_LOCALES:ContentLocale[]=["en","ja","zh-tw","zh-cn","ko"];
const JOURNAL_PATH:Record<ContentLocale,string>={en:"/journal/","ja":"/ja/journal/","zh-tw":"/zh-tw/journal/","zh-cn":"/zh-cn/journal/","ko":"/ko/journal/"};
const JOURNAL_HREFLANG:Record<ContentLocale,string>={en:"en",ja:"ja","zh-tw":"zh-Hant-TW","zh-cn":"zh-Hans",ko:"ko"};

// Lightweight existence check (slug column only) so hreflang alternates can
// name only the locale versions that are actually published. Declaring a
// locale whose article does not exist produces a 404 hreflang target.
export async function getExistingJournalLocales(slug:string):Promise<ContentLocale[]>{
  const results=await Promise.all(JOURNAL_LOCALES.map(async(locale)=>{
    try{const client=db();if(!client)return false;
    const {data,error}=await client.from("public_journal_posts")
      .select("slug")
      .eq("locale",locale).eq("slug",slug).eq("published",true).limit(1);
    return !error&&!!data&&data.length>0;
    }catch{return false;}
  }));
  return JOURNAL_LOCALES.filter((_,i)=>results[i]);
}

// Build alternates.languages from the locales that actually exist.
// x-default points at the English version when published, otherwise the
// Japanese version, otherwise the first existing locale.
export function journalAlternateLanguages(slug:string,existing:ContentLocale[]):Record<string,string>{
  const base="https://riotbasketballacademy.com";
  const languages:Record<string,string>={};
  for(const locale of JOURNAL_LOCALES){
    if(existing.includes(locale))languages[JOURNAL_HREFLANG[locale]]=base+JOURNAL_PATH[locale]+slug;
  }
  const fallback=existing.includes("en")?"en":existing.includes("ja")?"ja":existing[0];
  if(fallback)languages["x-default"]=base+JOURNAL_PATH[fallback]+slug;
  return languages;
}

export async function getPublicJournalPost(locale:ContentLocale,slug:string){
  try { const client=db();if(!client)return null;
  const {data,error}=await client.from("public_journal_posts")
    .select("locale,slug,category,audience,title,standfirst,reading,aside_title,aside_text,hero_image_url,hero_image_alt,sections,cta_title,cta_body,published_at,updated_at,evidence_level,evidence_summary,rba_interpretation,limitations,source_references,reviewed_at,coach_application")
    .eq("locale",locale).eq("slug",slug).eq("published",true).maybeSingle();
  return error||!data?null:withVerifiedJournalReferences(data as PublicJournalPost);
  }catch{return null;}
}
