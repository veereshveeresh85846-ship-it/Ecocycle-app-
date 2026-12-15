import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Waste Types', href: '#waste-types' },
  { label: 'Segregation', href: '#segregation' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Quiz', href: '#quiz' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAFDFB]/95 backdrop-blur-md border-b border-[#0B2B1E]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[#0B2B1E] whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[#15803D] shrink-0"
          >
            <path
              d="M12 3a9 9 0 0 1 8.485 6M21 9l-2.5-1.5M21 9l-1.5 2.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 21a9 9 0 0 1-8.485-6M3 15l2.5 1.5M3 15l1.5-2.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 12.5c0-2.2 2.2-4 5-4 0 2.8-1.8 5-4 5-.5 0-.8-.3-1-1Z"
              fill="currentColor"
            />
          </svg>
          EcoCycle
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#133A29]/80">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#0B2B1E] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#15803D] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#133A29] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B2B1E] hover:bg-[#0B2B1E]/5 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAFDFB] border-t border-[#0B2B1E]/10 px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-[#0B2B1E] hover:bg-[#ECFDF5] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#process"
            onClick={handleLinkClick}
            className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-[#0B2B1E] hover:bg-[#ECFDF5] transition-colors"
          >
            Recycling Process
          </a>
          <a
            href="#tips"
            onClick={handleLinkClick}
            className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-[#0B2B1E] hover:bg-[#ECFDF5] transition-colors"
          >
            Recycling Tips
          </a>
          <div className="pt-2">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="flex items-center justify-center min-h-[44px] w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#133A29] rounded-lg transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
