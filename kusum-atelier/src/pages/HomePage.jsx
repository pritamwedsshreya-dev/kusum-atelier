import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Brush, PhoneCall, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function HomePage() {
  const { config, categories, products } = useStore();
  const trending = products.filter((p) => p.trending).slice(0, 6);

  return (
    <main className="bg-[#FAF6F0] text-[#241B19]">
      {/* ★ HERO SECTION (Video or High-Res Image of Hand-Painted Panjabi / Brush Strokes) */}
      <section className="relative overflow-hidden bg-[#241B19] text-[#FAF6F0]">
        {config.heroVideoUrl ? (
          <video
            src={config.heroVideoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
        ) : (
          <img
            src={config.heroImageUrl}
            alt="Hand painted Bengali wedding couture"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#241B19] via-[#241B19]/50 to-[#5E1922]/35" />

        <div className="relative mx-auto flex min-h-[76vh] max-w-6xl flex-col justify-end px-5 py-16 sm:px-6 sm:py-24">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5C67D]/50 bg-black/30 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E5C67D] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Hand-Painted Bengali Heritage
          </div>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.08] sm:text-6xl">
            {config.heroHeadline}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FAF6F0]/85 sm:text-base">
            {config.heroSubheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/category/subhokusum"
              className="inline-flex items-center gap-2 rounded-full bg-[#8F0B19] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF7EB] ring-1 ring-[#F0CA6C]/60 shadow-sindur transition hover:bg-[#B81D2A]"
            >
              Enter SubhoKusum Wedding
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#categories"
              className="inline-flex items-center gap-2 rounded-full border border-[#E5C67D]/70 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] backdrop-blur-sm transition hover:bg-white/20"
            >
              Explore Collections
            </a>
          </div>
        </div>
      </section>

            {/* ★ QUICK CATEGORY EXPLORE INDICATOR */}
      <div className="sticky top-[64px] z-30 border-b border-[#C59B43]/25 bg-[#FAF6F0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-2.5 no-scrollbar sm:justify-center sm:px-6">
          <a
            href="#categories"
            className="shrink-0 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C59B43]"
          >
            Explore ↓
          </a>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition ${
                cat.slug === 'subhokusum'
                  ? 'border-[#8F0B19] bg-[#8F0B19] text-[#FFF7EB]'
                  : 'border-[#C59B43]/40 bg-white text-[#241B19] hover:border-[#5E1922]'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* ★ ARTISTRY / BRUSH STROKE CLOSE-UP STRIP */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E1922]">
              <Brush className="h-3.5 w-3.5 text-[#C59B43]" />
              The Craft Behind Every Piece
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Painted by Hand, Stroke by Stroke
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C4B47]">
              No prints. No factory duplicates. Each panjabi, bridal saree, gachkouto, and kulo is individually hand-painted by skilled Bengali artisans with fine brushes, metallic highlights, and heirloom detailing.
            </p>
            <div className="mt-5 flex flex-wrap gap-6 text-xs font-medium text-[#5E1922]">
              <span>✦ Custom Names & Dates</span>
              <span>✦ Wash-Proof Art Finish</span>
              <span>✦ Direct Designer Sync</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:col-span-7">
            {(config.processImages || []).map((img, i) => (
              <div
                key={i}
                className={`overflow-hidden rounded-2xl border border-[#C59B43]/30 shadow-luxury ${
                  i === 1 ? 'translate-y-4' : ''
                }`}
              >
                <img
                  src={img}
                  alt={`Brush stroke artistry ${i + 1}`}
                  className="aspect-[3/4] w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5">
        <div className="gold-divider" />
      </div>

      {/* ★ CATEGORIES SECTION (SubhoKusum Highlighted!) */}
      <section id="categories" className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C59B43]">
            Our Four Houses
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold sm:text-5xl">
            Curated Collections
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {categories.map((cat) => {
            const isSubho = cat.slug === 'subhokusum' || cat.featured;
            return (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className={`group relative overflow-hidden rounded-3xl transition duration-300 ${
                  isSubho
                    ? 'sm:col-span-2 ring-2 ring-[#C59B43] shadow-sindur'
                    : 'ring-1 ring-[#C59B43]/30 shadow-luxury'
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    isSubho ? 'aspect-[16/10] sm:aspect-[21/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 ${
                      isSubho
                        ? 'bg-gradient-to-r from-[#59050E]/95 via-[#8F0B19]/70 to-transparent'
                        : 'bg-gradient-to-t from-[#241B19]/90 via-[#241B19]/30 to-transparent'
                    }`}
                  />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 text-[#FFF7EB]">
                  {isSubho && (
                    <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F0CA6C] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#46030A]">
                      ★ Highlighted Wedding World
                    </span>
                  )}
                  <div className="font-bengali text-sm text-[#F0CA6C]">
                    {cat.bengaliName}
                  </div>
                  <h3 className="font-display text-3xl font-semibold sm:text-4xl">
                    {cat.name}
                  </h3>
                  <p className="mt-1 max-w-md text-xs opacity-90 sm:text-sm">
                    {cat.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F0CA6C]">
                    {isSubho ? 'Open Wedding Page' : 'Explore Collection'}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ★ TRENDING ITEMS */}
      <section className="bg-[#F2EAE0]/70 py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5E1922]">
                Most Loved Right Now
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
                Trending Hand-Painted Pieces
              </h2>
            </div>
            <Link
              to="/category/subhokusum"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E1922] underline underline-offset-4"
            >
              View Wedding Collection
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
            {trending.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="group overflow-hidden rounded-2xl border border-[#C59B43]/25 bg-white shadow-sm transition hover:shadow-luxury"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F2EAE0]">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {item.categoryId === 'subhokusum' && (
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-[#8F0B19] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F0CA6C]">
                      SubhoKusum
                    </span>
                  )}
                </div>
                <div className="p-3.5">
                  <div className="font-bengali text-[11px] text-[#5E1922]/75">
                    {item.bengaliName}
                  </div>
                  <h3 className="mt-0.5 line-clamp-1 font-display text-lg font-semibold leading-snug">
                    {item.name}
                  </h3>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="text-sm font-bold text-[#5E1922]">
                      ₹{Number(item.price).toLocaleString('en-IN')}
                    </span>
                    {item.mrp > item.price && (
                      <span className="text-xs line-through opacity-45">
                        ₹{Number(item.mrp).toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ★ TRUST & CONTACT BAND */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
        <div className="grid gap-5 rounded-3xl border border-[#C59B43]/35 bg-white p-6 shadow-luxury sm:grid-cols-3 sm:p-8">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#5E1922] text-[#E5C67D]">
              <Brush className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-xl font-semibold">Custom Art Requests</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4B47]">
                Upload a reference image and write your own customization note on checkout.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#5E1922] text-[#E5C67D]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-xl font-semibold">Safe UPI Verification</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4B47]">
                Pay directly via UPI, attach your payment screenshot, and get instant WhatsApp confirmation.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#5E1922] text-[#E5C67D]">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-xl font-semibold">Direct Artisan Support</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4B47]">
                Speak with us directly on WhatsApp at {config.phoneDisplay} for sizing or wedding timelines.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
