import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Sparkles, SlidersHorizontal } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CategoryPage() {
  const { slug } = useParams();
  const { categories, subcategories, products } = useStore();
  const category = categories.find((c) => c.slug === slug) || categories[0];
  const isSindur = category?.slug === 'subhokusum' || category?.theme === 'sindur';

  const catSubcats = subcategories.filter((s) => s.categoryId === category?.id);
  const [activeSub, setActiveSub] = useState('all');

  const filteredProducts = products.filter((p) => {
    if (p.categoryId !== category?.id) return false;
    if (activeSub === 'all') return true;
    return p.subcategoryId === activeSub;
  });

  if (!category) return null;

  return (
    <main
      className={`min-h-screen pb-16 transition-colors duration-300 ${
        isSindur
          ? 'bg-[#59050E] text-[#FFF7EB] sindur-pattern'
          : 'bg-[#FAF6F0] text-[#241B19]'
      }`}
    >
      {/* Category Hero Banner */}
      <section className="relative overflow-hidden border-b border-current/15">
        <div className="absolute inset-0">
          <img
            src={category.image}
            alt={category.name}
            className="h-full w-full object-cover opacity-25"
          />
          <div
            className={`absolute inset-0 ${
              isSindur
                ? 'bg-gradient-to-b from-[#3D0208]/85 via-[#8F0B19]/75 to-[#59050E]'
                : 'bg-gradient-to-b from-[#FAF6F0]/80 to-[#FAF6F0]'
            }`}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-12 text-center sm:py-16">
          {isSindur && (
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#F0CA6C]/60 bg-[#3D0208]/70 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F0CA6C]">
              <Sparkles className="h-3.5 w-3.5" />
              শুভ বিবাহ · Wedding Collection
            </div>
          )}
          <div
            className={`font-bengali text-lg ${
              isSindur ? 'text-[#F0CA6C]' : 'text-[#5E1922]'
            }`}
          >
            {category.bengaliName}
          </div>
          <h1 className="mt-1 font-display text-4xl font-semibold sm:text-6xl">
            {category.name}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm opacity-85">
            {category.description}
          </p>
        </div>
      </section>

      {/* Subcategory Pills (All Items + Gachkouto, Kulo, Pire, Patasi, Topor...) */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-3 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveSub('all')}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold tracking-wider transition ${
              activeSub === 'all'
                ? isSindur
                  ? 'border-[#F0CA6C] bg-[#F0CA6C] text-[#46030A]'
                  : 'border-[#5E1922] bg-[#5E1922] text-[#FAF6F0]'
                : isSindur
                  ? 'border-[#F0CA6C]/35 text-[#FFF7EB] hover:bg-[#730A15]'
                  : 'border-[#C59B43]/40 text-[#241B19] hover:bg-[#F2EAE0]'
            }`}
          >
            All Items ({products.filter((p) => p.categoryId === category.id).length})
          </button>

          {catSubcats.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setActiveSub(sub.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold tracking-wider transition ${
                activeSub === sub.id
                  ? isSindur
                    ? 'border-[#F0CA6C] bg-[#F0CA6C] text-[#46030A]'
                    : 'border-[#5E1922] bg-[#5E1922] text-[#FAF6F0]'
                  : isSindur
                    ? 'border-[#F0CA6C]/35 text-[#FFF7EB] hover:bg-[#730A15]'
                    : 'border-[#C59B43]/40 text-[#241B19] hover:bg-[#F2EAE0]'
              }`}
            >
              {sub.name}{' '}
              <span className="font-bengali opacity-75">· {sub.bengaliName}</span>
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div
            className={`mt-10 rounded-3xl border p-12 text-center ${
              isSindur
                ? 'border-[#F0CA6C]/30 bg-[#46030A]/60'
                : 'border-[#C59B43]/30 bg-white'
            }`}
          >
            <SlidersHorizontal className="mx-auto h-8 w-8 opacity-60" />
            <h3 className="mt-3 font-display text-2xl font-semibold">
              No items in this subcategory yet
            </h3>
            <p className="mt-1 text-xs opacity-75">
              You can add new products to this category directly from your phone in Admin → Products.
            </p>
            <button
              type="button"
              onClick={() => setActiveSub('all')}
              className={`mt-4 rounded-full px-5 py-2 text-xs font-semibold ${
                isSindur ? 'bg-[#F0CA6C] text-[#46030A]' : 'bg-[#5E1922] text-white'
              }`}
            >
              Show All Items
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className={`group overflow-hidden rounded-2xl border transition hover:-translate-y-0.5 ${
                  isSindur
                    ? 'border-[#F0CA6C]/35 bg-[#730A15]/90 text-[#FFF7EB] shadow-sindur'
                    : 'border-[#C59B43]/30 bg-white text-[#241B19] shadow-sm hover:shadow-luxury'
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-black/15">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {item.trending && (
                    <span
                      className={`absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        isSindur
                          ? 'bg-[#F0CA6C] text-[#46030A]'
                          : 'bg-[#5E1922] text-[#E5C67D]'
                      }`}
                    >
                      Trending
                    </span>
                  )}
                </div>
                <div className="p-3.5">
                  <div
                    className={`font-bengali text-[11px] ${
                      isSindur ? 'text-[#F0CA6C]' : 'text-[#5E1922]/80'
                    }`}
                  >
                    {item.bengaliName}
                  </div>
                  <h3 className="mt-0.5 line-clamp-1 font-display text-lg font-semibold leading-snug">
                    {item.name}
                  </h3>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span
                      className={`text-sm font-bold ${
                        isSindur ? 'text-[#F0CA6C]' : 'text-[#5E1922]'
                      }`}
                    >
                      ₹{Number(item.price).toLocaleString('en-IN')}
                    </span>
                    {item.mrp > item.price && (
                      <span className="text-xs line-through opacity-50">
                        ₹{Number(item.mrp).toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex items-center gap-1">
                    {(item.colors || []).slice(0, 4).map((c, idx) => (
                      <span
                        key={idx}
                        title={c.name}
                        className="h-3.5 w-3.5 rounded-full border border-white/50"
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
