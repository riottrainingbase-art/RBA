import "server-only";
import { createClient } from "@supabase/supabase-js";

export type ContentLocale="en"|"ja"|"zh-tw"|"ko";

const db=()=>createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  {auth:{persistSession:false,autoRefreshToken:false}}
);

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
  if(post.locale==="ja"&&post.slug==="rba-essentials-collection-001-20261117"){
    const historical=(value:string)=>value.replace("COLLECTION 001は現在、品質・製作・注文対応体制を整えている準備段階です。","記事掲載時（2026年11月17日）、COLLECTION 001は品質・製作・注文対応体制を整えている準備段階でした。").replace("COLLECTION 001は、現在販売を開始していません。","記事掲載時（2026年11月17日）は、COLLECTION 001の販売開始前でした。");
    return {...post,standfirst:historical(post.standfirst),aside_text:post.aside_text===null?null:historical(post.aside_text),cta_body:post.cta_body===null?null:historical(post.cta_body),sections:post.sections.map(section=>({...section,paragraphs:section.paragraphs.map(historical),bullets:section.bullets?.map(historical)}))};
  }
  if(post.locale!=="ja"||post.slug!=="philippines-jong-uichico-coaching-exchange-20261023")return post;
  return {...post,source_references:(post.source_references||[]).map(ref=>ref.url==="https://www.pna.gov.ph/articles/1122407"?{
    title:"PBA: NLEX fortifies coaching staff after adding Jong Uichico",
    source:"Daily Guardian",
    url:"https://www.dailyguardian.com.ph/blog/pba-nlex-fortifies-coaching-staff-after-adding-jong-uichico",
    note:"マナーマでのFIBA予選・代表指導とPBA9度の優勝実績を確認。旧PNA記事の直接リンクは閲覧不能のため差し替え。",
  }:ref)};
}

export async function getLatestPublicUpdate(locale:ContentLocale){
  const {data,error}=await db().from("public_content_updates")
    .select("kind,locale,title,summary,href,published_at")
    .eq("locale",locale).eq("is_active",true)
    .order("published_at",{ascending:false}).limit(1).maybeSingle();
  return error?null:data as PublicUpdate|null;
}

export async function getPublicJournalPosts(locale:ContentLocale,limit=60){
  const {data,error}=await db().from("public_journal_posts")
    .select("locale,slug,category,audience,title,standfirst,reading,aside_title,aside_text,hero_image_url,hero_image_alt,sections,cta_title,cta_body,published_at,updated_at,evidence_level,evidence_summary,rba_interpretation,limitations,source_references,reviewed_at,coach_application")
    .eq("locale",locale).eq("published",true)
    .order("published_at",{ascending:false}).limit(limit);
  return error?[]:((data||[]) as PublicJournalPost[]).map(withVerifiedJournalReferences);
}

export async function getPublicJournalPost(locale:ContentLocale,slug:string){
  const {data,error}=await db().from("public_journal_posts")
    .select("locale,slug,category,audience,title,standfirst,reading,aside_title,aside_text,hero_image_url,hero_image_alt,sections,cta_title,cta_body,published_at,updated_at,evidence_level,evidence_summary,rba_interpretation,limitations,source_references,reviewed_at,coach_application")
    .eq("locale",locale).eq("slug",slug).eq("published",true).maybeSingle();
  return error||!data?null:withVerifiedJournalReferences(data as PublicJournalPost);
}
