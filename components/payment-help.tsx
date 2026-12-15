import {
  paymentDesk, paymentHelpCopy, paymentHelpHref, journeyCopy, getPaymentJourney,
  type HelpLocale, type HelpProgramme,
} from "@/lib/payment-help";

export function PaymentHelp({ locale = "ja", programme }: {
  locale?: HelpLocale;
  programme?: HelpProgramme;
}) {
  const copy = paymentHelpCopy[locale];
  return (
    <div className="my-4 text-left text-sm leading-6" data-payment-help={programme ?? "directory"}>
      <p>{copy.prompt}</p>
      <p className="font-semibold">{copy.note}</p>
      <div className="my-3 divide-y divide-slate-300 rounded-lg border border-slate-300 bg-white px-4 text-[#121110]">
        {copy.issues.map(([label, detail], index) => (
          <details key={label}>
            <summary className="cursor-pointer py-3 font-semibold">{label}</summary>
            <p>{detail}</p>
            <a className="inline-block py-3 font-bold underline" href={paymentHelpHref(locale, index, programme)}>
              {copy.email} →
            </a>
          </details>
        ))}
      </div>
      <p className="break-all font-medium">{paymentDesk}</p>
    </div>
  );
}

export function RegistrationJourney({locale = "ja", programme}: {locale?: HelpLocale; programme?: HelpProgramme}) {
  const c = journeyCopy[locale];
  return <section aria-label={c.title} data-registration-journey={programme ?? "directory"} className="my-4 rounded-lg border border-slate-300 bg-white p-4 text-[#121110]">
    <h3 className="font-bold">{c.title}</h3>
    <ol className="mt-3 grid gap-2 sm:grid-cols-3">{c.steps.map((step, i) => <li key={step} className="flex gap-2 text-sm leading-6"><span aria-hidden="true" className="shrink-0 font-bold">{i+1}.</span><span>{step}</span></li>)}</ol>
    {programme && <p className="mt-3 text-sm leading-6">{getPaymentJourney(programme, locale)}</p>}
    {!programme && <p className="mt-3 text-sm leading-6">{c.restricted}</p>}
  </section>;
}

export function EventPaymentHelp({programme}: {programme: HelpProgramme}) {
  return (
    <><RegistrationJourney programme={programme}/><details className="my-4 rounded-lg border border-slate-300 bg-white px-4 text-left text-[#121110]">
      <summary className="cursor-pointer py-3 font-bold">{paymentHelpCopy.ja.title}</summary>
      <p>すでにお申し込みの場合は、再登録・再決済をせずにお問い合わせください。ご兄弟で参加される場合は、選手ごとの申込番号・日程・金額をご確認ください。</p>
      <PaymentHelp programme={programme} />
    </details></>
  );
}
