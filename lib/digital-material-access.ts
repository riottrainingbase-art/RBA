import "server-only";
import { createClient } from "@/lib/supabase/server";

export const U12_MATERIAL_SLUG = "u12-fundamentals";
export const U12_OFFER_OPTION = "u12-fundamentals";
export const U12_OFFER_SLUG = "rba-coaching-guide-u12-fundamentals";

export type DigitalMaterialRecord = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  summary: string | null;
  content: unknown;
  publication_status: string;
  service_offer_id: string;
};

export async function getDigitalMaterial(slug: string) {
  const denied={user:null,material:null as DigitalMaterialRecord|null,hasAccess:false};
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)return denied;
  try{
  const supabase = await createClient();
  const { data: { user }, error:authError } = await supabase.auth.getUser();
  if(authError)return denied;

  if (!user) {
    return { user: null, material: null as DigitalMaterialRecord | null, hasAccess: false };
  }

  const { data: material, error } = await supabase
    .from("digital_materials")
    .select("id,slug,title,subtitle,summary,content,publication_status,service_offer_id")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !material) {
    return { user, material: null as DigitalMaterialRecord | null, hasAccess: false };
  }

  return {
    user,
    material: material as DigitalMaterialRecord,
    hasAccess: true,
  };
  }catch{return denied;}
}
