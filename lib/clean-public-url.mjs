// Only remove explicit ChatGPT marketing attribution. Keep functional parameters byte-for-byte.
const decode = value => { try { return decodeURIComponent(value.replace(/\+/g, " ")); } catch { return null; } };
const attribution = new Set(["chatgpt.com","www.chatgpt.com","chatgpt","chat.openai.com"]);
export function isChatGPTAttribution(segment) {
  const index=segment.indexOf("=");
  if(index<0)return false;
  const key=decode(segment.slice(0,index))?.toLowerCase();
  const value=decode(segment.slice(index+1))?.trim().toLowerCase();
  return ["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].includes(key) && attribution.has(value);
}
export function cleanChatGPTSearch(search) {
  if(typeof search!=="string"||!search.startsWith("?"))return search;
  const parts=search.slice(1).split("&");
  const kept=parts.filter(p=>!isChatGPTAttribution(p));
  if(kept.length===parts.length)return search;
  return kept.length&&kept.some(Boolean)?"?"+kept.join("&"):"";
}
export function isPublicCleanUrlPath(pathname) {
  // No auth, callbacks, APIs, private pages, checkout, or payment routes.
  const path=pathname.replace(/^\/(ja|en|zh-tw|ko|ms)(?=\/|$)/,"")||"/";
  return /^\/(?:clinic-request|national-clinic-tour|clinic-interest|opportunities|schedule|team-training|regional-host|bring-rba|services|about|international|coaches|players|families|journal)?\/?$/.test(path);
}
