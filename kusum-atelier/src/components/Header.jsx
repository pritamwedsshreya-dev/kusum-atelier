import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Header({ isSindur }) {
  const { config, categories, cart } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${
        isSindur
          ? 'bg-[#59050E]/95 border-[#F0CA6C]/35 text-[#FFF7EB]'
          : 'bg-[#FAF6F0]/95 border-[#C59B43]/25 text-[#241B19]'
      }`}
    >
      {config.announcement && (
        <div
          className={`px-3 py-1.5 text-center text-[11px] font-medium tracking-[0.14em] uppercase ${
            isSindur
              ? 'bg-[#3D0208] text-[#F0CA6C]'
              : 'bg-[#5E1922] text-[#FAF6F0]'
          }`}
        >
          {config.announcement}
        </div>
      )}

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden ${
            isSindur ? 'border-[#F0CA6C]/40' : 'border-[#C59B43]/35'
          }`}
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* ★ Brand Logo (Logo contains name — only subtle English text added beside/under it) */}
        <Link to="/" className="flex items-center gap-2.5">
          {config.logoUrl ? (
            <div className="flex items-center gap-2.5">
              <img
                src={config.logoUrl}
                alt={config.brandName}
                className="h-10 max-w-[160px] object-contain sm:h-11"
              />
              <span
                className={`hidden text-[11px] font-medium uppercase tracking-[0.16em] opacity-80 sm:inline ${
                  isSindur ? 'text-[#F0CA6C]' : 'text-[#5E1922]'
                }`}
              >
                {config.brandName}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-lg font-semibold ring-1 ${
                  isSindur
                    ? 'bg-[#8F0B19] text-[#F0CA6C] ring-[#F0CA6C]'
                    : 'bg-[#5E1922] text-[#E5C67D] ring-[#C59B43]'
                }`}
              >
                {config.brandName.charAt(0)}
              </div>
              <span className="font-display text-xl font-semibold tracking-wide">
                {config.brandName}
              </span>
            </div>
          )}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 text-xs font-medium uppercase tracking-[0.14em] md:flex">
          <Link
            to="/"
            className={`transition hover:opacity-75 ${
              location.pathname === '/' ? 'underline underline-offset-8' : ''
            }`}
          >
            Home
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className={`transition hover:opacity-75 ${
                cat.slug === 'subhokusum'
                  ? isSindur
                    ? 'text-[#F0CA6C] font-semibold'
                    : 'text-[#8F0B19] font-semibold'
                  : ''
              }`}
            >
              {cat.name}
            </Link>
          ))}
          <a href="#contact" className="transition hover:opacity-75">
            Contact
          </a>
        </nav>

        {/* Right: Cart & Admin */}
        <div className="flex items-center gap-2">
          <Link
            to="/admin"
            title="Admin Dashboard"
            className={`hidden h-9 w-9 items-center justify-center rounded-full border transition hover:opacity-80 sm:inline-flex ${
              isSindur ? 'border-[#F0CA6C]/35 text-[#F0CA6C]' : 'border-[#C59B43]/35 text-[#5E1922]'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
          </Link>
          <Link
            to="/order"
            className={`relative inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-xs font-semibold tracking-wider transition ${
              isSindur
                ? 'bg-[#F0CA6C] text-[#46030A]'
                : 'bg-[#5E1922] text-[#FAF6F0]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span
                className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold ${
                  isSindur
                    ? 'bg-[#59050E] text-[#FFF7EB]'
                    : 'bg-[#C59B43] text-[#241B19]'
                }`}
              >
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMenuOpen(false)}
          />
          <aside
            className={`relative z-10 flex h-full w-72 flex-col p-6 shadow-2xl ${
              isSindur ? 'bg-[#59050E] text-[#FFF7EB]' : 'bg-[#FAF6F0] text-[#241B19]'
            }`}
          >
            <div className="flex items-center justify-between pb-6 border-b border-current/15">
              {config.logoUrl ? (
                <img
                  src={config.logoUrl}
                  alt={config.brandName}
                  className="h-10 max-w-[160px] object-contain"
                />
              ) : (
                <span className="font-display text-2xl font-semibold">
                  {config.brandName}
                </span>
              )}
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="rounded-full p-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-4 text-sm font-medium">
              <Link to="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between"
                >
                  <span
                    className={
                      cat.slug === 'subhokusum'
                        ? isSindur
                          ? 'text-[#F0CA6C] font-semibold'
                          : 'text-[#8F0B19] font-semibold'
                        : ''
                    }
                  >
                    {cat.name}
                  </span>
                  <span className="font-bengali text-xs opacity-70">
                    {cat.bengaliName}
                  </span>
                </Link>
              ))}
              <Link to="/order" onClick={() => setMenuOpen(false)}>
                My Cart & Checkout ({totalItems})
              </Link>
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-current/25 px-3 py-2 text-xs uppercase tracking-wider"
              >
                <ShieldCheck className="h-4 w-4" />
                Owner Admin Panel
              </Link>
            </nav>
          </aside>
        </div>
      )}
    </header>
  );
}
