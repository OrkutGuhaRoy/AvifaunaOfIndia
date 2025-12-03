import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface NavLink {
  href: string;
  label: string;
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const router = useRouter();

  const navLinks: NavLink[] = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/birds', label: 'Explore' },
    { href: '/resources', label: 'Resources' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string): boolean => router.pathname === path;

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-[#E2E8F0]">
      <div className="container-avian">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2F855A] to-[#2C5282] rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <span className="text-white text-2xl">🦜</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-charcoal">Avian India</span>
              <span className="text-xs text-muted -mt-1">Digital Bird Museum</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                  isActive(link.href)
                    ? 'bg-[#2F855A] text-white'
                    : 'text-[#4A5568] hover:bg-[#F4F1EA] hover:text-[#2F855A]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-[#2F855A] hover:bg-[#F4F1EA] rounded-full transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-[#E2E8F0] mt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block py-3 px-4 rounded-lg my-1 transition-all duration-200 ${
                  isActive(link.href)
                    ? 'bg-[#2F855A] text-white font-semibold'
                    : 'text-[#4A5568] hover:bg-[#F4F1EA]'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}