import { ArrowUp } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Types of Waste', href: '#waste-types' },
  { label: 'Waste Segregation', href: '#segregation' },
  { label: 'Recycling Process', href: '#process' },
  { label: 'Impact Calculator', href: '#calculator' },
  { label: 'Recycling Tips', href: '#tips' },
  { label: 'Recycling Quiz', href: '#quiz' },
  { label: 'Contact Us', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#0B2B1E] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white mb-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              EcoCycle
            </a>
            <p className="text-sm text-[#DCFCE7]/80 leading-relaxed max-w-sm">
              EcoCycle – Smart Waste Management &amp; Recycling System. An interactive educational
              and engineering platform demonstrating source segregation, material recovery, and
              circular impact measurement.
            </p>
          </div>

          <div className="md:col-span-7">
            <p className="text-xs font-semibold text-[#4ADE80] mb-4">Explore Sections</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-6 text-sm text-white/80">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-white transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} EcoCycle Smart Waste Management System · College
            Engineering Demonstration Project
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-[#DCFCE7] hover:text-white transition-colors w-fit"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
