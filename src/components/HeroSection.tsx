import { ArrowRight, Pause, PhoneCall, Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ASSETS, BRAND, VIDEOS } from '../data/siteData';

const HERO_METRICS = [
  { value: '২৫ বছর', label: 'প্যানেল পারফরম্যান্স লাইফ (মানদণ্ড)' },
  { value: '৫–১২ বছর', label: 'ব্যাটারি লাইফ (টিউবুলার / LiFePO4)' },
  { value: 'রাজবাড়ি ৭৭০০', label: 'স্থানীয় সাইট সার্ভে ও সাপোর্ট' },
  { value: '১০০%', label: 'পরিবেশবান্ধব সৌর বিদ্যুৎ' },
];

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [showModalVideo, setShowModalVideo] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (!showModalVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowModalVideo(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showModalVideo]);

  const toggleAmbientVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setPaused(false);
    } else {
      videoRef.current.pause();
      setPaused(true);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#071533] text-white"
    >
      <div className="relative flex min-h-[540px] flex-col justify-between sm:min-h-[600px] lg:min-h-[680px]">
        {/* Looping Ambient Hero Solar Video */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={ASSETS.heroRooftop}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src={BRAND.heroVideo} type="video/mp4" />
        </video>

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071533]/92 via-[#0B2252]/76 to-[#071533]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071533] via-transparent to-[#071533]/40"
        />

        {/* Subtle animated solar energy orbital ring */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 420"
          className="pointer-events-none absolute -top-24 -right-24 hidden h-[440px] w-[440px] opacity-20 lg:block animate-solar-orbit"
        >
          <circle
            cx="210"
            cy="210"
            r="165"
            fill="none"
            stroke="#F9A825"
            strokeWidth="1.2"
            strokeDasharray="8 14"
          />
          <circle
            cx="210"
            cy="210"
            r="120"
            fill="none"
            stroke="#F26522"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <circle cx="210" cy="45" r="5" fill="#F9A825" />
          <circle cx="375" cy="210" r="4" fill="#F26522" />
        </svg>

        {/* Ambient Video Pause/Play Control */}
        <button
          type="button"
          onClick={toggleAmbientVideo}
          aria-label={paused ? 'ব্যাকগ্রাউন্ড ভিডিও চালান' : 'ব্যাকগ্রাউন্ড ভিডিও থামান'}
          className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-[#071533]/70 px-3 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#071533]/90 sm:top-6 sm:right-6 sm:h-10 sm:px-3.5 sm:text-xs"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span>ভিডিও চালান</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span>বিরতি</span>
            </>
          )}
        </button>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-16 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-8 lg:pb-16">
          <div className="max-w-3xl animate-solar-fade-up">
            <p className="mb-3 text-xs font-medium tracking-wide text-[#F9A825] sm:mb-4 sm:text-sm">
              {BRAND.taglineBn}
            </p>

            <h1 className="solar-headline font-display text-[clamp(1.95rem,4.4vw,3.85rem)] font-bold leading-[1.2] text-white">
              সূর্যের শক্তিতে আলোকিত হোক আপনার ভবিষ্যৎ
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-slate-200 sm:mt-5 sm:text-lg">
              আধুনিক সোলার প্যানেল, HAMKO ও টিউবুলার ব্যাটারি এবং ৩২৭০০ LiFePO4 লিথিয়াম
              সলিউশনের মাধ্যমে নিশ্চিত করুন নিরবচ্ছিন্ন বিদ্যুৎ ও সাশ্রয়ী জ্বালানি।
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#services"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F26522] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-lg shadow-[#F26522]/25 transition-colors duration-200 hover:bg-[#D95212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
              >
                <span>আমাদের সার্ভিস দেখুন</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <a
                  href="#contact"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:min-h-12 sm:flex-initial sm:px-5 sm:py-3 sm:text-base"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>যোগাযোগ করুন</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowModalVideo(true)}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-white/5 px-3 py-2.5 text-xs font-semibold whitespace-nowrap text-[#F9A825] transition-colors hover:bg-white/15 hover:text-white sm:min-h-12 sm:flex-initial sm:bg-transparent sm:px-4 sm:py-3 sm:text-base"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 sm:h-8 sm:w-8">
                    <Play className="ml-0.5 h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  </span>
                  <span>ভিডিও দেখুন</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-white/15 bg-[#071533]/85 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
            {HERO_METRICS.map((item, idx) => (
              <div
                key={item.label}
                className={`px-4 py-4 sm:px-6 sm:py-5 lg:px-8 ${
                  idx % 2 === 1 ? 'border-l border-white/10' : ''
                } ${idx >= 2 ? 'border-t border-white/10 lg:border-t-0 lg:border-l' : ''}`}
              >
                <p className="font-display text-lg font-bold tabular-nums text-white sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-300 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Video Modal triggered from Hero */}
      {showModalVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="সোলার পরিচিতি ভিডিও"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071533]/92 p-4 backdrop-blur-sm"
          onClick={() => setShowModalVideo(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#0B2252] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <p className="font-display text-base font-bold text-white">
                {VIDEOS[0].title}
              </p>
              <button
                type="button"
                onClick={() => setShowModalVideo(false)}
                aria-label="ভিডিও বন্ধ করুন"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${VIDEOS[0].youtubeId}?autoplay=1&rel=0`}
                title={VIDEOS[0].title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
