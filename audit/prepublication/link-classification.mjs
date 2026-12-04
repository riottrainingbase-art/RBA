import {existsSync} from "node:fs";
import {resolve,sep} from "node:path";
export function matchesDynamicRoute(pattern,target){
 const p=pattern.split("/").filter(Boolean),t=target.split("/").filter(Boolean);
 let i=0;
 for(;i<p.length;i++){
  if(/^\[\[\.\.\.[^\]]+\]\]$/.test(p[i]))return i===p.length-1;
  if(/^\[\.\.\.[^\]]+\]$/.test(p[i]))return i===p.length-1&&t.length>i;
  if(i>=t.length)return false;
  if(/^\[[^\]]+\]$/.test(p[i]))continue;
  if(p[i]!==t[i])return false;
 }
 return i===t.length;
}
export function classifyInternalLink(target,{guarded,dynamic,publicRoutes,query=false,protectedRoute=false,assetExists}){
 if(target.startsWith("/api/")||target==="/api")return "api-not-invoked";
 if(guarded.has(target)||protectedRoute)return "guarded-not-invoked";
 if(publicRoutes.has(target))return query?"query-variant":"public-static";
 if(dynamic.some(p=>matchesDynamicRoute(p,target)))return "dynamic-content";
 const root=resolve("public"),candidate=resolve(root,"."+target);
 if(candidate.startsWith(root+sep)&&(assetExists?assetExists(target):existsSync(candidate)))return "public-asset";
 return "unresolved-review";
}
