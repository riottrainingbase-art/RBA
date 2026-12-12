import {test} from "node:test";
import assert from "node:assert/strict";
import {cleanChatGPTSearch,isPublicCleanUrlPath,isChatGPTAttribution} from "../lib/clean-public-url.mjs";
test("removes only explicit AI attribution; retains encoded functional query and original order",()=>{
 assert.equal(cleanChatGPTSearch("?utm_source=chatgpt.com"),"");
 assert.equal(cleanChatGPTSearch("?ref=A%2BB&utm_source=ChatGPT.com&application_id=123&next=%2Fja%2Fmy-homecourt"),"?ref=A%2BB&application_id=123&next=%2Fja%2Fmy-homecourt");
 assert.equal(cleanChatGPTSearch("?utm%5Fsource=chatgpt%2Ecom&utm_source=instagram&x=a+b"),"?utm_source=instagram&x=a+b");
 assert.equal(cleanChatGPTSearch("?q=chatgpt.com&token=secret%2Bvalue&session_id=cs_test&signature=a%2Bb"),"?q=chatgpt.com&token=secret%2Bvalue&session_id=cs_test&signature=a%2Bb");
 assert.equal(cleanChatGPTSearch("?utm_source=chatgpt.com.example.org&x=%ZZ"),"?utm_source=chatgpt.com.example.org&x=%ZZ");
 assert.equal(isChatGPTAttribution("utm_source=chat.openai.com"),true);
 assert.equal(cleanChatGPTSearch(""),"");
});
test("payment, login, callbacks, APIs, private areas and unspecified routes are excluded",()=>{
 for(const p of ["/","/ja","/ja/clinic-request","/ja/national-clinic-tour","/zh-tw/opportunities","/ko/schedule"])assert.equal(isPublicCleanUrlPath(p),true,p);
 for(const p of ["/api/checkout","/ja/payments","/ja/payment-complete","/ja/my-homecourt/login","/auth/callback","/ja/my-homecourt/app","/ja/events/custom","/unverified"])assert.equal(isPublicCleanUrlPath(p),false,p);
});
