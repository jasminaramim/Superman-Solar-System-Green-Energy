import { Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl, SERVICES } from '../data/siteData';

const QUICK_LINKS = [
  { href: '#home', label: 'হোম' },
  { href: '#about', label: 'আমাদের সম্পর্কে' },
  { href: '#services', label: 'সার্ভিসসমূহ' },
  { href: '#products', label: 'পণ্যসমূহ' },
  { href: '#videos', label: 'ভিডিও গাইড' },
  { href: '#gallery', label: 'গ্যালারি' },
  { href: '#contact', label: 'যোগাযোগ' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071533] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="inline-block rounded-xl bg-white p-2.5">
              <img
                src={BRAND.logoBanner}
                alt={BRAND.name}
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {BRAND.taglineBn}। বাসা-বাড়ি, অফিস ও ব্যবসা প্রতিষ্ঠানের জন্য মানসম্মত সোলার প্যানেল,
              ব্যাটারি ও ইনভার্টার সলিউশন।
            </p>
            <p className="mt-2 text-xs text-slate-400">{BRAND.taglineEn}</p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook পেজ"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#F26522] hover:bg-[#F26522]"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'আসসালামু আলাইকুম, আমি Superman Solar System Green Energy সম্পর্কে জানতে চাই।'
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp চ্যাট"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#1F8A36] hover:bg-[#1F8A36]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={BRAND.phoneHref}
                aria-label="ফোন কল করুন"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#F26522] hover:bg-[#F26522]"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="ইমেইল পাঠান"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#F26522] hover:bg-[#F26522]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white">দ্রুত লিংক</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F9A825]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white">আমাদের সার্ভিস</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-[#F9A825]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white">যোগাযোগের তথ্য</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F26522]" aria-hidden="true" />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F9A825]" aria-hidden="true" />
                <a href={BRAND.phoneHref} className="hover:text-white">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                <span>{BRAND.whatsappDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F9A825]" aria-hidden="true" />
                <a href={`mailto:${BRAND.email}`} className="break-all hover:text-white">
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {year} {BRAND.name}। সর্বস্বত্ব সংরক্ষিত।</p>
          <p>
            Developed by{' '}
            <a
              href="https://jronix-software-solutions.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F9A825] underline decoration-[#F9A825]/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Jronix Software Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
