import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";
import { cleanChatGPTSearch, isPublicCleanUrlPath } from "@/lib/clean-public-url.mjs";

export async function proxy(request:NextRequest){
  const host=request.headers.get("host")?.split(":")[0].toLowerCase();
  const publicGet=(request.method==="GET"||request.method==="HEAD")&&isPublicCleanUrlPath(request.nextUrl.pathname);
  const cleanSearch=publicGet?cleanChatGPTSearch(request.nextUrl.search):request.nextUrl.search;
  if((host==="riotbasketballacademy.com"||host==="www.riotbasketballacademy.com")&&publicGet&&cleanSearch!==request.nextUrl.search){
    const url=request.nextUrl.clone();
    url.hostname="riotbasketballacademy.com";
    url.port="";
    url.search=cleanSearch;
    return NextResponse.redirect(url,307);
  }
  if(host==="www.riotbasketballacademy.com"){
    const url=request.nextUrl.clone();
    url.hostname="riotbasketballacademy.com";
    url.port="";
    return NextResponse.redirect(url,308);
  }
  const isMemberApp=/^\/(?:(?:ja|ko|zh-tw|zh-cn)\/)?my-homecourt\/app(?:\/|$)/.test(request.nextUrl.pathname);
  const pathname=request.nextUrl.pathname;
  const language=pathname==="/ja"||pathname.startsWith("/ja/")?"ja":pathname==="/zh-tw"||pathname.startsWith("/zh-tw/")?"zh-Hant-TW":pathname==="/zh-cn"||pathname.startsWith("/zh-cn/")?"zh-CN":pathname==="/mn"||pathname.startsWith("/mn/")?"mn":pathname==="/ko"||pathname.startsWith("/ko/")?"ko":pathname==="/ms"||pathname.startsWith("/ms/")?"ms":"en";
  const requestHeaders=new Headers(request.headers);
  requestHeaders.set("x-rba-lang",language);
  const response=isMemberApp?await updateSession(request,requestHeaders):NextResponse.next({request:{headers:requestHeaders}});
  response.headers.set("Content-Language",language);
  return response;
}
export const config={matcher:["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"]};
