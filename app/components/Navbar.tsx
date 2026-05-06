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
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 border-b border-[#FFC8DD]/30 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md"
            style={{ background: 'linear-gradient(135deg, #FFAFCC, #CDB4DB)' }}>
            MD
          </div>
          <div className="leading-tight">
            <p className="font-bold text-sm text-[#2d1b69]">Anh Ngữ</p>
            <p className="text-xs font-semibold text-[#FFAFCC]">Ms. Duyên</p>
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
                    ? 'text-[#2d1b69] shadow-md'
                    : 'text-gray-500 hover:text-[#2d1b69] hover:bg-[#FFC8DD]/20'
                }`}
                style={active ? { background: 'linear-gradient(135deg, #FFC8DD, #CDB4DB)' } : {}}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="tel:0376576708"
            className="ml-3 px-5 py-2 rounded-full text-sm font-semibold text-[#2d1b69] shadow-md transition-all duration-200 hover:opacity-90 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #FFAFCC, #A2D2FF)' }}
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
          <span className={`block w-6 h-0.5 bg-[#CDB4DB] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#CDB4DB] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#CDB4DB] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#FFC8DD]/30 px-4 pb-4 flex flex-col gap-2">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  active ? 'text-[#2d1b69]' : 'text-gray-500'
                }`}
                style={active ? { background: 'linear-gradient(135deg, #FFC8DD, #CDB4DB)' } : {}}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="tel:0376576708"
            className="px-4 py-3 rounded-xl text-sm font-semibold text-[#2d1b69] text-center"
            style={{ background: 'linear-gradient(135deg, #FFAFCC, #A2D2FF)' }}
          >
            📞 Liên hệ ngay
          </a>
        </div>
      )}
    </nav>
  );
}
