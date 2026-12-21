import { useState } from 'react';
import { Check, Printer } from 'lucide-react';
import {
  ADOPTION_FEES,
  ADOPTION_STEPS,
  FEE_NOTES,
  TEMPORARY_HOUSING_NOTICE,
  VISIT_CHECKLIST,
} from '../content/fees';
import { SITE } from '../content/site';
import { usePageMeta } from '../hooks/usePageMeta';

export function AdoptionProcessPage() {
  usePageMeta({
    title: 'How Adoption Works & Fees — Casper Humane Society (Concept)',
    description:
      'Five-step in-person adoption process, printable Before you visit checklist, temporary housing notice, and complete adoption fee table.',
  });

  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl text-[#14231B]">
          How adoption works
        </h1>
        <p className="mt-3 text-[#3B4C43]">
          The shelter requires people to meet the animal first. Applications are completed on paper
          at 849 East E Street only — there is no online adoption application.
        </p>
      </header>

      {/* 5 steps */}
      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="font-display text-3xl text-[#14231B]">
          Five steps to adopt
        </h2>
        <ol className="mt-6 space-y-4">
          {ADOPTION_STEPS.map((item) => (
            <li
              key={item.step}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] flex gap-4 sm:gap-6 items-start"
            >
              <span className="w-10 h-10 rounded-full bg-[#0DC062] text-[#14231B] font-display font-bold text-lg flex items-center justify-center shrink-0 tabular-nums">
                {item.step}
              </span>
              <div>
                <h3 className="font-display text-2xl text-[#14231B]">{item.title}</h3>
                <p className="mt-1 text-[#3B4C43]">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Interactive printable checklist */}
      <section
        id="checklist"
        aria-labelledby="checklist-heading"
        className="print-checklist p-6 sm:p-8 rounded-3xl bg-[#DDF7E5] border border-[#B8DEC4]"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 id="checklist-heading" className="font-display text-3xl text-[#14231B]">
              Before you visit checklist
            </h2>
            <p className="mt-1 text-sm text-[#14231B]/90">
              Open {SITE.hoursShort} at {SITE.address}. Tick items off as you get ready.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold text-sm cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Print checklist</span>
          </button>
        </div>

        <ul className="mt-6 space-y-3">
          {VISIT_CHECKLIST.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={isChecked}
                  onClick={() => toggleItem(item.id)}
                  className="w-full min-h-[56px] p-4 rounded-2xl bg-[#FFFFFF] border border-[#B8DEC4] hover:border-[#0B6B3A] flex items-start gap-4 text-left cursor-pointer"
                >
                  <span
                    className={`mt-0.5 w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 ${
                      isChecked
                        ? 'bg-[#0B6B3A] border-[#0B6B3A] text-[#FFFFFF]'
                        : 'border-[#0B6B3A] bg-[#FFFFFF]'
                    }`}
                  >
                    {isChecked && <Check className="w-4 h-4" aria-hidden="true" />}
                  </span>
                  <div>
                    <span
                      className={`block font-bold ${
                        isChecked ? 'line-through text-[#3B4C43]' : 'text-[#14231B]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="block text-sm text-[#3B4C43] mt-0.5">{item.detail}</span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        <p className="mt-5 text-sm font-semibold text-[#14231B]">
          {checkedIds.length} of {VISIT_CHECKLIST.length} ready for your visit.
        </p>
      </section>

      {/* Clear temporary housing notice */}
      <section
        aria-labelledby="housing-notice-heading"
        className="p-6 rounded-2xl bg-[#FFFFFF] border-2 border-[#3F5BE0]"
      >
        <h2 id="housing-notice-heading" className="font-display text-2xl text-[#14231B]">
          Important housing notice
        </h2>
        <p className="mt-2 text-[#14231B]">{TEMPORARY_HOUSING_NOTICE}</p>
      </section>

      {/* Real HTML Fees Table */}
      <section aria-labelledby="fees-heading">
        <h2 id="fees-heading" className="font-display text-3xl text-[#14231B]">
          Adoption fees
        </h2>
        <p className="mt-2 text-[#3B4C43]">
          Fees are paid at pick-up once your paper application is approved.
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#D4DFD8] bg-[#FFFFFF]">
          <table className="w-full text-left border-collapse min-w-[520px]">
            <caption className="sr-only">
              Casper Humane Society adoption fees by animal type
            </caption>
            <thead className="bg-[#DDF7E5] text-[#14231B]">
              <tr>
                <th scope="col" className="py-3.5 px-5 font-display font-bold text-base">
                  Category
                </th>
                <th scope="col" className="py-3.5 px-5 font-display font-bold text-base">
                  Animal
                </th>
                <th scope="col" className="py-3.5 px-5 font-display font-bold text-base">
                  Fee
                </th>
                <th scope="col" className="py-3.5 px-5 font-display font-bold text-base">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EFE9] text-base">
              {ADOPTION_FEES.map((row) => (
                <tr key={row.animal} className="hover:bg-[#FBFAF6]">
                  <td className="py-3.5 px-5 text-[#3B4C43]">{row.category}</td>
                  <th scope="row" className="py-3.5 px-5 font-semibold text-[#14231B]">
                    {row.animal}
                  </th>
                  <td className="py-3.5 px-5 font-bold text-[#0B6B3A] tabular-nums">{row.fee}</td>
                  <td className="py-3.5 px-5 text-sm text-[#3B4C43]">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-5 space-y-2 text-sm text-[#3B4C43] list-disc pl-5">
          {FEE_NOTES.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
