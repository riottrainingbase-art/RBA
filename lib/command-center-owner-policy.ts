/** Server-side scoped Command Center authorization; not a global profile role. */
type OwnerConfig={enabled?:string;ownerId?:string;ownerEmail?:string;projectUrl?:string;publishableKey?:string};
type Identity={id:string;email?:string|null;email_confirmed_at?:string|null};
export function commandCenterConfigReady(c:OwnerConfig){
 return c.enabled==="true"&&!!c.ownerId&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(c.ownerId)&&!!c.ownerEmail&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.ownerEmail)&&c.projectUrl==="https://ctngdzzorhzpdxswahzl.supabase.co"&&!!c.publishableKey;
}
export function isCommandCenterOwner(c:OwnerConfig,user:Identity|null){
 return commandCenterConfigReady(c)&&!!user&&user.id===c.ownerId&&!!user.email_confirmed_at&&user.email?.trim().toLowerCase()===c.ownerEmail?.trim().toLowerCase();
}
export function commandCenterOwnerProfile(role:unknown){return role==="coach"||role==="admin";}
