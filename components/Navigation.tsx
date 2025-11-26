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
    { href: '/birds', label: 'Birds' },
    { href: '/resources', label: 'Resources' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string): boolean => router.pathname === path;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-greenPrimary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">🦜</span>
            </div>
            <span className="text-2xl font-serif font-bold text-greenPrimary">Delhi Greens</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-semibold transition-colors duration-300 ${
                  isActive(link.href)
                    ? 'text-greenPrimary border-b-2 border-greenPrimary'
                    : 'text-warmGray hover:text-greenPrimary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-greenPrimary"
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
          <div className="md:hidden pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block py-3 px-4 transition-colors duration-300 ${
                  isActive(link.href)
                    ? 'bg-greenLight text-greenPrimary font-semibold'
                    : 'text-warmGray hover:bg-greenLight/30'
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