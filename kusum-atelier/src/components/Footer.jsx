import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Footer({ isSindur }) {
  const { config, categories } = useStore();
  const waLink = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    `Namaskar ${config.brandName}! I would like to enquire about a hand-painted order.`
  )}`;

  return (
    <footer
      id="contact"
      className={`border-t transition-colors ${
        isSindur
          ? 'bg-[#3D0208] border-[#F0CA6C]/30 text-[#FFF7EB]'
          : 'bg-[#241B19] border-[#C59B43]/30 text-[#FAF6F0]'
      }`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        <div>
          <h3 className="font-display text-2xl font-semibold text-[#E5C67D]">
            {config.brandName}
          </h3>
          <p className="mt-1 font-bengali text-sm text-[#E5C67D]/80">
            {config.brandBengali}
          </p>
          <p className="mt-3 text-sm leading-relaxed opacity-80">
            {config.tagline}
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#0B2E16] transition hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C67D]">
            Collections
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm opacity-85">
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link to={`/category/${cat.slug}`} className="hover:text-[#E5C67D]">
                  {cat.name} ({cat.bengaliName})
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C67D]">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm opacity-85">
            <li>
              <Link to="/" className="hover:text-[#E5C67D]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/order" className="hover:text-[#E5C67D]">
                Cart & Order Checkout
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-[#E5C67D]">
                Owner Admin Dashboard
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C67D]">
            Contact Atelier
          </h4>
          <ul className="mt-4 space-y-3 text-sm opacity-85">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C67D]" />
              <span>{config.phoneDisplay}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C67D]" />
              <span>{config.email}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C67D]" />
              <span>{config.address}</span>
            </li>
          </ul>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5C67D]/40 text-[#E5C67D] hover:bg-[#E5C67D] hover:text-[#241B19]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={config.facebookUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5C67D]/40 text-[#E5C67D] hover:bg-[#E5C67D] hover:text-[#241B19]"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs opacity-65">
        © {new Date().getFullYear()} {config.brandName}. Handcrafted with love in Bengal.
      </div>
    </footer>
  );
}
