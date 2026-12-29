import { ExternalLink, Play } from 'lucide-react';
import { useState } from 'react';
import { VIDEOS } from '../data/siteData';
import SolarDiagram from './SolarDiagram';

export default function VideoSection() {
  const [activeId, setActiveId] = useState(VIDEOS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeVideo = VIDEOS.find((v) => v.id === activeId) ?? VIDEOS[0];

  const handleSelectVideo = (id: string) => {
    setActiveId(id);
    setIsPlaying(true);
  };

  return (
    <section
      id="videos"
      className="relative overflow-hidden bg-[#071533] py-14 text-white sm:py-20 lg:py-28"
    >
      {/* Soft solar radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[#F26522]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F9A825]">শিক্ষামূলক ভিডিও গাইড</p>
            <h2 className="solar-headline mt-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-[2.6rem]">
              সোলার ব্যাটারি ও ইনস্টলেশন সম্পর্কে জানুন
            </h2>
            <p className="mt-3 text-base text-slate-300">
              সোলার প্যানেল থেকে ব্যাটারি চার্জিং, ইনভার্টার সংযোগ ও সৌর বিদ্যুতের কার্যপ্রণালী
              বড় স্ক্রিনে স্পষ্টভাবে দেখুন।
            </p>
          </div>

          <a
            href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:border-[#F9A825] hover:bg-white/15 sm:text-sm md:self-auto"
          >
            <span>YouTube-এ সম্পূর্ণ দেখুন</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Full-Width Cinema Video Stage */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl shadow-black/40">
          <div className="relative aspect-video w-full lg:aspect-[16/8.2]">
            {isPlaying ? (
              <iframe
                key={activeVideo.youtubeId}
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="group relative h-full w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
                aria-label={`${activeVideo.title} ভিডিও চালান`}
              >
                <img
                  src={`https://i.ytimg.com/vi/${activeVideo.youtubeId}/maxresdefault.jpg`}
                  onError={(e) => {
                    e.currentTarget.src = `https://i.ytimg.com/vi/${activeVideo.youtubeId}/hqdefault.jpg`;
                  }}
                  alt={activeVideo.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071533]/92 via-[#071533]/35 to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F26522] text-white shadow-2xl shadow-[#F26522]/40 ring-4 ring-white/15 transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20 sm:ring-8 lg:h-24 lg:w-24">
                    <Play className="ml-0.5 h-6 w-6 fill-current sm:ml-1 sm:h-9 sm:w-9 lg:h-10 lg:w-10" />
                  </span>
                </div>

                <div className="absolute right-0 bottom-0 left-0 p-4 sm:p-8 lg:p-10">
                  <p className="text-[11px] font-medium text-[#F9A825] sm:text-sm">
                    {activeVideo.topic} · {activeVideo.source} · {activeVideo.duration}
                  </p>
                  <h3 className="mt-1 max-w-3xl font-display text-base font-bold leading-snug text-white sm:mt-1.5 sm:text-3xl lg:text-4xl">
                    {activeVideo.title}
                  </h3>
                  <p className="mt-2 hidden max-w-2xl text-sm text-slate-200 sm:block sm:text-base">
                    {activeVideo.description}
                  </p>
                </div>
              </button>
            )}
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 bg-[#0B2252] px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="min-w-0">
              <p className="font-display text-base font-bold text-white sm:text-lg">
                {activeVideo.title}
              </p>
              <p className="text-xs text-slate-300 sm:text-sm">
                {activeVideo.topic} · {activeVideo.source} · {activeVideo.duration}
              </p>
            </div>
            <p className="text-xs text-[#F9A825]">
              {isPlaying ? 'ভিডিও চলছে' : 'প্লে বাটনে ক্লিক করে দেখুন'}
            </p>
          </div>
        </div>

        {/* 4-Column Horizontal Video Selector Strip (2x2 on mobile) */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
          {VIDEOS.map((video) => {
            const selected = video.id === activeVideo.id;
            return (
              <button
                key={video.id}
                type="button"
                onClick={() => handleSelectVideo(video.id)}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 sm:rounded-2xl ${
                  selected
                    ? 'border-[#F26522] bg-[#0B2252] shadow-lg shadow-[#F26522]/15'
                    : 'border-white/12 bg-white/5 hover:border-white/30 hover:bg-white/10'
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                  <img
                    src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={video.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute inset-0 flex items-center justify-center transition-colors ${
                      selected
                        ? 'bg-[#F26522]/35'
                        : 'bg-[#071533]/40 group-hover:bg-[#071533]/20'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full sm:h-11 sm:w-11 ${
                        selected ? 'bg-[#F26522] text-white' : 'bg-white/90 text-[#0B2252]'
                      }`}
                    >
                      <Play className="ml-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" />
                    </span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <p className="text-[11px] font-medium text-[#F9A825] sm:text-xs">
                    {video.duration}
                  </p>
                  <h4 className="mt-1 line-clamp-2 font-display text-xs font-bold leading-snug text-white sm:text-base">
                    {video.title}
                  </h4>
                  <p className="mt-1 text-[11px] text-slate-300 sm:mt-1.5 sm:text-xs">
                    {video.source}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Solar Flow Diagram */}
        <div className="mt-10">
          <SolarDiagram />
        </div>
      </div>
    </section>
  );
}
