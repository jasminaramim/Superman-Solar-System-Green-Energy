import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
} from '../data/siteData';

export default function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    category === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F26522]">নমুনা প্রজেক্ট গ্যালারি</p>
            <h2 className="solar-headline mt-2 font-display text-3xl font-bold text-[#0B2252] sm:text-4xl">
              সোলার ইনস্টলেশন ও ব্যাটারি সেটআপের ঝলক
            </h2>
            <p className="mt-3 text-base text-slate-600">
              ছাদের সোলার প্যানেল, হোম ও কমার্শিয়াল সিস্টেম এবং ব্যাটারি ব্যাংক সেটআপের বাস্তবসম্মত
              নমুনা চিত্র।
            </p>
          </div>

          <div
            role="tablist"
            aria-label="গ্যালারি ক্যাটাগরি"
            className="flex flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-[#F7F9FC] p-1"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#0B2252] text-white'
                      : 'text-slate-700 hover:bg-white hover:text-[#0B2252]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-xl bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] sm:rounded-2xl ${
                idx === 0 && category === 'all'
                  ? 'col-span-2 aspect-[16/9]'
                  : 'aspect-[4/3]'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071533]/88 via-[#071533]/20 to-transparent" />
              <div className="absolute top-2.5 right-2.5 hidden h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B2252] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:flex">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="absolute right-0 bottom-0 left-0 p-3 sm:p-5">
                <p className="hidden text-xs font-medium text-[#F9A825] sm:block">
                  {item.location}
                </p>
                <h3 className="font-display text-xs font-bold leading-snug text-white sm:mt-1 sm:text-lg">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071533]/92 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="গ্যালারি বন্ধ করুন"
            className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="আগের ছবি"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                  );
                }}
                className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="পরের ছবি"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
                }}
                className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl overflow-hidden rounded-2xl bg-[#0B2252] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-full object-contain bg-black"
            />
            <div className="p-5 text-white">
              <p className="text-xs text-[#F9A825]">
                {activeItem.categoryLabel} · {activeItem.location}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold">{activeItem.title}</h3>
              <p className="mt-1 text-sm text-slate-300">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
