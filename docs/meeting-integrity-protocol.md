# Meeting integrity protocol — operational audit

Purpose: prevent lost appointments, missing joining instructions, unsent changes, and unverified follow-up across RBA/RTB. This package is read-only and does not send mail, modify appointments or touch payment flows.

## Release gate

Run `node --test tests/meeting-integrity.test.mjs`. The module consumes an evidence snapshot; it does not authenticate to Google or run a scheduler. Do not mark live integration complete until a private, authenticated collector is connected, coverage is verified with pagination, and alert delivery is tested. Never store real customer names, messages, meeting URLs, tokens, or evidence snapshots in this public repository or CI logs.

## Input contract

Call `auditMeetings({coverage, meetings}, nowIso)` from a private runtime. Use explicit ISO timestamps including offsets, normalizing the same instant across time zones. Coverage requires Gmail and Calendar successful reads, complete pagination, and observedAt no older than 75 minutes. Include every agreed or pending-change appointment reconstructed from mail, even when absent from Calendar. Each record has opaque id, status, start/end, agreedAt, agreementEvidenceId, calendar {id,status,start,end}, conflict boolean, online boolean, join {id,reused,verifiedForMeeting}, invite {id,label,joinId,recipientVerified,start,sentAt}, change {sentId,label,sentAt,acceptanceId,acceptedAt,originalStart,newStart,newEnd}, unansweredMessages [{requiresReply,replySentId}], completionEvidenceId, cancellationAcceptanceId, cancellationSentId, followupDueAt, followupSentId, replyDueAt as appropriate. Evidence IDs must come from actual provider records; do not fabricate them. Missing or unreadable evidence is an exception, not success. A Gmail SENT record proves sending, not receipt; record bounces or a customer reporting nonreceipt as requiring follow-up.

## Lifecycle

Proposal → agreement → calendar confirmed → unique URL validated → SENT proof → preflight → attendance/completion evidence → follow-up. Change proposal is not cancellation: preserve original appointment until confirmed change, then reconcile its new time and send correct instructions. Do not send or cancel automatically without appropriate authority. Never infer completion from elapsed time or a draft. Avoid duplicate customer messages by checking message IDs and latest thread before any authorized send.

## Operations

Private monitoring should cross-check 14 days of email and 14 days ahead of calendars plus 24 hours past. Scan all authorized business calendars; include drafts, sent items, read/unread customer messages and cancellations. Escalate missing evidence within 24h; critical within 2h or for unsent change and missed outcomes. Alert with opaque ID, time in both relevant zones, verified evidence links and action. Deduplicate by appointment and finding code; repeat only on material escalation or near deadline. Suppress all-clear notifications only after verified successful reads. Hourly polling cannot guarantee 10-minute notifications; use native calendar reminders for 24h/1h/10min where supported and verified. Follow up on every missed meeting; keep the incident open until apology/rebooking is actually sent and the new agreement is recorded. Never assume the site or monitoring automation is deployed merely because this code is committed.
