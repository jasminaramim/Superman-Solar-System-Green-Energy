import { ArrowUpRight, CheckCircle2, Info, MessageCircle, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  PRODUCT_CATEGORIES,
  ProductCategory,
  ProductItem,
  PRODUCTS,
} from '../data/siteData';

interface ProductsSectionProps {
  onSelectInquiry: (topic: string) => void;
}

export default function ProductsSection({ onSelectInquiry }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct]);

  const filtered =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="bg-[#F7F9FC] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F26522]">আমাদের পণ্য সম্ভার</p>
            <h2 className="solar-headline mt-2 font-display text-3xl font-bold text-[#0B2252] sm:text-4xl">
              মানসম্মত সোলার প্যানেল, ব্যাটারি ও ইনভার্টার
            </h2>
            <p className="mt-3 text-base text-slate-600">
              নিচের সকল মূল্য কেবলমাত্র প্রাথমিক ধারণার জন্য নমুনা হিসেবে দেওয়া হয়েছে। বর্তমান বাজারদর ও
              প্যাকেজ অফার জানতে সরাসরি যোগাযোগ করুন।
            </p>
          </div>

          <div
            role="tablist"
            aria-label="পণ্য ক্যাটাগরি"
            className="flex flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1"
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-10 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#0B2252] text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B2252]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {filtered.map((product) => {
            const waHref = buildWhatsAppUrl(
              `আসসালামু আলাইকুম, আমি "${product.nameBn}" (${product.nameEn}) পণ্যটির দাম ও বিস্তারিত জানতে চাই।`
            );
            const hasFailed = failedImages[product.id];

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B2252]/30 hover:shadow-lg sm:rounded-2xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  {hasFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B2252]/10 to-[#F26522]/10 p-4 text-center sm:p-6">
                      <Sun className="h-8 w-8 text-[#0B2252] sm:h-10 sm:w-10" aria-hidden="true" />
                      <p className="mt-2 font-display text-xs font-semibold text-[#0B2252] sm:text-base">
                        {product.nameBn}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={product.image}
                      alt={product.nameBn}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-5 lg:p-6">
                  <p className="line-clamp-1 text-[10px] font-medium text-slate-500 sm:text-xs">
                    <span className="hidden sm:inline">{product.nameEn}</span>
                    <span aria-hidden="true" className="mx-1.5 hidden sm:inline">
                      ·
                    </span>
                    <span className="text-[#1F8A36]">{product.unitNote}</span>
                  </p>

                  <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold leading-snug text-[#0B2252] sm:mt-1.5 sm:text-lg lg:text-xl">
                    {product.nameBn}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 flex-1 text-[11px] leading-relaxed text-slate-600 sm:mt-2 sm:line-clamp-none sm:text-sm">
                    {product.shortDesc}
                  </p>

                  <div className="mt-3 flex items-baseline justify-between border-t border-slate-100 pt-2.5 sm:mt-5 sm:pt-4">
                    <div>
                      <span className="font-display text-base font-bold tabular-nums text-[#F26522] sm:text-2xl">
                        {product.samplePrice}
                      </span>
                      <span className="ml-1 text-[10px] text-slate-500 sm:ml-2 sm:text-xs">
                        (নমুনা)
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:mt-4 sm:grid-cols-2 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="inline-flex min-h-9 items-center justify-center gap-1 rounded-lg border border-[#0B2252]/20 bg-white px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-[#0B2252] transition-colors hover:border-[#0B2252] hover:bg-[#0B2252]/5 sm:min-h-11 sm:gap-1.5 sm:px-3 sm:py-2 sm:text-sm"
                    >
                      <Info className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                      <span>বিস্তারিত</span>
                    </button>

                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center justify-center gap-1 rounded-lg bg-[#1F8A36] px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#166B28] sm:min-h-11 sm:gap-1.5 sm:px-3 sm:py-2 sm:text-sm"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Specification Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071533]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="বন্ধ করুন"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#0B2252] shadow-md transition-colors hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.nameBn}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-slate-500">
                {selectedProduct.nameEn} · {selectedProduct.unitNote}
              </p>
              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                <h3
                  id="product-modal-title"
                  className="font-display text-2xl font-bold text-[#0B2252]"
                >
                  {selectedProduct.nameBn}
                </h3>
                <p className="font-display text-2xl font-bold tabular-nums text-[#F26522]">
                  {selectedProduct.samplePrice}
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {selectedProduct.shortDesc}
              </p>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <h4 className="font-display text-base font-semibold text-[#0B2252]">
                  কারিগরি তথ্য (নমুনা স্পেসিফিকেশন)
                </h4>
                <dl className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
                  {selectedProduct.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                    >
                      <dt className="text-slate-600">{spec.label}</dt>
                      <dd className="font-semibold tabular-nums text-[#0B2252]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div className="rounded-xl bg-[#F7F9FC] p-4">
                  <p className="flex items-center gap-1.5 font-semibold text-[#0B2252]">
                    <CheckCircle2 className="h-4 w-4 text-[#1F8A36]" aria-hidden="true" />
                    উপযুক্ত ব্যবহার
                  </p>
                  <p className="mt-1 text-slate-600">{selectedProduct.suitableFor}</p>
                </div>
                <div className="rounded-xl bg-[#F7F9FC] p-4">
                  <p className="flex items-center gap-1.5 font-semibold text-[#0B2252]">
                    <Sun className="h-4 w-4 text-[#F26522]" aria-hidden="true" />
                    ওয়ারেন্টি ধারণা
                  </p>
                  <p className="mt-1 text-slate-600">{selectedProduct.warranty}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `আসসালামু আলাইকুম, আমি "${selectedProduct.nameBn}" (${selectedProduct.nameEn}) অর্ডার বা বর্তমান মূল্য জানতে চাই।`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#1F8A36] px-5 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#166B28]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp-এ জিজ্ঞাসা করুন</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => {
                    onSelectInquiry(
                      selectedProduct.category === 'lithium'
                        ? 'LiFePO4 ৩২৭০০ লিথিয়াম ব্যাটারি / সেল'
                        : selectedProduct.category === 'battery'
                          ? 'সোলার ব্যাটারি (HAMKO / টিউবুলার)'
                          : selectedProduct.category === 'inverter'
                            ? 'IPS ও হাইব্রিড ইনভার্টার সেটআপ'
                            : 'সোলার প্যানেল ক্রয় ও ইনস্টলেশন'
                    );
                    setSelectedProduct(null);
                  }}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B2252] px-5 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#123375]"
                >
                  <span>কোটেশন ফর্ম পূরণ করুন</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
