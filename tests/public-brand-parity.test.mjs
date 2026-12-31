import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const text=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("a single public theme is installed for every route",()=>{
 const root=text("app/layout.tsx"),css=text("app/brand-system.css");
 assert.match(root,/import "\.\/brand-system\.css"/);
 assert.match(root,/antialiased rba-brand-theme/);
 for(const color of ["#ff6800","#121110","#F5F2EA"])assert.ok(css.includes(color));
 assert.match(css,/@media\(max-width:800px\)/);
});
test("all published language entry pages share the split hero grammar",()=>{
 for(const p of ["components/simple-japanese-home.tsx","components/simple-english-entry.tsx","components/china-home.tsx","components/localized-home.tsx","components/malay-public-site.tsx","components/mongolian-hub.tsx","components/simplified-chinese-hub.tsx"]){
  const s=text(p);for(const key of ["rba-brand-split-hero","rba-brand-hero-copy","rba-brand-hero-photo"])assert.ok(s.includes(key),p+" "+key);
 }
});
test("existing application and China contact destinations remain available",()=>{
 assert.ok(text("components/simple-japanese-home.tsx").includes("/ja/registration#pay-entry"));
 assert.ok(text("components/china-home.tsx").includes("/zh-cn/registration#pay-entry"));
 assert.ok(text("components/china-home.tsx").includes("/zh-cn/contact#wechat"));
 assert.ok(text("app/zh-cn/events/kobe-20270105/page.tsx").includes("14A6oJ1TVh242QtdwH7ER0Z"));
 assert.ok(text("components/china-wechat-contact.tsx").includes("rba-wechat-qr.png"));
 assert.ok(text("components/site-frame.tsx").includes("/mn/international"));
});
