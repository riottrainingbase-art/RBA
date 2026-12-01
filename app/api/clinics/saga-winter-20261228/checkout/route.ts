import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
// Jotform-first intake. Existing payments remain handled by the unchanged webhook.
function redirectToApplication(){
  const response=NextResponse.redirect("https://riotbasketballacademy.com/ja/saga#entry",303);
  response.headers.set("Cache-Control","private, no-store");
  response.headers.set("Referrer-Policy","no-referrer");
  return response;
}
export async function GET(){return redirectToApplication();}
export async function POST(){return redirectToApplication();}
