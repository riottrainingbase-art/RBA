import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

const git = (args, cwd=process.cwd()) => execFileSync("git", args, {cwd,encoding:"utf8",maxBuffer:64*1024*1024});
const revision = (ref,cwd) => git(["rev-parse","--verify",ref+"^{commit}"],cwd).trim();
const tree = (ref,cwd) => new Map(git(["ls-tree","-r","-z",ref],cwd).split("\0").filter(Boolean).map(row=>{
 const sep=row.indexOf("\t");
 if(sep<0)throw Error("invalid git tree");
 return [row.slice(sep+1),row.slice(0,sep)];
}));
const pathsChanged=(base,head,cwd)=>git(["diff","--name-only","--no-renames","-z",base,head,"--"],cwd).split("\0").filter(Boolean).sort();
const value=(map,path)=>map.get(path)??null;
export function reviewKind(path){
 return /(^app\/api\/|^supabase\/|(^|\/)(payment|payments|checkout|webhook|auth|billing|private-invoice|member|membership|ssot)([./_-]|$)|stripe|square|rizehope|saga|miyagi-united|rtb\/|\.github\/workflows)/i.test(path)?"safety-sensitive":"general";
}
export function compareLegacy({main,legacy,candidate,cwd=process.cwd()}){
 const refs={main:revision(main,cwd),legacy:revision(legacy,cwd),candidate:revision(candidate,cwd)};
 const common=git(["merge-base",refs.main,refs.legacy],cwd).trim();
 const trees={base:tree(common,cwd),main:tree(refs.main,cwd),legacy:tree(refs.legacy,cwd),candidate:tree(refs.candidate,cwd)};
 const paths=pathsChanged(common,refs.legacy,cwd);
 const rows=paths.map(path=>{
  const base=value(trees.base,path),main=value(trees.main,path),old=value(trees.legacy,path),current=value(trees.candidate,path);
  const classification=current===old?"exact-legacy-state":current===main?(main===base?"legacy-change-not-carried":"current-main-preserved"):"candidate-different";
  return {path,classification,mainAlsoChanged:main!==base,reviewKind:reviewKind(path),semanticReview:classification==="exact-legacy-state"?"content-identical":"required"};
 });
 const counts={paths:rows.length,mainAlsoChanged:rows.filter(r=>r.mainAlsoChanged).length,exactLegacyState:rows.filter(r=>r.classification==="exact-legacy-state").length,legacyChangeNotCarried:rows.filter(r=>r.classification==="legacy-change-not-carried").length,currentMainPreserved:rows.filter(r=>r.classification==="current-main-preserved").length,candidateDifferent:rows.filter(r=>r.classification==="candidate-different").length,semanticReviewRequired:rows.filter(r=>r.semanticReview==="required").length};
 if(counts.paths!==counts.exactLegacyState+counts.legacyChangeNotCarried+counts.currentMainPreserved+counts.candidateDifferent)throw Error("unclassified paths");
 return {refs,common,counts,rows,notice:"Exact Git tree entries only; not a semantic, security, payment, authorization or deployment approval. No customer information or file content included."};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const args=process.argv.slice(2);
 const read=name=>{const i=args.indexOf(name);if(i<0||!args[i+1])throw Error("missing "+name);return args[i+1];};
 const report=compareLegacy({main:read("--main"),legacy:read("--legacy"),candidate:read("--candidate")});
 const out=read("--out");mkdirSync(dirname(out),{recursive:true});writeFileSync(out,JSON.stringify(report,null,2)+"\n");
 console.log(JSON.stringify(report.counts));
}
