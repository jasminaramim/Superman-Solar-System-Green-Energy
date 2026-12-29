import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { BRAND, buildWhatsAppUrl, SYSTEM_TYPE_OPTIONS } from '../data/siteData';

interface ContactSectionProps {
  prefilledType: string;
  prefilledMessage: string;
}

interface FormState {
  name: string;
  phone: string;
  address: string;
  systemType: string;
  details: string;
}

export default function ContactSection({
  prefilledType,
  prefilledMessage,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    address: '',
    systemType: SYSTEM_TYPE_OPTIONS[0],
    details: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  useEffect(() => {
    if (prefilledType) {
      setForm((prev) => ({ ...prev, systemType: prefilledType }));
      setSubmitted(null);
    }
  }, [prefilledType]);

  useEffect(() => {
    if (prefilledMessage) {
      setForm((prev) => ({ ...prev, details: prefilledMessage }));
      setSubmitted(null);
    }
  }, [prefilledMessage]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।';
    }
    const cleanPhone = form.phone.replace(/[\s-]/g, '');
    if (!cleanPhone || !/^(\+?880|0)?1[3-9]\d{8}$/.test(cleanPhone)) {
      next.phone = 'সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।';
    }
    if (!form.address.trim()) {
      next.address = 'অনুগ্রহ করে আপনার ঠিকানা লিখুন।';
    }
    if (!form.details.trim()) {
      next.details = 'কী ধরনের সাপোর্ট বা সিস্টেম চান তা সংক্ষেপে লিখুন।';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted({ ...form });
  };

  const whatsappSummaryHref = submitted
    ? buildWhatsAppUrl(
        `নাম: ${submitted.name}\nমোবাইল: ${submitted.phone}\nঠিকানা: ${submitted.address}\nপ্রয়োজন: ${submitted.systemType}\nবিস্তারিত: ${submitted.details}`
      )
    : buildWhatsAppUrl(
        'আসসালামু আলাইকুম, আমি সোলার সিস্টেম সম্পর্কে পরামর্শ নিতে চাই।'
      );

  return (
    <section id="contact" className="bg-[#F7F9FC] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#F26522]">যোগাযোগ করুন</p>
          <h2 className="solar-headline mt-2 font-display text-3xl font-bold text-[#0B2252] sm:text-4xl">
            ফ্রি পরামর্শ ও সোলার কোটেশনের জন্য বার্তা পাঠান
          </h2>
          <p className="mt-3 text-base text-slate-600">
            আপনার বাসা বা ব্যবসা প্রতিষ্ঠানের উপযোগী সোলার প্যানেল ও ব্যাটারি সলিউশন জানতে আমাদের
            সাথে সরাসরি কথা বলুন অথবা ফর্মটি পূরণ করুন।
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details + Google Map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-[#0B2252]">
                {BRAND.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{BRAND.taglineBn}</p>

              <ul className="mt-6 space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F26522]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B2252]">অফিস ঠিকানা</p>
                    <p className="text-slate-600">{BRAND.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0B2252]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B2252]">ফোন নম্বর</p>
                    <a
                      href={BRAND.phoneHref}
                      className="text-slate-600 transition-colors hover:text-[#F26522]"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1F8A36]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B2252]">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl(
                        'আসসালামু আলাইকুম, আমি Superman Solar System Green Energy সম্পর্কে জানতে চাই।'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 transition-colors hover:text-[#1F8A36]"
                    >
                      {BRAND.whatsappDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Facebook
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0B2252]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B2252]">Facebook পেজ</p>
                    <a
                      href={BRAND.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 transition-colors hover:text-[#0B2252]"
                    >
                      {BRAND.facebookLabel}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F26522]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B2252]">ইমেইল</p>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="text-slate-600 transition-colors hover:text-[#F26522]"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B2252]">অফিস সময়</p>
                    <p className="text-slate-600">{BRAND.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="relative h-64 w-full bg-slate-100">
                <iframe
                  title="Superman Solar System Green Energy অবস্থান মানচিত্র"
                  src={BRAND.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-3 text-xs text-slate-600">
                <span>বিনোদপুর নিউ কলোনি, ৭৭০০ রাজবাড়ি</span>
                <a
                  href={BRAND.mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#0B2252] hover:text-[#F26522]"
                >
                  <span>ম্যাপে খুলুন</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1F8A36]/10 text-[#1F8A36]">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#0B2252]">
                  আপনার বার্তা গ্রহণ করা হয়েছে
                </h3>
                <p className="mt-2 max-w-md text-sm text-slate-600 sm:text-base">
                  ধন্যবাদ, <strong>{submitted.name}</strong>। এটি একটি ডেমো ফর্ম সাবমিশন প্রিভিউ —
                  তাৎক্ষণিক যোগাযোগের জন্য নিচের WhatsApp বাটনে ক্লিক করে আপনার তথ্য পাঠাতে পারেন।
                </p>

                <dl className="mt-6 w-full max-w-md divide-y divide-slate-100 rounded-xl border border-slate-200 bg-[#F7F9FC] text-left text-sm">
                  <div className="flex justify-between gap-3 px-4 py-2.5">
                    <dt className="text-slate-500">মোবাইল</dt>
                    <dd className="font-semibold text-[#0B2252] tabular-nums">
                      {submitted.phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 px-4 py-2.5">
                    <dt className="text-slate-500">সিস্টেমের ধরন</dt>
                    <dd className="font-semibold text-[#0B2252]">
                      {submitted.systemType}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappSummaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#1F8A36] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166B28]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp-এ পাঠান</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm({
                        name: '',
                        phone: '',
                        address: '',
                        systemType: SYSTEM_TYPE_OPTIONS[0],
                        details: '',
                      });
                    }}
                    className="inline-flex min-h-12 items-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#0B2252] transition-colors hover:bg-slate-50"
                  >
                    নতুন বার্তা লিখুন
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h3 className="font-display text-xl font-bold text-[#0B2252]">
                  তথ্য দিয়ে ফর্মটি পূরণ করুন
                </h3>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-semibold text-[#0B2252]"
                    >
                      আপনার নাম <span className="text-[#F26522]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="যেমন: মো. করিম আহমেদ"
                      className={`w-full rounded-lg border px-4 py-3 text-base text-[#10213A] outline-none transition-colors focus:border-[#0B2252] focus:ring-2 focus:ring-[#0B2252]/10 sm:text-sm ${
                        errors.name ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-sm font-semibold text-[#0B2252]"
                    >
                      মোবাইল নম্বর <span className="text-[#F26522]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="01XXXXXXXXX"
                      className={`w-full rounded-lg border px-4 py-3 text-base text-[#10213A] tabular-nums outline-none transition-colors focus:border-[#0B2252] focus:ring-2 focus:ring-[#0B2252]/10 sm:text-sm ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-address"
                      className="mb-1.5 block text-sm font-semibold text-[#0B2252]"
                    >
                      আপনার ঠিকানা <span className="text-[#F26522]">*</span>
                    </label>
                    <input
                      id="contact-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, address: e.target.value }));
                        setErrors((prev) => ({ ...prev, address: undefined }));
                      }}
                      placeholder="এলাকা, থানা, জেলা"
                      className={`w-full rounded-lg border px-4 py-3 text-base text-[#10213A] outline-none transition-colors focus:border-[#0B2252] focus:ring-2 focus:ring-[#0B2252]/10 sm:text-sm ${
                        errors.address ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="mb-1.5 block text-sm font-semibold text-[#0B2252]"
                    >
                      কী ধরনের সোলার সিস্টেম প্রয়োজন?
                    </label>
                    <select
                      id="contact-type"
                      value={form.systemType}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, systemType: e.target.value }))
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-[#10213A] outline-none transition-colors focus:border-[#0B2252] focus:ring-2 focus:ring-[#0B2252]/10 sm:text-sm"
                    >
                      {SYSTEM_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="mb-1.5 block text-sm font-semibold text-[#0B2252]"
                  >
                    বিস্তারিত লিখুন <span className="text-[#F26522]">*</span>
                  </label>
                  <textarea
                    id="contact-details"
                    rows={5}
                    value={form.details}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, details: e.target.value }));
                      setErrors((prev) => ({ ...prev, details: undefined }));
                    }}
                    placeholder="আপনার বাসা বা অফিসে কতগুলো ফ্যান, লাইট বা যন্ত্রপাতি চালাতে চান তা লিখুন..."
                    className={`w-full rounded-lg border px-4 py-3 text-base text-[#10213A] outline-none transition-colors focus:border-[#0B2252] focus:ring-2 focus:ring-[#0B2252]/10 sm:text-sm ${
                      errors.details ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.details && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.details}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#F26522] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D95212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2 sm:text-base"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>বার্তা পাঠান</span>
                  </button>

                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-[#0B2252] transition-colors hover:text-[#F26522]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>অথবা সরাসরি কল করুন</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
