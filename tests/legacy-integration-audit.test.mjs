import test from "node:test";
import assert from "node:assert/strict";
import {mkdtempSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {execFileSync} from "node:child_process";
import {compareLegacy,reviewKind} from "../audit/legacy-integration/check.mjs";
test("classifies every legacy path from a synthetic divergent repository",()=>{
 const cwd=mkdtempSync(join(tmpdir(),"rba-git-audit-"));
 const git=(...args)=>execFileSync("git",args,{cwd,encoding:"utf8",stdio:["ignore","pipe","pipe"]}).trim();
 const write=(p,c)=>writeFileSync(join(cwd,p),c);
 const commit=(msg)=>{git("add","-A");git("commit","-m",msg);return git("rev-parse","HEAD");};
 try{
  git("init","-b","main");git("config","user.name","CI");git("config","user.email","ci@example.invalid");
  for(const p of ["same","preserve","missing","changed","removed"])write(p,"base");
  const base=commit("base");git("checkout","-b","legacy");
  for(const p of ["same","preserve","missing","changed"])write(p,"old");
  rmSync(join(cwd,"removed"));const old=commit("legacy");
  git("checkout","main");write("same","old");write("preserve","new");write("changed","main");rmSync(join(cwd,"removed"));const main=commit("main");
  git("checkout","-b","candidate");write("changed","candidate");const head=commit("candidate");
  const r=compareLegacy({main,legacy:old,candidate:head,cwd});
  assert.equal(r.common,base);assert.equal(r.counts.paths,5);
  assert.equal(r.counts.exactLegacyState,2);assert.equal(r.counts.currentMainPreserved,1);
  assert.equal(r.counts.legacyChangeNotCarried,1);assert.equal(r.counts.candidateDifferent,1);
  assert.equal(r.counts.semanticReviewRequired,3);assert.equal(r.counts.mainAlsoChanged,4);
  assert.equal(reviewKind("app/api/payment/route.ts"),"safety-sensitive");
  assert.equal(reviewKind("components/home.tsx"),"general");
 }finally{rmSync(cwd,{recursive:true,force:true});}
});
