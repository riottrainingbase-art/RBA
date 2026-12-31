/** Public routing policy. Deliberately not a payment authorization or a live readiness flag. */
export type WorkflowMode="existing_integrated"|"existing_plan"|"individual"|"review"|"interest"|"membership"|"support"|"shop"|"external";
export const workflows={
 "kobe-newyear-20270105":"existing_integrated",
 "sendai-clinic-20270104":"existing_integrated",
 "miyako-jan23":"existing_integrated","shinshun-sc-2027":"existing_integrated",
 "sendai-2days-2027":"interest",
 taipei:"external",nago:"existing_integrated",saga:"individual",okinawa:"existing_plan",
 aichi:"existing_plan",chiba:"existing_plan","chiba-development-league-2027-01-24":"review",
 shizugawa:"existing_integrated",rizehope:"review",backbone:"individual",kobe:"review","kanzaki-cup":"review",
 "fukuoka-u13":"review",nikaho:"interest",united:"review",school:"interest",gream:"interest",
 dhub:"membership",homecourt:"membership",torsten:"support",rtb:"review",host:"interest",
 japan:"review",partner:"interest",store:"shop",supporters:"membership",
} as const satisfies Record<string,WorkflowMode>;
export function workflowMode(id:string):WorkflowMode|null{
 return Object.hasOwn(workflows,id)?workflows[id as keyof typeof workflows]:null;
}
export function quickKindAllowed(id:string,kind:string){
 const mode=workflowMode(id);
 return (mode==="existing_integrated"&&kind==="integrated")||
        (mode==="existing_plan"&&kind==="plan")||
        // Saga's plan-selection page leads to individual payment; not a direct checkout.
        (id==="saga"&&mode==="individual"&&kind==="plan")||
        ((mode==="individual"||mode==="review")&&kind==="individual");
}
/** Internal-only detail; never use to create a payment or change an existing contract. */
export const reviewedWorkflows={
 "rizehope-domestic":{stage:"deposit",review:true,publicSharedLink:false},
 "rizehope-individual":{stage:"deposit",review:true,publicSharedLink:false},
 "rizehope-overseas":{stage:"deposit",review:true,publicSharedLink:false},
 "rizehope-balance":{stage:"balance",review:true,publicSharedLink:false},
 "shinjo-nd":{stage:"full",review:true,publicSharedLink:false},
} as const;
