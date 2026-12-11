import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("Kobe recruitment is interest-only, expiry guarded, and reuses established intake",()=>{
 const c=read("components/kobe-games-recruitment.tsx");
 assert.match(c,/263188088558069/);assert.match(c,/263188782905066/);
 assert.match(c,/2027-01-06T00:00:00\+09:00/);
 assert.match(c,/if \(!visible\) return null/);
 assert.match(c,/clearInterval/);
 assert.match(c,/無料・非拘束/);
 assert.match(c,/登録済みの方は再登録せず/);
 assert.match(c,/このU14受付の対象外/);
 assert.doesNotMatch(c,/buy\.stripe|checkout\.sessions|createClient\(|fetch\(/);
});
test("existing member-facing surfaces share a role-aware notice",()=>{
 assert.match(read("components/dhub-member-momentum.tsx"),/<KobeGamesRecruitment audience=\{coach \? "coach" : "player"\}/);
 assert.match(read("components/my-homecourt.tsx"),/<KobeGamesRecruitment audience="family"/);
 assert.match(read("components/homecourt-plus-page.tsx"),/<KobeGamesRecruitment audience="family"/);
});
