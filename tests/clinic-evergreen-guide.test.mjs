import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const guide = readFileSync("app/ja/clinic-guide/page.tsx", "utf8");
const instagram = readFileSync("app/ja/instagram/page.tsx", "utf8");

test("evergreen page is not an event recruitment or paid booking flow", () => {
  assert.match(guide, /このガイドは募集ページではありません/);
  assert.match(guide, /正式案内のない企画への参加希望登録や支払いをこのページでは受け付けていません/);
  assert.doesNotMatch(guide, /buy\.stripe\.com|checkout\.stripe\.com|\/ja\/clinic-interest|\/ja\/events\//);
  assert.doesNotMatch(guide, /<main\b/);
});

test("host-only enquiry preserves existing verified form and clear disclosure", () => {
  assert.match(guide, /https:\/\/form\.jotform\.com\/262648437888073/);
  assert.match(guide, /成人の主催担当者/);
  assert.match(guide, /参加者の募集、会場予約、料金の支払いを確約するものではありません/);
  assert.match(guide, /子どもの氏名・写真・医療情報の入力は不要/);
});

test("canonical and existing Instagram entry point have fixed identifiers", () => {
  assert.match(guide, /https:\/\/riotbasketballacademy\.com\/ja\/clinic-guide/);
  assert.match(guide, /data-growth-id="clinic-guide-host-enquiry"/);
  assert.match(instagram, /track\("\/ja\/clinic-guide","clinic_learning_guide","rba_clinic_evergreen"\)/);
  assert.match(instagram, /data-growth-id="instagram-clinic-learning-guide"/);
  assert.match(instagram, /<ClinicEntryList source="instagram"\/>/);
});
