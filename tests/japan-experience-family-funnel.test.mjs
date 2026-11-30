import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page=readFileSync(new URL("../components/japan-experience-landing.tsx",import.meta.url),"utf8");
const css=readFileSync(new URL("../components/japan-experience.module.css",import.meta.url),"utf8");

test("family and team entry paths are present in all three languages",()=>{
  for(const label of ["Individual players & families","Clubs & academies","個人選手・ご家族","クラブ・アカデミー","個人球員與家庭","球隊與籃球學院"])assert.ok(page.includes(label),label);
  assert.match(page,/mode==="visit"&&<section/);
});
test("family mail is encoded and does not request identifying data",()=>{
  assert.match(page,/encodeURIComponent\(paths\.subject\)/);
  assert.match(page,/encodeURIComponent\(paths\.body\)/);
  assert.match(page,/no child-identifying details/);
  assert.match(page,/Age group \(U12\/U15\/other\)/);
  assert.match(page,/Accompanying adult\(s\)/);
  assert.match(page,/Approximate budget and currency/);
});
test("existing team form and locale-specific opportunities are reused",()=>{
  assert.match(page,/https:\/\/form\.jotform\.com\/263084520901047/);
  assert.match(page,/href=\{visitForm\}/);
  assert.match(page,/href=\{opportunities\}/);
  assert.match(page,/locale==="en"\?"\/opportunities":"\/"\+locale\+"\/opportunities"/);
});
test("enquiries are not bookings; no new checkout or travel collection",()=>{
  assert.match(page,/before booking or payment/);
  assert.match(page,/Travel services are separate/);
  assert.doesNotMatch(page,/buy\.stripe\.com|checkout\.stripe\.com/);
});
test("cards stack on mobile and links have visible focus",()=>{
  assert.match(css,/\.enquiryCards\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css,/@media\(max-width:700px\)\{\.enquiryCards\{grid-template-columns:1fr\}\}/);
  assert.match(css,/\.enquiryCards \.miniLinks a:focus-visible/);
});
