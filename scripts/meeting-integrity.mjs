// Read-only operational audit. Input must be normalized from verified provider records.
// Never publish customer data or secrets. An absence of findings is not proof of delivery.
export function auditMeetings(snapshot, nowIso) {
  const timestamp = s => typeof s === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(s) && Number.isFinite(Date.parse(s)) ? Date.parse(s) : NaN;
  const now=timestamp(nowIso);
  if(!Number.isFinite(now)) throw new Error("Explicit offset-aware audit time required");
  const findings=[];
  const add=(id,code,severity)=>findings.push({id,code,severity});
  const coverage=snapshot?.coverage;
  const complete=coverage?.gmail===true && coverage?.calendar===true && coverage?.paginationComplete===true && Number.isFinite(timestamp(coverage?.observedAt)) && now-timestamp(coverage.observedAt)>=0 && now-timestamp(coverage.observedAt)<=75*60000;
  if(!complete) add("system","EVIDENCE_INCOMPLETE","critical");
  const meetings=snapshot?.meetings;
  if(!Array.isArray(meetings)){add("system","INVALID_MEETING_INPUT","critical");return {complete:false,findings};}
  const ids=new Set();
  for(const m of meetings){
    if(!m || typeof m.id!=="string" || !m.id || ids.has(m.id)){add("system","INVALID_OR_DUPLICATE_ID","critical");continue;}
    ids.add(m.id);
    if(!["proposed","agreed","change_proposed","change_sent","change_accepted","held","cancelled","missed"].includes(m.status)){add(m.id,"INVALID_STATUS","critical");continue;}
    if(m.status==="proposed"){if(Number.isFinite(timestamp(m.replyDueAt))&&timestamp(m.replyDueAt)<=now)add(m.id,"PROPOSAL_REPLY_OVERDUE","high");continue;}
    const start=timestamp(m.start),end=timestamp(m.end);
    if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start){add(m.id,"INVALID_TIME","critical");continue;}
    if(m.status==="cancelled"){
      if(!m.cancellationAcceptanceId||!m.cancellationSentId)add(m.id,"CANCELLATION_UNVERIFIED","critical");
      continue;
    }
    if(m.status==="held"){
      if(!m.completionEvidenceId)add(m.id,"COMPLETION_UNVERIFIED","high");
      if(Number.isFinite(timestamp(m.followupDueAt))&&timestamp(m.followupDueAt)<=now&&!m.followupSentId)add(m.id,"FOLLOWUP_OVERDUE","high");
      continue;
    }
    const near=start-now<=2*3600000, urgency=near?"critical":"high";
    if(!m.agreementEvidenceId)add(m.id,"AGREEMENT_EVIDENCE_MISSING",urgency);
    const ev=m.calendar;
    if(!ev?.id || ev.status!=="confirmed")add(m.id,"CALENDAR_MISSING",urgency);
    else if(timestamp(ev.start)!==start || timestamp(ev.end)!==end)add(m.id,"CALENDAR_TIME_MISMATCH",urgency);
    if(m.conflict===true)add(m.id,"SCHEDULE_CONFLICT",urgency);
    if(m.conflict!==true&&m.conflict!==false)add(m.id,"CONFLICT_UNVERIFIED",urgency);
    if(m.online!==true&&m.online!==false)add(m.id,"MEETING_MODE_UNVERIFIED",urgency);
    if(m.online===true){
      if(!m.join?.id || m.join.reused===true || m.join.verifiedForMeeting!==true)add(m.id,"JOIN_LINK_MISSING_OR_UNVERIFIED",urgency);
      const sent=m.invite;
      if(!sent?.id || sent.label!=="SENT" || sent.joinId!==m.join?.id || sent.recipientVerified!==true || timestamp(sent.start)!==start || !Number.isFinite(timestamp(sent.sentAt)) || timestamp(sent.sentAt)>now)add(m.id,"INVITE_NOT_VERIFIED_SENT",urgency);
      else if(start-timestamp(sent.sentAt)<24*3600000 && timestamp(sent.sentAt)>timestamp(m.agreedAt)+60*60000)add(m.id,"INVITE_SENT_LATE","high");
    }
    if(["change_proposed","change_sent","change_accepted"].includes(m.status)){
      const ch=m.change;
      if(!ch?.sentId || ch.label!=="SENT" || !Number.isFinite(timestamp(ch.sentAt)) || timestamp(ch.sentAt)>now)add(m.id,"CHANGE_NOT_SENT","critical");
      if(!ch?.acceptanceId || !Number.isFinite(timestamp(ch.acceptedAt)) || timestamp(ch.acceptedAt)>now)add(m.id,"CHANGE_NOT_ACCEPTED",urgency);
      if(m.status==="change_accepted"&&(!ch?.acceptanceId || timestamp(ch.newStart)!==start || timestamp(ch.newEnd)!==end))add(m.id,"CHANGE_CALENDAR_NOT_RECONCILED","critical");
      if(m.status!=="change_accepted"&&ch?.originalStart&&timestamp(ch.originalStart)!==start)add(m.id,"ORIGINAL_APPOINTMENT_NOT_PRESERVED","critical");
    }
    if(Array.isArray(m.unansweredMessages)&&m.unansweredMessages.some(x=>x?.requiresReply===true&&!x.replySentId))add(m.id,"CUSTOMER_MESSAGE_UNANSWERED",urgency);
    if(m.status==="missed"||end<=now)add(m.id,"MEETING_OUTCOME_UNVERIFIED","critical");
  }
  const dedup=new Map(findings.map(f=>[`${f.id}:${f.code}`,f]));
  return {complete:complete&&!findings.some(f=>f.code==="INVALID_OR_DUPLICATE_ID"||f.code==="INVALID_STATUS"||f.code==="INVALID_TIME"),findings:[...dedup.values()].sort((a,b)=>(a.severity==="critical"?0:1)-(b.severity==="critical"?0:1))};
}
