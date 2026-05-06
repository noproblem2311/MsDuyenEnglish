'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Trang Chủ' },
  { href: '/courses', label: 'Khóa Học' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 border-b border-white/20 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md"
            style={{ background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)' }}>
            MD
          </div>
          <div className="leading-tight">
            <p className="font-bold text-sm text-gray-800">Anh Ngữ</p>
            <p className="text-xs font-semibold" style={{ color: '#FF6B6B' }}>Ms. Duyên</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                style={active ? { background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)' } : {}}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="tel:0376576708"
            className="ml-3 px-5 py-2 rounded-full text-sm font-semibold text-white shadow-md transition-all duration-200 hover:opacity-90 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #FFE66D, #FF6B6B)' }}
          >
            📞 Liên hệ ngay
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 flex flex-col gap-2">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  active ? 'text-white' : 'text-gray-600'
                }`}
                style={active ? { background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)' } : {}}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="tel:0376576708"
            className="px-4 py-3 rounded-xl text-sm font-semibold text-white text-center"
            style={{ background: 'linear-gradient(135deg, #FFE66D, #FF6B6B)' }}
          >
            📞 Liên hệ ngay
          </a>
        </div>
      )}
    </nav>
  );
}
