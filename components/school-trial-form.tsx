"use client";
import { useState } from "react";
import {
  buildSchoolTrialCheckoutUrl,
  schoolTrialConsultationUrl,
  schoolTrialFee,
  schoolTrialGrades,
  schoolTrialSources,
  trialDates,
  schoolTrialDateNote,
  schoolTrialConfirmedDateNote,
} from "@/lib/school-trial";
import { StandardCancellationTerms } from "@/components/standard-cancellation-terms";

/**
 * RBAスクール体験（仙台・U15）の申込フォーム。
 *
 * 日程が確定している期間は、送信すると体験専用Stripe決済リンクへ進み、
 * 決済完了をもって体験申込が確定する（申込と決済を一体にする。
 * 愛知クリニックの申込フォームと同じ構成）。
 *
 * 日程が未確定の期間（trialDates が空）は、具体的な日付を提示せず、
 * お支払いも受け付けない。無料相談フォームへ案内し、日程が確定してから
 * 体験の申込・決済を個別に案内する。未確定の日程へ申込・決済させないための措置。
 *
 * フォームで聞くのは保存先がある項目だけ（メール・学年・きっかけ）。
 * お子様のお名前とご希望の体験日は決済画面の必須項目で集めるため、ここでは聞かない。
 * 同じ内容を2回入力させないこと、入力がどこにも残らない項目を作らないことが目的。
 */
export function SchoolTrialForm() {
  if (trialDates.length === 0) return <SchoolTrialConsultation />;
  return <SchoolTrialPaymentForm />;
}

function SchoolTrialConsultation() {
  return (
    <div className="mt-6 grid gap-5 border border-[#C9A86A] bg-white p-5 text-left sm:p-8">
      <p className="text-sm leading-7">
        保護者の方がお申し込みください。会員登録は不要です。ミニバスをやっているお子さんも、今のチームを続けながら参加できます。
      </p>
      <fieldset className="grid gap-4">
        <legend className="mb-3 text-lg font-bold">01 / 体験日について</legend>
        <p className="text-sm leading-6">{schoolTrialDateNote}</p>
      </fieldset>
      <fieldset className="grid gap-3">
        <legend className="mb-3 text-lg font-bold">02 / 体験料について</legend>
        <p className="text-sm leading-6">
          体験料{schoolTrialFee.toLocaleString("ja-JP")}
          円（税込）は、体験後にご入会いただいた場合、入会金から差し引きます。日程が確定し、体験のお申し込みを受け付ける際は、このページからそのまま決済まで進める形でご案内します。
        </p>
        <StandardCancellationTerms />
      </fieldset>
      <a
        className="flex min-h-14 items-center justify-center bg-[#A64A12] p-4 text-center font-bold text-white"
        href={schoolTrialConsultationUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        無料相談フォームへ →
      </a>
      <p className="text-xs leading-6">
        相談の送信は無料です。相談だけでは申込・決済は成立しません。
      </p>
    </div>
  );
}

function SchoolTrialPaymentForm() {
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState("");
  const [source, setSource] = useState("");
  const goToPayment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = buildSchoolTrialCheckoutUrl(email, grade, source);
  };
  return (
    <form
      className="mt-6 grid gap-5 border border-[#C9A86A] bg-white p-5 text-left sm:p-8"
      onSubmit={goToPayment}
    >
      <p className="text-sm leading-7">
        保護者の方がお申し込みください。会員登録は不要です。ミニバスをやっているお子さんも、今のチームを続けながら参加できます。このフォームの送信だけでは申込は確定せず、次のStripe決済（体験料
        {schoolTrialFee.toLocaleString("ja-JP")}円）が完了した時点で受付確定となります。
      </p>
      <fieldset className="grid gap-4">
        <legend className="mb-3 text-lg font-bold">01 / 体験日を確認する</legend>
        <ul className="grid gap-1 text-sm leading-6">
          {trialDates.map((d) => (
            <li key={d.value}>{d.label}</li>
          ))}
        </ul>
        <p className="text-xs leading-6 text-neutral-600">{schoolTrialConfirmedDateNote}</p>
        <p className="text-sm leading-6">
          ご希望の体験日は、次の決済画面で入力してください。
        </p>
      </fieldset>
      <fieldset className="grid gap-4">
        <legend className="mb-3 text-lg font-bold">02 / 学年ときっかけ</legend>
        <label className="grid gap-1 text-sm font-bold">
          お子様の学年
          <select
            className="min-h-12 border border-neutral-400 p-3 text-base font-normal"
            name="grade"
            required
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          >
            <option value="" disabled>
              選択してください
            </option>
            {schoolTrialGrades.map((g) => (
              <option key={g.code} value={g.code}>
                {g.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-bold">
          このスクールを知ったきっかけ
          <select
            className="min-h-12 border border-neutral-400 p-3 text-base font-normal"
            name="source"
            required
            value={source}
            onChange={(e) => setSource(e.target.value)}
          >
            <option value="" disabled>
              選択してください
            </option>
            {schoolTrialSources.map((s) => (
              <option key={s.code} value={s.code}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-bold">
          保護者メール
          <input
            className="min-h-12 border border-neutral-400 p-3 text-base font-normal"
            type="email"
            name="email"
            required
            maxLength={254}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <p className="text-xs leading-6 text-neutral-600">
          メールアドレスは決済画面に引き継がれます。受付確認の連絡に使います。
        </p>
      </fieldset>
      <fieldset className="grid gap-3">
        <legend className="mb-3 text-lg font-bold">03 / 確認してお支払いへ</legend>
        <p className="text-sm leading-6">
          体験料{schoolTrialFee.toLocaleString("ja-JP")}
          円は、体験後にご入会いただいた場合、入会金から差し引きます。
        </p>
        <p className="text-sm leading-6">
          次のStripe決済画面で、申込に必要な情報（お子様のお名前・ご希望の体験日など）を入力してお支払いください。
        </p>
        <StandardCancellationTerms />
        <p className="text-sm leading-6">
          <a className="underline" href="/ja/cancellation" target="_blank" rel="noopener noreferrer">
            返金条件
          </a>
          ・
          <a className="underline" href="/ja/policies" target="_blank" rel="noopener noreferrer">
            参加規約
          </a>
          ・
          <a className="underline" href="/ja/privacy" target="_blank" rel="noopener noreferrer">
            プライバシーポリシー
          </a>
          ・
          <a className="underline" href="/ja/legal" target="_blank" rel="noopener noreferrer">
            特商法表記
          </a>
          をご確認ください。
        </p>
        <label className="flex items-start gap-3 text-sm leading-6">
          <input className="mt-1 h-5 w-5 shrink-0" type="checkbox" name="accepted" value="yes" required />
          保護者または法定代理人として参加条件と個人情報の取扱いに同意します。
        </label>
        <div aria-live="polite" className="border-t border-neutral-300 pt-4">
          <p className="text-sm">お支払い総額（税込・選手1名）</p>
          <strong className="text-3xl">{schoolTrialFee.toLocaleString("ja-JP")}円</strong>
        </div>
        <button className="min-h-14 bg-[#A64A12] p-4 font-bold text-white" type="submit">
          Stripe決済へ進む →
        </button>
        <p className="text-xs leading-6">
          決済が完了した時点で体験申込が確定します。お支払い済みの方は再決済せずRBAへお問い合わせください。
        </p>
      </fieldset>
    </form>
  );
}
