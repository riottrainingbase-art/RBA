// Inventory only: route presence is not proof of translation or publication.
import {readdirSync,existsSync} from "node:fs";
import path from "node:path";
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const jp=walk("app/ja").filter(f=>f.endsWith("/page.tsx")).map(f=>f.slice("app/ja/".length,-"page.tsx".length).replace(/\/$/,""));
const restricted=/^(?:d-hub\/(?:admin|member|coaches\/member|players\/member)|my-homecourt\/(?:app|login)|rtb\/(?:account|staff-console)|ops\/|store\/manage|support\/(?:manage|advertisers\/manage))(?:\/|$)|(?:^|\/)(?:admin|preview|complete|checkout|payment|apply)(?:\/|$)/;
const candidates=jp.filter(x=>!restricted.test(x));
const routes=Object.fromEntries([["en",""],["zh-tw","zh-tw/"],["ko","ko/"]].map(([lang,prefix])=>{const missing=candidates.filter(r=>!existsSync(path.join("app",prefix,r,"page.tsx")));return [lang,{present:candidates.length-missing.length,missing}];}));
console.log(JSON.stringify({japaneseRouteFiles:jp.length,publicCandidates:candidates.length,excludedForSeparateReview:jp.length-candidates.length,exactRouteCoverage:routes,notes:["Candidate classification is conservative, not a public-route authorization.","Malay uses a catch-all; audit its catalog and actual routes separately.","Simplified Chinese is not configured in the current Locale type.","Check translated copy, metadata, equivalent navigation and access protections before publication."]},null,2));
