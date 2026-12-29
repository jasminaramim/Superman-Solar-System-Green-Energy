/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ArrowRight,
  BatteryCharging,
  Building2,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Home,
  MessageCircle,
  Phone,
  PiggyBank,
  Quote,
  ShieldCheck,
  Star,
  Sun,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import CalculatorStrip from './components/CalculatorStrip';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProductsSection from './components/ProductsSection';
import VideoSection from './components/VideoSection';
import {
  ASSETS,
  BRAND,
  buildWhatsAppUrl,
  FAQS,
  SERVICES,
  ServiceItem,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from './data/siteData';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'h-5 w-5';
  switch (name) {
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={cls} aria-hidden="true" />;
    case 'home':
      return <Home className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

function WhyIcon({ name }: { name: (typeof WHY_CHOOSE_US)[number]['iconName'] }) {
  const cls = 'h-5 w-5';
  switch (name) {
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'piggy':
      return <PiggyBank className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
  }
}

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);
  const [inquiryType, setInquiryType] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setShowLoader(false), 620);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSelectService = (title: string) => {
    const mapping: Record<string, string> = {
      'সোলার প্যানেল ইনস্টলেশন': 'সোলার প্যানেল ক্রয় ও ইনস্টলেশন',
      'সোলার ব্যাটারি ও LiFePO4 সলিউশন': 'সোলার ব্যাটারি (HAMKO / টিউবুলার)',
      'হোম সোলার সিস্টেম': 'হোম সোলার সিস্টেম',
      'কমার্শিয়াল সোলার সিস্টেম': 'কমার্শিয়াল সোলার সিস্টেম',
      'IPS ও ইনভার্টার সলিউশন': 'IPS ও হাইব্রিড ইনভার্টার সেটআপ',
      'সোলার সিস্টেম মেইনটেন্যান্স': 'সোলার সিস্টেম মেইনটেন্যান্স / সার্ভিসিং',
    };
    setInquiryType(mapping[title] ?? title);
  };

  return (
    <div className="min-h-screen bg-white text-[#10213A]">
      {/* Brief Branded Loading Screen */}
      {showLoader && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-opacity duration-300"
        >
          <img
            src={BRAND.logoRound}
            alt={BRAND.name}
            className="h-24 w-24 rounded-full object-contain shadow-sm"
          />
          <div className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-[#0B2252] via-[#F26522] to-[#1F8A36]" />
          </div>
          <p className="mt-3 font-display text-sm font-semibold text-[#0B2252]">
            {BRAND.taglineBn}
          </p>
        </div>
      )}

      <Navbar />

      <main>
        <HeroSection />

        {/* About Us — Asymmetric Editorial Split with Inset Visual */}
        <section id="about" className="relative overflow-hidden bg-white py-14 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="relative lg:col-span-6">
                <div className="overflow-hidden rounded-3xl bg-slate-100 shadow-xl shadow-[#0B2252]/10">
                  <img
                    src={ASSETS.technicianInstall}
                    alt="সোলার প্যানেল ইনস্টলেশন ও রক্ষণাবেক্ষণে অভিজ্ঞ টিম"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                {/* Secondary overlapping editorial detail frame */}
                <div className="mt-4 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:absolute sm:-right-6 sm:-bottom-8 sm:mt-0 sm:max-w-xs">
                  <img
                    src={ASSETS.hamkoPowerHouse}
                    alt="HAMKO Power House Solar Battery"
                    referrerPolicy="no-referrer"
                    className="h-16 w-20 shrink-0 rounded-xl object-cover bg-slate-50"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-[#0B2252]">
                      রাজবাড়ি ৭৭০০ · বাংলাদেশ
                    </p>
                    <p className="text-xs text-slate-600">
                      হোম সোলার, HAMKO ও ৩২৭০০ LiFePO4 ব্যাটারি সরবরাহ
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-4">
                <p className="text-sm font-semibold text-[#F26522]">আমাদের সম্পর্কে</p>
                <h2 className="solar-headline mt-2 font-display text-3xl font-bold leading-tight text-[#0B2252] sm:text-4xl">
                  নিরবচ্ছিন্ন ও পরিবেশবান্ধব সৌর বিদ্যুতের বিশ্বস্ত ঠিকানা
                </h2>

                <p className="mt-5 text-base leading-[1.85] text-slate-700">
                  Superman Solar System Green Energy একটি আধুনিক সৌর বিদ্যুৎ সলিউশন প্রতিষ্ঠান।
                  আমরা বাসা-বাড়ি, ব্যবসা প্রতিষ্ঠান এবং বিভিন্ন প্রতিষ্ঠানের জন্য আধুনিক সোলার প্যানেল,
                  সোলার ব্যাটারি ও বিদ্যুৎ সমাধান প্রদানের লক্ষ্যে কাজ করছি। আমাদের লক্ষ্য পরিবেশবান্ধব ও
                  সাশ্রয়ী বিদ্যুৎ ব্যবস্থাকে সবার কাছে পৌঁছে দেওয়া।
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-200 pt-7 sm:grid-cols-2">
                  <div>
                    <p className="font-display text-2xl font-bold text-[#1F8A36]">সবুজ শক্তি</p>
                    <p className="mt-1 text-sm text-slate-600">
                      শব্দদূষণ ও জীবাশ্ম জ্বালানি ছাড়াই নির্মল ও নিরাপদ বিদ্যুৎ ব্যবহার।
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-[#F26522]">সঠিক পরামর্শ</p>
                    <p className="mt-1 text-sm text-slate-600">
                      প্রতিটি বাসা ও প্রতিষ্ঠানের লোড যাচাই করে উপযুক্ত সিস্টেম নির্বাচন।
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#products"
                    className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#0B2252] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123375]"
                  >
                    <span>পণ্য ও ব্যাটারি দেখুন</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <span className="text-xs font-medium text-slate-500">{BRAND.taglineEn}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section — 2 Cards Per Row on Mobile, Asymmetric Bento Grid on Desktop */}
        <section id="services" className="border-t border-slate-100 bg-[#F7F9FC] py-14 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#F26522] sm:text-sm">আমাদের সার্ভিসসমূহ</p>
                <h2 className="solar-headline mt-1.5 font-display text-2xl font-bold text-[#0B2252] sm:mt-2 sm:text-4xl">
                  পরিকল্পনা থেকে ইনস্টলেশন ও মেইনটেন্যান্স — সব সেবা এক জায়গায়
                </h2>
              </div>
              <p className="max-w-sm text-xs text-slate-600 sm:text-sm">
                আবাসিক ও বাণিজ্যিক প্রতিষ্ঠানের জন্য কাস্টমাইজড সোলার প্যানেল, ব্যাটারি ও ইনভার্টার সেবা।
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:mt-12 lg:grid-cols-12 lg:gap-6">
              {SERVICES.map((service, idx) => {
                // Desktop bento spans preserve unique asymmetric layout on lg+
                const bentoSpan =
                  idx === 0
                    ? 'lg:col-span-7'
                    : idx === 1
                      ? 'lg:col-span-5'
                      : idx === 2
                        ? 'lg:col-span-4'
                        : idx === 3
                          ? 'lg:col-span-8'
                          : 'lg:col-span-6';

                const isDarkFeature = idx === 0 || idx === 3;
                const cardImage = idx === 1 ? ASSETS.lifepo4Cell : service.image;

                if (isDarkFeature) {
                  return (
                    <article
                      key={service.id}
                      className={`group relative flex min-h-[210px] flex-col justify-end overflow-hidden rounded-2xl bg-[#071533] sm:min-h-[280px] sm:rounded-3xl ${
                        idx === 0 ? 'lg:min-h-[340px]' : 'lg:min-h-[280px]'
                      } ${bentoSpan}`}
                    >
                      <img
                        src={cardImage}
                        alt={service.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className={`absolute inset-0 ${
                          idx === 3
                            ? 'bg-gradient-to-t from-[#071533]/95 via-[#0B2252]/75 to-transparent lg:bg-gradient-to-r lg:from-[#071533]/92 lg:via-[#0B2252]/75 lg:to-transparent'
                            : 'bg-gradient-to-t from-[#071533]/95 via-[#071533]/55 to-transparent'
                        }`}
                      />
                      <div className="relative z-10 p-3.5 sm:p-6 lg:max-w-xl lg:p-9">
                        <p className="text-[11px] font-medium text-[#F9A825] sm:text-xs">
                          {service.number}. <span className="hidden sm:inline">{service.highlight}</span>
                        </p>
                        <h3 className="mt-1 font-display text-sm font-bold leading-snug text-white sm:mt-2 sm:text-2xl lg:text-3xl">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-slate-200 sm:mt-2.5 sm:line-clamp-none sm:text-sm lg:text-base">
                          {service.description}
                        </p>
                        <a
                          href="#contact"
                          onClick={() => handleSelectService(service.title)}
                          className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold whitespace-nowrap text-[#F9A825] transition-colors hover:text-white sm:mt-4 sm:gap-2 sm:text-sm"
                        >
                          <span>পরামর্শ নিন</span>
                          <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                }

                // Side-by-side layout on sm+ for cards 05 & 06, uniform vertical 2-col on mobile
                const isHorizontalDesktop = idx >= 4;

                return (
                  <article
                    key={service.id}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white sm:rounded-3xl ${
                      isHorizontalDesktop ? 'sm:flex-row' : ''
                    } ${bentoSpan}`}
                  >
                    {idx !== 2 && (
                      <div
                        className={`relative h-28 shrink-0 overflow-hidden bg-slate-100 ${
                          isHorizontalDesktop ? 'sm:h-auto sm:w-44 lg:w-52' : 'sm:h-44 lg:h-52'
                        }`}
                      >
                        <img
                          src={cardImage}
                          alt={service.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {idx === 1 && (
                          <div className="absolute top-2.5 left-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#1F8A36] shadow-md sm:top-4 sm:left-4 sm:h-10 sm:w-10 sm:rounded-xl">
                            <ServiceIcon name={service.iconName} />
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-3.5 sm:p-6 lg:p-7">
                      {(idx === 2 || isHorizontalDesktop) && (
                        <div
                          className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl sm:mb-4 sm:h-11 sm:w-11 ${
                            idx === 2
                              ? 'bg-[#F26522]/10 text-[#F26522]'
                              : 'bg-[#0B2252]/10 text-[#0B2252]'
                          }`}
                        >
                          <ServiceIcon name={service.iconName} />
                        </div>
                      )}
                      <p className="text-[11px] font-medium text-slate-500 sm:text-xs">
                        {service.number}. <span className="hidden sm:inline">{service.highlight}</span>
                      </p>
                      <h3 className="mt-1 font-display text-sm font-bold leading-snug text-[#0B2252] sm:mt-1.5 sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 flex-1 text-[11px] leading-relaxed text-slate-600 sm:mt-2 sm:line-clamp-none sm:text-sm">
                        {service.description}
                      </p>
                      <a
                        href="#contact"
                        onClick={() => handleSelectService(service.title)}
                        className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold whitespace-nowrap text-[#F26522] hover:text-[#D95212] sm:mt-4 sm:gap-1.5 sm:text-sm"
                      >
                        <span>পরামর্শ নিন</span>
                        <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Products Showcase */}
        <ProductsSection onSelectInquiry={(type) => setInquiryType(type)} />

        {/* Interactive Load & Panel Estimator */}
        <CalculatorStrip
          onRequestEstimate={(summary) => {
            setInquiryType('হোম সোলার সিস্টেম');
            setInquiryMessage(summary);
          }}
        />

        {/* Video Education Section (Full-Width Dark Cinema Stage) */}
        <VideoSection />

        {/* Why Choose Us — Editorial Numbered Split on Deep Navy */}
        <section className="bg-[#0B2252] py-14 text-white sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
                <p className="text-sm font-semibold text-[#F9A825]">কেন আমাদের বেছে নেবেন?</p>
                <h2 className="solar-headline mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                  মানসম্মত পণ্য, নিখুঁত ওয়্যারিং ও দায়িত্বশীল সেবার প্রতিশ্রুতি
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  শুধু পণ্য বিক্রি নয় — আপনার বাসা বা ব্যবসার লোড অনুযায়ী সঠিক সোলার প্যানেল,
                  ব্যাটারি ও ইনভার্টার নির্বাচন থেকে শুরু করে দীর্ঘমেয়াদি সার্ভিস সাপোর্ট নিশ্চিত করি।
                </p>
                <a
                  href={BRAND.phoneHref}
                  className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#F26522] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D95212]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>কল করুন: {BRAND.phoneDisplay}</span>
                </a>
              </div>

              <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <div
                    key={item.title}
                    className="group flex items-start gap-5 py-6 transition-colors hover:bg-white/[0.03] sm:px-4"
                  >
                    <span className="font-display text-2xl font-bold tabular-nums text-[#F9A825]/80 sm:w-10 shrink-0">
                      ০{idx + 1}
                    </span>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition-colors group-hover:bg-[#F26522]">
                      <WhyIcon name={item.iconName} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Project Gallery */}
        <GallerySection />

        {/* Customer Reviews — Asymmetric Featured Quote Layout */}
        <section className="border-t border-slate-200 bg-[#F7F9FC] py-14 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#F26522]">
                  গ্রাহকদের মতামত · নমুনা রিভিউ
                </p>
                <h2 className="solar-headline mt-2 font-display text-3xl font-bold text-[#0B2252] sm:text-4xl">
                  সোলার ব্যবহারকারীদের অভিজ্ঞতা
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                প্রকৃত গ্রাহক রিভিউ যুক্ত না হওয়া পর্যন্ত এগুলো নমুনা মতামত হিসেবে প্রদর্শিত।
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Featured Large Navy Testimonial */}
              <article className="flex flex-col justify-between rounded-3xl bg-[#0B2252] p-8 text-white sm:p-10 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-1 text-[#F9A825]"
                      aria-label="৫ স্টার নমুনা রেটিং"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="h-5 w-5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <Quote className="h-8 w-8 text-white/20" aria-hidden="true" />
                  </div>
                  <p className="mt-6 font-display text-xl leading-[1.6] text-white sm:text-2xl">
                    “{TESTIMONIALS[0].quote}”
                  </p>
                </div>

                <div className="mt-8 border-t border-white/15 pt-5">
                  <p className="text-sm font-medium text-[#4ADE80]">
                    {TESTIMONIALS[0].outcome}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-bold text-white">
                    {TESTIMONIALS[0].name}
                  </p>
                  <p className="text-xs text-slate-300">
                    {TESTIMONIALS[0].role} · {TESTIMONIALS[0].location} · নমুনা মতামত
                  </p>
                </div>
              </article>

              {/* Two Stacked Clean White Testimonials */}
              <div className="flex flex-col gap-6 lg:col-span-6">
                {TESTIMONIALS.slice(1).map((review) => (
                  <article
                    key={review.id}
                    className="flex flex-1 flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className="flex items-center gap-0.5 text-[#F9A825]"
                          aria-label="৫ স্টার নমুনা রেটিং"
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star key={n} className="h-4 w-4 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                        <Quote className="h-5 w-5 text-slate-300" aria-hidden="true" />
                      </div>
                      <p className="mt-4 text-sm leading-[1.8] text-slate-700 sm:text-base">
                        “{review.quote}”
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-4">
                      <div>
                        <p className="font-display text-base font-bold text-[#0B2252]">
                          {review.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {review.role} · {review.location} · নমুনা মতামত
                        </p>
                      </div>
                      <p className="text-xs font-medium text-[#1F8A36]">{review.outcome}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section — Two-Column Editorial Split */}
        <section id="faq" className="bg-white py-14 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
                <p className="text-sm font-semibold text-[#F26522]">সাধারণ প্রশ্নোত্তর</p>
                <h2 className="solar-headline mt-2 font-display text-3xl font-bold text-[#0B2252] sm:text-4xl">
                  সোলার সিস্টেম নিয়ে সাধারণ কিছু প্রশ্ন
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  আপনার আরও কোনো প্রশ্ন থাকলে সরাসরি কল বা WhatsApp-এ আমাদের সাথে কথা বলতে পারেন।
                </p>
                <a
                  href={buildWhatsAppUrl(
                    'আসসালামু আলাইকুম, সোলার সিস্টেম সম্পর্কে আমার কিছু প্রশ্ন আছে।'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1F8A36] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166B28]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>সরাসরি প্রশ্ন করুন</span>
                </a>
              </div>

              <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[#F26522]"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-display text-sm font-bold tabular-nums text-[#F26522]">
                            ০{idx + 1}
                          </span>
                          <span className="font-display text-lg font-bold text-[#0B2252] sm:text-xl">
                            {faq.question}
                          </span>
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#F26522] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-5 text-sm leading-[1.85] text-slate-600 sm:pb-6 sm:pl-9 sm:text-base">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Google Maps Section */}
        <ContactSection
          prefilledType={inquiryType}
          prefilledMessage={inquiryMessage}
        />
      </main>

      <Footer />

      {/* Compact Floating WhatsApp & Mobile Call Action */}
      <div className="fixed right-4 bottom-4 z-30 flex flex-col gap-2.5 sm:right-6 sm:bottom-6">
        <a
          href={BRAND.phoneHref}
          aria-label="সরাসরি কল করুন"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B2252] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#123375] sm:hidden"
        >
          <Phone className="h-5 w-5" />
        </a>
        <a
          href={buildWhatsAppUrl(
            'আসসালামু আলাইকুম, আমি Superman Solar System Green Energy থেকে সোলার প্যানেল ও ব্যাটারি সম্পর্কে জানতে চাই।'
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp-এ চ্যাট করুন"
          className="inline-flex h-13 w-13 items-center justify-center gap-2 rounded-full bg-[#1F8A36] text-white shadow-xl transition-transform duration-200 hover:scale-105 hover:bg-[#166B28] sm:h-auto sm:w-auto sm:px-4 sm:py-3"
        >
          <MessageCircle className="h-6 w-6 sm:h-5 sm:w-5" aria-hidden="true" />
          <span className="hidden text-sm font-semibold whitespace-nowrap sm:inline">
            WhatsApp চ্যাট
          </span>
        </a>
      </div>
    </div>
  );
}
