import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read=p=>fs.readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("regional directory uses verified references and no intake or external images",()=>{
 const c=read("components/regional-club-network.tsx");
 for(const name of ["HBC WOLVES","BiiLDact Basketball Academy","加盟校・直営校としての案内ではありません","この紹介ページで申込・予約・決済は受け付けません"])assert.ok(c.includes(name),name);
 for(const forbidden of ["<img","next/image","https://biildact.com/","buy.stripe.com","checkout.stripe.com","<form"])assert.ok(!c.includes(forbidden),forbidden);
 assert.ok(c.includes("https://biildact.hp.peraichi.com/basketball.academy/"));
 for(const [club,urls] of [["hbc-wolves",["/ja/events/chiba-development-league-2027-01-24","/backbone/chiba","/ja/events/chiba-development-camp-2027"]],["biildact",["/events/miyako-20261031"]]]){
  assert.ok(read("app/ja/network/"+club+"/page.tsx").includes('club="'+club+'"'));
  assert.ok(read("app/sitemap.ts").includes('"/ja/network/'+club+'"'));
  for(const url of urls){assert.ok(c.includes(url),url);assert.ok(fs.existsSync(new URL("../app"+url+"/page.tsx",import.meta.url)),url);}
 }
});
test("home and partner pages connect to regional directory",()=>{
 assert.ok(read("components/simple-japanese-home.tsx").includes("<RegionalClubNetwork />"));
 assert.ok(read("components/localized-core-page.tsx").includes('locale==="ja"&&<RegionalClubNetwork />'));
});
test("past Miyako event remains an archive and has no open registration CTA",()=>{
 const c=read("app/events/miyako-20261031/page.tsx");
 for(const text of ["新規受付は終了","/ja/opportunities","/ja/network/biildact"])assert.ok(c.includes(text),text);
 for(const text of ["applicationUrl","docs.google.com/forms","公式フォームから申し込む","参加費・条件を確認して申し込む"])assert.ok(!c.includes(text),text);
});
