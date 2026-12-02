import fs from "node:fs";
import path from "node:path";
import {execFileSync} from "node:child_process";
import {pathToFileURL} from "node:url";

// Complete route inventory; never invoke application code or payment endpoints here.
const protectedRoute=/(?:^|\/)(?:auth|admin|staff|staff-console|ops|app|login|signin|signout|callback|finish|checkout|payment|payment-complete|complete|success|manage|account|member|access-request|organizer-payment|billing|register|apply)(?:\/|$)/;
export function inventory(){
 const walk=(dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{const file=path.posix.join(dir,e.name);return e.isDirectory()?walk(file):[file]});
 const files=walk("app").filter(p=>/(?:^|\/)page\.(tsx|ts|jsx|js)$/.test(p));
 return files.map(file=>{
  const route="/"+file.replace(/^app\//,"").replace(/(?:^|\/)page\.(tsx|ts|jsx|js)$/,"").split("/").filter(s=>!/^\([^)]*\)$/.test(s)&&!s.startsWith("@")).join("/");
  const locale=route.match(/^\/(ja|zh-tw|ko)(?:\/|$)/)?.[1]??"en";
  return {file,route,locale,kind:route.includes("[")?"dynamic":protectedRoute.test(route)?"guarded":"public-static"};
 }).sort((a,b)=>a.route.localeCompare(b.route));
}
const git=(...args)=>execFileSync("git",args,{encoding:"utf8",maxBuffer:64*1024*1024}).trim();
const tree=ref=>new Map(git("ls-tree","-r","-z",ref).split("\0").filter(Boolean).map(line=>{const [meta,file]=line.split("\t");return [file,meta.split(" ").at(-1)]}));
export function integration(base){
 const head=git("rev-parse","HEAD"),target=git("rev-parse",base),ancestor=git("merge-base",base,"HEAD");
 const [o,b,h]=[ancestor,target,head].map(tree);
 const groups={headOnly:[],baseOnly:[],same:[],conflict:[]};
 for(const file of new Set([...o.keys(),...b.keys(),...h.keys()])){
  const O=o.get(file),B=b.get(file),H=h.get(file);
  if(B===H){if(B!==O)groups.same.push(file)}else if(O===B)groups.headOnly.push(file);else if(O===H)groups.baseOnly.push(file);else groups.conflict.push(file);
 }
 const behind=Number(git("rev-list","--count","HEAD.."+target)),ahead=Number(git("rev-list","--count",target+"..HEAD"));
 return {head,target,ancestor,ahead,behind,groups,ready:behind===0&&groups.conflict.length===0};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const pages=inventory(),base=process.env.RBA_INTEGRATION_BASE;
 const counts=Object.fromEntries(["public-static","guarded","dynamic"].map(k=>[k,pages.filter(p=>p.kind===k).length]));
 const duplicates=pages.filter((p,i)=>i>0&&p.route===pages[i-1].route).map(p=>p.route);
 const merge=base?integration(base):null;
 const report={generatedAt:new Date().toISOString(),head:git("rev-parse","HEAD"),total:pages.length,counts,duplicates,merge,pages};
 const dest=process.env.RBA_AUDIT_INVENTORY||"prepublication-inventory.json";
 fs.writeFileSync(dest,JSON.stringify(report,null,2)+"\n");
 console.log(JSON.stringify({head:report.head,total:report.total,counts,duplicates,merge:merge&&{ready:merge.ready,ahead:merge.ahead,behind:merge.behind,conflict:merge.groups.conflict}},null,2));
 if(duplicates.length||!base||!merge?.ready)process.exitCode=1;
}
