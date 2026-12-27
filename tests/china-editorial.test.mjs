import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { chinaArticles, chinaArticlePath, chinaArticleFor, chinaEditorialPaths, chinaTranslatedSlug } from "../lib/china-journal.ts";
const read=path=>fs.readFileSync(new URL("../"+path,import.meta.url),"utf8");
test("three complete public articles with unique routes and sources",()=>{
  assert.equal(chinaArticles.length,3);
  assert.equal(new Set(chinaArticles.map(a=>a.slug)).size,3);
  for(const a of chinaArticles){
    assert.match(a.slug,/^[a-z0-9-]+$/);
    assert.ok(a.body.length>900);
    assert.ok(a.title&&a.description&&a.category);
    assert.equal(chinaArticleFor(a.slug),a);
    assert.ok(chinaEditorialPaths.includes(chinaArticlePath(a.slug)));
    assert.doesNotMatch(a.body,/<script|個別承認|承認待ち|https:\/\/.*stripe.com/i);
  }
  assert.equal(chinaArticleFor("__unknown"),undefined);
  assert.equal(chinaEditorialPaths.length,5);
  assert.ok(chinaArticleFor(chinaTranslatedSlug).body.includes("10.5432/jjpehss.11084"));
  assert.ok(chinaArticleFor(chinaTranslatedSlug).body.includes("10.1177/17479541211021986"));
});
test("server language, sitemap, existing international route and navigation integration",()=>{
  assert.match(read("proxy.ts"),/pathname\.startsWith\("\/zh-cn\/"\)\?"zh-Hans"/);
  assert.match(read("app/layout.tsx"),/requestLanguage==="zh-Hans"/);
  assert.match(read("app/sitemap.ts"),/\.\.\.chinaEditorialPaths\.map/);
  assert.ok(read("app/sitemap.ts").includes('path:"/zh-cn/international"'));
  assert.match(read("components/site-frame.tsx"),/hrefLang="zh-Hans"/);
  assert.ok(read("components/simplified-chinese-hub.tsx").includes('href="/zh-cn/journal"'));
});
test("article canonical and actual corresponding language link only",()=>{
  const route=read("app/zh-cn/journal/[slug]/page.tsx");
  assert.ok(route.includes('canonical:url'));
  assert.ok(route.includes("slug===chinaTranslatedSlug"));
  assert.ok(route.includes("notFound()"));
  assert.ok(read("app/ja/journal/[slug]/page.tsx").includes('slug==="'+chinaTranslatedSlug+'"?{ja:url,"zh-Hans"'));
  for(const page of ["app/zh-cn/page.tsx","app/zh-cn/journal/page.tsx"])assert.ok(read(page).includes("canonical:"));
});
test("existing inquiry endpoints only; no checkout, external SDK, tracking or invented WeChat ID",()=>{
  const shell=read("components/china-editorial.tsx");
  assert.ok(shell.includes("263084520901047"));
  assert.ok(shell.includes("262590542634055"));
  assert.ok(shell.includes("riot.training.base@gmail.com"));
  assert.doesNotMatch(shell,/stripe\.com|dangerouslySetInnerHTML|weixin:\/\/|<iframe|<script/);
});
