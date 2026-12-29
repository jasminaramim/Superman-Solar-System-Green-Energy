import { ArrowRight, Calculator, Minus, Plus } from 'lucide-react';
import { useState } from 'react';

interface ApplianceControl {
  id: 'fan' | 'light' | 'tv' | 'fridge';
  label: string;
  watts: number;
  unit: string;
  max: number;
}

const APPLIANCES: ApplianceControl[] = [
  { id: 'fan', label: 'সিলিং / DC ফ্যান', watts: 65, unit: 'টি', max: 12 },
  { id: 'light', label: 'LED লাইট', watts: 15, unit: 'টি', max: 20 },
  { id: 'tv', label: 'টিভি ও ওয়াইফাই', watts: 85, unit: 'টি', max: 4 },
  { id: 'fridge', label: 'ফ্রিজ', watts: 180, unit: 'টি', max: 3 },
];

interface CalculatorStripProps {
  onRequestEstimate: (summary: string) => void;
}

function toBnDigits(value: number | string): string {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(value).replace(/\d/g, (d) => digits[Number(d)]);
}

export default function CalculatorStrip({ onRequestEstimate }: CalculatorStripProps) {
  const [counts, setCounts] = useState<Record<ApplianceControl['id'], number>>({
    fan: 3,
    light: 6,
    tv: 1,
    fridge: 0,
  });

  const totalLoad = APPLIANCES.reduce((sum, a) => sum + counts[a.id] * a.watts, 0);

  const recommendedPanel =
    totalLoad <= 180
      ? 200
      : totalLoad <= 400
        ? 550
        : totalLoad <= 750
          ? 1100
          : totalLoad <= 1200
            ? 1650
            : 2200;

  const recommendedSystem =
    totalLoad <= 200
      ? '১২V · ১০০Ah ব্যাটারি'
      : totalLoad <= 550
        ? '১২V · ২০০Ah ব্যাটারি + ১kVA'
        : totalLoad <= 1100
          ? '২৪V · ২×১৫০Ah ব্যাটারি + ২kW'
          : '২৪V/৪৮V · হাইব্রিড ইনভার্টার ৩kW+';

  const updateCount = (id: ApplianceControl['id'], delta: number, max: number) => {
    setCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(max, prev[id] + delta)),
    }));
  };

  return (
    <section className="border-y border-slate-200 bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1F8A36] sm:text-sm">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>দ্রুত লোড হিসাব (নমুনা অনুমান)</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0B2252] sm:text-3xl">
              আপনার বাসার জন্য কত ওয়াটের সোলার প্রয়োজন?
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2">
              {APPLIANCES.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F7F9FC] px-3.5 py-3 sm:px-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#0B2252]">{item.label}</p>
                    <p className="text-xs text-slate-500">
                      প্রতিটি প্রায় {toBnDigits(item.watts)}W
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateCount(item.id, -1, item.max)}
                      aria-label={`${item.label} কমান`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B2252] transition-colors hover:border-[#0B2252]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-7 text-center font-display text-base font-bold tabular-nums text-[#0B2252]">
                      {toBnDigits(counts[item.id])}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCount(item.id, 1, item.max)}
                      aria-label={`${item.label} বাড়ান`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B2252] transition-colors hover:border-[#0B2252]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B2252] p-5 text-white sm:p-8 lg:col-span-5">
            <p className="text-xs font-medium text-[#F9A825]">আনুমানিক পরামর্শ (ডেমো হিসাব)</p>
            <div className="mt-4 grid grid-cols-2 gap-4 border-b border-white/15 pb-5">
              <div>
                <p className="text-xs text-slate-300">আনুমানিক মোট লোড</p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
                  {toBnDigits(totalLoad)} W
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-300">সুপারিশকৃত প্যানেল</p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#F9A825] sm:text-3xl">
                  {toBnDigits(recommendedPanel)} W
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-200">
              উপযুক্ত সেটআপ: <strong className="font-semibold text-white">{recommendedSystem}</strong>
            </p>

            <a
              href="#contact"
              onClick={() =>
                onRequestEstimate(
                  `আনুমানিক লোড: ${totalLoad}W (ফ্যান: ${counts.fan}, লাইট: ${counts.light}, টিভি/ওয়াইফাই: ${counts.tv}, ফ্রিজ: ${counts.fridge})। সুপারিশকৃত প্যানেল: ${recommendedPanel}W। সঠিক প্যাকেজ ও মূল্য জানতে চাই।`
                )
              }
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#F26522] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D95212]"
            >
              <span>এই হিসাবের সঠিক কোটেশন নিন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
