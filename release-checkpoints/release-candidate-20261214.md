# Release checkpoint — 2026-12-14

Single preview checkpoint for the merged release candidate on preview-rba.

- PR #712 merged: COMMAND CENTER・佐賀 integrated candidate (merge commit 2bdb5fe6)
- PR #713 merged: full-site audit fixes 2026-12-13 (merge commit a1536139)
- Approved by representative 2026-12-14: merge in order #712 then #713, implement everything possible.

Verify on this Preview: JA/EN/ZH-TW/KO homepages (D-HUB JPY 3,300, no mojibake), RTB pricing (five approved monthly prices), partners (Supporting Partner JPY 110,000/yr, retired pilot removed), Okinawa camp pages (gym formally permitted wording), /united.

Production promotion is a separate step (promote this verified Preview artifact). RTB checkout stays fail-closed until Stripe terms URL + Payment Links + env are set.
