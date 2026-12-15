// The page and POST must derive the same stage from an approved private record.
export type KobeStage="deposit"|"balance";
export type KobeStageRow={program_code:string;total_jpy:number;deposit_jpy:number;balance_jpy:number;status:string;eligibility_verified_at:string|null;terms_version:string;invite_expires_at:string|null;deposit_paid_at:string|null;balance_paid_at:string|null;refund_completed_at:string|null};
export function payableKobeStage(row:KobeStageRow|null,termsVersion:string|undefined,flags:{deposit:boolean;balance:boolean},now=Date.now()):KobeStage|null{
 if(!row||!termsVersion||row.program_code!=="rba_kobe_boys_u14_2027"||row.total_jpy!==100000||row.deposit_jpy!==50000||row.balance_jpy!==50000||!row.eligibility_verified_at||row.terms_version!==termsVersion||!row.invite_expires_at||!Number.isFinite(Date.parse(row.invite_expires_at))||Date.parse(row.invite_expires_at)<=now||row.refund_completed_at||row.balance_paid_at)return null;
 if(flags.deposit&&!row.deposit_paid_at&&["approved","deposit_checkout_open"].includes(row.status))return "deposit";
 if(flags.balance&&row.deposit_paid_at&&["balance_approved","balance_checkout_open"].includes(row.status))return "balance";
 return null;
}
