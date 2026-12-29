import { Menu, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND, buildWhatsAppUrl } from '../data/siteData';

const NAV_LINKS = [
  { href: '#home', label: 'হোম' },
  { href: '#about', label: 'আমাদের সম্পর্কে' },
  { href: '#services', label: 'সার্ভিসসমূহ' },
  { href: '#products', label: 'পণ্যসমূহ' },
  { href: '#videos', label: 'ভিডিও' },
  { href: '#gallery', label: 'গ্যালারি' },
  { href: '#contact', label: 'যোগাযোগ' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'আসসালামু আলাইকুম, আমি Superman Solar System Green Energy থেকে সোলার সিস্টেম সম্পর্কে জানতে চাই।'
  );

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-slate-200 bg-white/95 backdrop-blur-md shadow-sm'
          : 'border-slate-100 bg-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2.5 px-3.5 sm:h-18 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
        <a
          href="#home"
          className="flex min-w-0 shrink items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
          aria-label={BRAND.name}
        >
          <img
            src={BRAND.logoBanner}
            alt={BRAND.name}
            className="h-8 w-auto max-w-[175px] object-contain sm:h-10 sm:max-w-none lg:h-11"
            referrerPolicy="no-referrer"
          />
        </a>

        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden items-center gap-5 xl:flex xl:gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 text-[#10213A] transition-colors hover:text-[#0B2252]"
            >
              {link.label}
              <span className="absolute right-0 bottom-0 left-0 h-0.5 origin-left scale-x-0 bg-[#F26522] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1F8A36] px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 text-white transition-colors duration-200 hover:bg-[#166B28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F8A36] focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B2252] transition-colors hover:bg-slate-50 xl:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="মোবাইল নেভিগেশন"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg xl:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-[#10213A] transition-colors hover:bg-slate-50 hover:text-[#F26522]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
