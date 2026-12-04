import {test} from "node:test";
import assert from "node:assert/strict";
import {classifyInternalLink,matchesDynamicRoute} from "../audit/prepublication/link-classification.mjs";
const context={guarded:new Set(["/ja/payment"]),dynamic:["/ja/journal/[slug]","/ja/my-homecourt/[...slug]"],publicRoutes:new Set(["/ja/opportunities"]),assetExists:p=>p==="/rba-logo.svg"};
test("route classification never treats APIs or guarded routes as verified public pages",()=>{
 assert.equal(classifyInternalLink("/api/commerce/checkout/123",context),"api-not-invoked");
 assert.equal(classifyInternalLink("/ja/payment",context),"guarded-not-invoked");
 assert.equal(classifyInternalLink("/ja/my-homecourt/app",{...context,protectedRoute:true}),"guarded-not-invoked");
});
test("distinguish public queries, dynamic records, assets and unresolved routes",()=>{
 assert.equal(classifyInternalLink("/ja/opportunities",context),"public-static");
 assert.equal(classifyInternalLink("/ja/opportunities",{...context,query:true}),"query-variant");
 assert.equal(classifyInternalLink("/ja/journal/a",context),"dynamic-content");
 assert.equal(classifyInternalLink("/rba-logo.svg",context),"public-asset");
 assert.equal(classifyInternalLink("/missing",context),"unresolved-review");
 assert.equal(matchesDynamicRoute("/ja/[[...slug]]","/ja"),true);
 assert.equal(matchesDynamicRoute("/ja/[...slug]","/ja"),false);
});
