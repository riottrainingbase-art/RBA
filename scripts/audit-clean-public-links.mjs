import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";
import {hasChatGPTAttribution} from "../lib/clean-public-url.mjs";
const roots=["app/","components/","lib/","public/"];
const paths=execFileSync("git",["ls-files","-z"],{encoding:"utf8"}).split("\0").filter(p=>roots.some(r=>p.startsWith(r))&&/\.(?:tsx?|jsx?|mjs|html?|mdx?|json|txt|xml)$/i.test(p)&&p!=="lib/clean-public-url.mjs");
const hits=[];
for(const path of paths){
 const text=readFileSync(path,"utf8").replace(/&amp;|&#38;|&#x26;/gi,"&");
 const lines=text.split("\n");
 for(let i=0;i<lines.length;i++){
  if(hasChatGPTAttribution(lines[i]))hits.push(path+":"+(i+1));
 }
}
if(hits.length){console.error("Disallowed ChatGPT attribution in public source links:",hits.join("\n"));process.exitCode=1;}
else console.log("Clean public link audit passed:",paths.length,"tracked source files");
