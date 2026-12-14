import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {MalayPublicSite} from "@/components/malay-public-site";
import {malayPages,malayPaths} from "@/lib/malay-public-pages";
type Props={params:Promise<{slug?:string[]}>};
const base="https://riotbasketballacademy.com";
export const dynamicParams=false;
export function generateStaticParams(){return malayPaths.map(key=>({slug:key?key.split("/"):[]}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const key=(await params).slug?.join("/")??"";if(!Object.hasOwn(malayPages,key))notFound();const c=malayPages[key],canonical=base+"/ms"+(key?"/"+key:"");return {title:c.title+" | RBA Bahasa Melayu",description:c.intro,alternates:{canonical,...(key==="cancellation"?{languages:{en:base+"/cancellation",ja:base+"/ja/cancellation","zh-Hant-TW":base+"/zh-tw/cancellation",ko:base+"/ko/cancellation",ms:base+"/ms/cancellation","x-default":base+"/cancellation"}}:!key?{languages:{"en":base+"/","ja":base+"/ja/","zh-Hant-TW":base+"/zh-tw/","ko":base+"/ko/","ms":base+"/ms","x-default":base+"/"}}:{})},openGraph:{locale:"ms_MY",title:c.title,description:c.intro,url:canonical,type:"website",images:["/rba-court-hero.png"]}};}
export default async function Page({params}:Props){const key=(await params).slug?.join("/")??"";if(!Object.hasOwn(malayPages,key))notFound();return <MalayPublicSite page={key}/>;}
