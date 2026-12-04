import type { ProgrammeSsot } from "@/lib/programme-ssot";
export function sendaiU12FeeCopy(offer: ProgrammeSsot) {
  const e=offer.fees?.enrollment, m=offer.fees?.monthly;
  if (typeof e!=="number" || typeof m!=="number" || !Number.isSafeInteger(e) || !Number.isSafeInteger(m) || e<=0 || m<=0 || (offer.currency && offer.currency!=="JPY")) throw new Error("Invalid Sendai U12 fee record");
  const enrollment=e.toLocaleString("en-US"), monthly=m.toLocaleString("en-US");
  return {
    ja:`2026年12月1日以降の新規入会：入会金${enrollment}円／月額${monthly}円（税込）。既存会員は契約に従います。受入条件と正式な支払案内を確認後にお手続きください。`,
    en:`For new enrolments from 1 December 2026: JPY ${enrollment} enrolment fee and JPY ${monthly} per month, tax included. Existing members retain their agreed terms. Confirm admission and payment instructions before paying.`,
    "zh-tw":`2026年12月1日起新入會：入會費${enrollment}日圓、月費${monthly}日圓（含稅）。既有會員依原契約辦理，請先確認入會條件及付款通知。`,
    ko:`2026년 12월 1일 이후 신규 가입: 입회비 ${enrollment}엔, 월 ${monthly}엔(세금 포함). 기존 회원은 기존 계약 조건을 따르며, 가입 조건 및 결제 안내를 먼저 확인해 주세요.`,
  } as const;
}
