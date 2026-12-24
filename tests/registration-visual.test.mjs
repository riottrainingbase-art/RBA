import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const css=read("components/registration-visual.module.css");
const quick=read("components/payment-quick-start.tsx");
const lum=h=>h.match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((z,x,i)=>z+x*[.2126,.7152,.0722][i],0);
test("all action colours satisfy white text contrast ratio of at least 4.5",()=>{
 for(const hex of ["A64A12","121110","10233F","526276"]) {assert.ok(1.05/(lum(hex)+.05)>=4.5,hex);assert.ok(css.includes("#"+hex));}
});
test("route class follows existing kind, not payment state; buttons stay textual and keep canonical href",()=>{
 assert.match(quick,/data-route-kind=\{kind\}/);
 assert.match(quick,/data-payment-kind=\{kind\}/);
 assert.match(quick,/href=\{item.href\}/);
 assert.match(quick,/\{c.cta\[index\]\}/);
 assert.match(css,/min-height:48px/);
 assert.match(css,/:focus-visible/);
 for(const kind of ["integrated","plan","individual"]) assert.ok(css.includes('data-route-kind="'+kind+'"'));
});
test("all five locales share quick directory and payment-help visual styles",()=>{
 for(const path of ["app/ja/registration/page.tsx","components/localized-registration.tsx"]){const src=read(path);assert.ok(src.includes("registration-visual.module.css"));assert.match(src,/<PaymentQuickStart locale=/);assert.ok(src.includes("styles.helpPanel"));assert.ok(src.includes("styles.otherCard"));}
 assert.match(read("components/saga-registration-picker.tsx"),/className=\{styles.planAction\} href=\{formUrl\}/);
});
