# Registration and receipt integration
This change adds a common fail-closed receipt verifier and operational progress classifier and connects the verifier to the existing Saga signed webhook. It classifies every currently listed public programme and prevents unknown or incompatible payment shortcuts. These are software contracts, not live payment evidence, and do not enable any disabled route.

| Programme | Existing route retained | Required before future cutover |
| --- | --- | --- |
| Saga | Individual after official application; signed direct route remains gated | Legacy reconciliation, shared five-slot capacity, idempotency, signed webhook, confirmation evidence |
| RIZEHOPE domestic | Reviewed formal team application, existing ¥33,000 deposit | Ten-team shared limit, verified application/terms, final approval and due date before balance |
| RIZEHOPE individual | Review, no old public link | Qualification, roster, consent, unique approved individual Checkout and verified webhook |
| RIZEHOPE overseas | Written individual agreement before payment | Eligibility, approved written price/conditions, capacity, reconciled prior payments |
| Shinjo | Restricted ND, player-specific ¥3,850 | Confirm affiliation, actual per-session capacity, consent and no prior payment |
| BACKBONE | Existing individual application/instruction, gate remains | Shared capacity, required reference, signed webhook, existing payments protected |
| Aichi | Existing official plan route | Independent reference, consent, shared capacity and payment reconciliation |
| Other public programmes | As explicitly classified in registration-workflows | Preserve each existing contract and official route; review live data before replacing its payment route |

The receipt verifier consumes a previously verified account, authoritative application, current Checkout, PaymentIntent and captured Charge. It rejects unknown or mismatched IDs, amounts, currency, metadata, email, refunds and disputes. It does not release seats or send mail. The progress classifier distinguishes payment exception, verified receipt, confirmation eligibility, conditions pending, sent and draft. Confirmation belongs to the existing participant workflow; deposit alone never qualifies. No automatic email, new link, database migration, price or capacity configuration, or production release is included. The other adapters must be implemented and verified against their own original records before the classifier becomes the authoritative operational workflow.

## Cross-event operational reconciliation
The existing owner-only COMMAND CENTER now separates gross, refunds, net, deposit, balance, full and unresolved-stage receipt candidates across all existing event ledger adapters. A partially read event cannot establish a unique candidate; conflicting stage metadata and duplicate owners remain unresolved. Refund and dispute review is a non-additive subset. Outside-Checkout candidates independently reverify the fixed account and captured amount, and display refunds/disputes separately. No participant is automatically confirmed; no payment, transaction or notification is created. Existing source identity, approval and live-release gates remain unchanged. The new fixture tests are included in the existing CI workflow.

## BACKBONE direct route candidate
The existing signed webhook now re-reads current Checkout, checks the exact existing registration/terms/full-prepay metadata and captured Charge with the common verifier, and retains refund/dispute review. Ambiguous Checkout creation or expiry no longer releases the reservation. This candidate intentionally leaves such holds for existing reconciliation, without an automatic new charge. No direct-route flag, legacy route, price, capacity, terms or live release is changed.
