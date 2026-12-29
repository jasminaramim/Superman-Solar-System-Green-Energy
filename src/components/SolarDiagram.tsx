import { BatteryCharging, Cpu, Home, Sun, Zap } from 'lucide-react';

const STEPS = [
  {
    label: 'সূর্যের আলো',
    sub: 'সৌর শক্তি সংগ্রহ',
    icon: Sun,
    color: 'text-[#F26522] bg-[#F26522]/10',
  },
  {
    label: 'সোলার প্যানেল',
    sub: 'DC বিদ্যুৎ উৎপাদন',
    icon: Zap,
    color: 'text-[#0B2252] bg-[#0B2252]/10',
  },
  {
    label: 'MPPT কন্ট্রোলার',
    sub: 'ভোল্টেজ নিয়ন্ত্রণ',
    icon: Cpu,
    color: 'text-[#1F8A36] bg-[#1F8A36]/10',
  },
  {
    label: 'সোলার ব্যাটারি',
    sub: 'বিদ্যুৎ সংরক্ষণ',
    icon: BatteryCharging,
    color: 'text-[#0B2252] bg-[#0B2252]/10',
  },
  {
    label: 'ইনভার্টার ও লোড',
    sub: 'AC বিদ্যুৎ সরবরাহ',
    icon: Home,
    color: 'text-[#F26522] bg-[#F26522]/10',
  },
];

export default function SolarDiagram() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#0B2252]">
            সোলার প্যানেল থেকে ব্যাটারি ও বাসায় বিদ্যুৎ প্রবাহ
          </h3>
          <p className="text-sm text-slate-600">
            প্যানেল → চার্জ কন্ট্রোলার → ব্যাটারি → ইনভার্টার → আপনার বাসা বা অফিস
          </p>
        </div>
        <span className="text-xs font-medium text-[#1F8A36]">নিরবচ্ছিন্ন সৌর চক্র</span>
      </div>

      <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-5 sm:gap-2">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-7 right-10 left-10 hidden h-2 w-[calc(100%-5rem)] sm:block"
          preserveAspectRatio="none"
          viewBox="0 0 400 8"
        >
          <line
            x1="0"
            y1="4"
            x2="400"
            y2="4"
            stroke="#E2E8F0"
            strokeWidth="2"
          />
          <line
            x1="0"
            y1="4"
            x2="400"
            y2="4"
            stroke="#F26522"
            strokeWidth="2.5"
            strokeDasharray="10 14"
            className="animate-energy-flow"
          />
        </svg>

        {STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <div
              key={step.label}
              className="relative z-10 flex items-center gap-3.5 sm:flex-col sm:items-center sm:gap-2.5 sm:text-center"
            >
              <div className="relative flex flex-col items-center">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white shadow-sm ring-1 ring-slate-200/80 sm:h-14 sm:w-14 ${step.color}`}
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-12 h-4 w-0.5 bg-[#F26522]/40 sm:hidden"
                  />
                )}
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-[#0B2252]">
                  {step.label}
                </p>
                <p className="text-xs text-slate-500">{step.sub}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
