"use client";
import {useState} from "react";
export function ChinaWechatActions(){
 const [copied,setCopied]=useState("");
 async function copy(text:string,what:string){
  try{await navigator.clipboard.writeText(text);setCopied(what+"已复制");}
  catch{setCopied("请长按下方文字手动复制。");}
 }
 return <div className="mt-4 flex flex-wrap gap-3">
  <button type="button" className="inline-flex min-h-12 items-center rounded-md bg-[#047847] px-5 py-3 font-bold text-white" onClick={()=>copy("JPNentry","微信号")}>复制微信号</button>
  <button type="button" className="inline-flex min-h-12 items-center rounded-md border border-[#047847] bg-white px-5 py-3 font-bold text-[#045938]" onClick={()=>copy("https://riotbasketballacademy.com/zh-cn","官网链接")}>复制官网链接</button>
  <p role="status" aria-live="polite" className="w-full text-sm text-slate-700">{copied}</p>
 </div>
}
