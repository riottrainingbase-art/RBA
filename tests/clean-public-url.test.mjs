import {test} from "node:test";
import assert from "node:assert/strict";
import {cleanChatGPTSearch,isPublicCleanUrlPath,isChatGPTAttribution,hasChatGPTAttribution} from "../lib/clean-public-url.mjs";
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

test("signed or auth-bearing query strings are preserved wholesale",()=>{
 for(const q of ["?utm_source=chatgpt.com&signature=a%2Bb","?token=abc&utm_source=chatgpt.com","?utm_source=chatgpt.com&X-Amz-Signature=abc","?%73tate=abc&utm_source=chatgpt.com","?utm_source=chatgpt.com&%ZZ=1"])assert.equal(cleanChatGPTSearch(q),q);
 assert.equal(cleanChatGPTSearch("?utm_source=chatgpt.com&referral=abc&lang=ja"),"?referral=abc&lang=ja");
});
test("detect raw, HTML escaped, encoded and double encoded tracking links",()=>{
 for(const text of ["https://example.com/?utm_source=chatgpt.com","https://example.com/?x=1&amp;utm_source=ChatGPT.com","https://example.com/&#63;utm_source&#61;chatgpt.com","https%3A%2F%2Fexample.com%2F%3Futm_source%3Dchatgpt.com","https%253A%252F%252Fexample.com%252F%253Futm_source%253Dchatgpt.com","?utm_source_platform=chatgpt.com"])assert.equal(hasChatGPTAttribution(text),true,text);
 for(const text of ["https://chatgpt.com/","https://example.com/?utm_source=instagram","https://example.com/?q=chatgpt.com","https://example.com/?utm_source=chatgpt.com.example.org"])assert.equal(hasChatGPTAttribution(text),false,text);
});
