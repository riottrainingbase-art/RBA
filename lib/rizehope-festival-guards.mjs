// Pure validation and planning functions. No writes, account creation, or external sends.
const allowedMediaScopes = new Set(["capture", "guardian_sale", "publicity", "sponsor_advertising", "video"]);
const normalizedEmail = value => typeof value === "string" ? value.trim().toLowerCase() : "";
const validEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const nonempty = value => typeof value === "string" && value.trim().length > 0;

// Input must originate in a server-side, verified roster review. No client-provided approval.
export function planGuardianInvitations({team, roster, alreadyDelivered = [], emailReady = false}) {
 const ready = [], held = [];
 if (!team || !nonempty(team.entryId) || !team.acceptedAt || team.cancelled || !team.termsVerified) return {ready,held:[{reason:"team_not_approved"}]};
 if (!Array.isArray(roster)) return {ready,held:[{reason:"invalid_roster"}]};
 const counts = new Map();
 for (const row of roster) counts.set(row?.playerId, (counts.get(row?.playerId)||0)+1);
 const delivered = new Set(alreadyDelivered);
 for (const row of roster) {
  const playerId = row?.playerId;
  const email = normalizedEmail(row?.guardianEmail);
  const hold = reason => held.push({playerId,reason});
  if (!nonempty(playerId) || counts.get(playerId)!==1 || row.teamEntryId!==team.entryId) {hold("duplicate_or_invalid_player");continue;}
  if (row.removed || !row.eligibilityVerified || !row.contactPermissionVerified || !nonempty(row.permissionEvidence) || !validEmail(email)) {hold("missing_roster_or_permission_evidence");continue;}
  if (row.linkedPersonId && row.guardianLinkVerified) {hold("already_linked");continue;}
  // Player IDs, not email addresses, distinguish siblings.
  const key = JSON.stringify(["rizehope-2027",team.entryId,playerId,"guardian_invite"]);
  if (delivered.has(key)) {hold("already_sent");continue;}
  if (!emailReady) {hold("email_auth_not_ready");continue;}
  ready.push({key,playerId,teamEntryId:team.entryId,guardianEmail:email,kind:"review_required"});
 }
 return {ready,held};
}

export function mediaAllowed({subjects,scope,consents,now=Date.now()}) {
 if (!allowedMediaScopes.has(scope) || !Array.isArray(subjects) || subjects.length===0 || new Set(subjects).size!==subjects.length || !Array.isArray(consents)) return false;
 // Unknown subject, missing scope, withdrawn consent or ambiguous active record => deny.
 return subjects.every(id => {
  if (!nonempty(id)) return false;
  const records = consents.filter(c=>c.playerId===id && c.scope===scope && c.guardianVerified===true);
  const active = records.filter(c=>!c.revokedAt && c.granted===true && nonempty(c.evidenceRef) && Number.isFinite(Date.parse(c.effectiveFrom)) && Date.parse(c.effectiveFrom)<=now);
  return active.length===1 && !records.some(c=>c.revokedAt || c.granted===false);
 });
}

export function photoDownloadAllowed({order,asset,buyerId,subjects,consents,now=Date.now()}) {
 return Boolean(nonempty(buyerId) && order?.buyerId===buyerId && nonempty(asset?.id) &&
  asset.privateStorage===true && asset.reviewed===true && order.assetIds?.includes(asset.id) &&
  order.paymentVerified===true && order.status==="paid" && order.refunded===false && order.disputed===false &&
  asset.authorizedBuyerIds?.includes(buyerId) &&
  mediaAllowed({subjects,scope:"guardian_sale",consents,now}));
}
