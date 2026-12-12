// Remove only explicit ChatGPT marketing attribution, never signed or transactional URLs.
const decode = value => { try { return decodeURIComponent(value.replace(/\+/g, " ")); } catch { return null; } };
const attribution = new Set(["chatgpt.com","www.chatgpt.com","chatgpt","chat.openai.com"]);
const marketingKeys = new Set(["utm_source","utm_medium","utm_campaign","utm_content","utm_term","utm_id","utm_source_platform"]);
const sensitiveKey = /^(?:sig|signature|token|access_token|refresh_token|id_token|code|state|nonce|otp|ticket|key|api_key|auth|session|session_id|checkout_session_id|payment_intent|payment_intent_client_secret|client_secret|expires|x-amz-.*|x-goog-.*|hmac|hash|jwt)$/i;
function queryKey(segment) {
  return decode(segment.split("=",1)[0]);
}
export function isChatGPTAttribution(segment) {
  const index=segment.indexOf("=");
  if(index<0)return false;
  const key=decode(segment.slice(0,index))?.toLowerCase();
  const value=decode(segment.slice(index+1))?.trim().toLowerCase();
  return marketingKeys.has(key) && attribution.has(value);
}
export function cleanChatGPTSearch(search) {
  if(typeof search!=="string"||!search.startsWith("?"))return search;
  const parts=search.slice(1).split("&");
  // Signature validity can depend on the entire query; preserve it wholesale.
  if(parts.some(p=>{const k=queryKey(p);return k===null||sensitiveKey.test(k);}))return search;
  const kept=parts.filter(p=>!isChatGPTAttribution(p));
  if(kept.length===parts.length)return search;
  return kept.length&&kept.some(Boolean)?"?"+kept.join("&"):"";
}
export function isPublicCleanUrlPath(pathname) {
  // No auth, callbacks, APIs, private pages, checkout, or payment routes.
  const path=pathname.replace(/^\/(ja|en|zh-tw|ko|ms)(?=\/|$)/,"")||"/";
  return /^\/(?:clinic-request|national-clinic-tour|clinic-interest|opportunities|schedule|team-training|regional-host|bring-rba|services|about|international|coaches|players|families|journal|sendai-school|u12|u15|gream|rtb|partners|updates|team-visit-clinic|team-development|regional-program|work-with-rba|organizer)?\/?$/.test(path);
}
// Validate public links as literal strings. Decode HTML entities and one/two levels of URL encoding
// for detection only; do not mutate destinations or report raw secret-bearing strings.
export function hasChatGPTAttribution(text) {
  if(typeof text!=="string")return false;
  let candidate=text.replace(/&amp;|&#38;|&#x26;/gi,"&").replace(/&#61;|&#x3d;/gi,"=").replace(/&#63;|&#x3f;/gi,"?");
  for(let depth=0;depth<3;depth++){
    const matches=candidate.matchAll(/(?:[?&])((?:utm_[a-z_]+|utm%5f[a-z_]+)=[^&\s"'<>#`\\]+)/gi);
    if([...matches].some(m=>isChatGPTAttribution(m[1])))return true;
    const next=candidate.replace(/(?:%[0-9a-f]{2})+/gi,m=>{try{return decodeURIComponent(m);}catch{return m;}});
    if(next===candidate)break;
    candidate=next;
  }
  return false;
}
