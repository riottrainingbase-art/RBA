export type DhubActivity = {updated_at?:string|null;status?:string|null};
export function getDhubReportTime(){return Date.now();}
export function summarizeDhubActivity(activity:DhubActivity[]|null, now:number){
  const timestamps=activity?.flatMap(row=>{
    const value=Date.parse(row.updated_at||"");
    return Number.isFinite(value)&&value<=now?[value]:[];
  })??[];
  const hasRecord=(activity?.length??0)>0;
  const incompleteData=activity===null||!Number.isFinite(now)||timestamps.length!==(activity?.length??0);
  const recent=timestamps.filter(value=>value>=now-7*86400000).length;
  const month=timestamps.filter(value=>value>=now-30*86400000).length;
  const previous=timestamps.filter(value=>value>=now-60*86400000&&value<now-30*86400000).length;
  const completed=activity?.filter(row=>row.status==="completed").length??0;
  const state=incompleteData?"unknown":!hasRecord?"first":recent===0?"return":"recent";
  return {state,incompleteData,hasRecord,recent,month,previous,completed};
}
