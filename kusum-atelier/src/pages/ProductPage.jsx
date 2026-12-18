import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Clock,
  ShoppingBag,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import SizeScale from '../components/SizeScale';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, categories, addToCart } = useStore();

  const product = products.find((p) => p.id === id);
  const category = categories.find((c) => c.id === product?.categoryId);
  const isSindur = category?.slug === 'subhokusum' || category?.theme === 'sindur';

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0]?.name || 'Default'
  );
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || 'Standard'
  );
  const [addedToast, setAddedToast] = useState(false);

  if (!product) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold">Product not found</h1>
        <Link to="/" className="mt-4 inline-block text-sm underline">
          Return home
        </Link>
      </main>
    );
  }

  const images = (product.images || []).filter(Boolean);

  const handleAdd = (goToOrder = false) => {
    addToCart({
      productId: product.id,
      name: product.name,
      bengaliName: product.bengaliName,
      price: Number(product.price),
      image: images[0],
      color: selectedColor,
      size: selectedSize,
      categoryId: product.categoryId,
      qty: 1,
    });
    if (goToOrder) {
      navigate('/order');
    } else {
      setAddedToast(true);
      setTimeout(() => setAddedToast(false), 2200);
    }
  };

  return (
    <main
      className={`min-h-screen pb-20 ${
        isSindur
          ? 'bg-[#59050E] text-[#FFF7EB] sindur-pattern'
          : 'bg-[#FAF6F0] text-[#241B19]'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-8">
        <Link
          to={`/category/${category?.slug || 'subhokusum'}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider opacity-80 hover:opacity-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {category?.name || 'Collection'}
        </Link>

        <div className="mt-5 grid gap-8 lg:grid-cols-12">
          {/* ★ LEFT: 4 LARGE PRODUCT IMAGES */}
          <div className="lg:col-span-7 space-y-3">
            {/* Main big image */}
            <div
              className={`overflow-hidden rounded-3xl border ${
                isSindur
                  ? 'border-[#F0CA6C]/40 bg-[#46030A]'
                  : 'border-[#C59B43]/30 bg-white'
              }`}
            >
              <img
                src={images[activeImage] || images[0]}
                alt={`${product.name} view ${activeImage + 1}`}
                className="aspect-[4/5] w-full object-cover sm:max-h-[680px]"
              />
            </div>

            {/* All 4 big thumbnail/gallery tiles */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
              {images.slice(0, 4).map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    activeImage === idx
                      ? isSindur
                        ? 'border-[#F0CA6C] scale-[0.99]'
                        : 'border-[#5E1922] scale-[0.99]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="aspect-square w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ★ RIGHT: DETAILS, COLOR, SIZE, INTERACTIVE SCALE, BUTTONS */}
          <div className="lg:col-span-5">
            {isSindur && (
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#F0CA6C] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#46030A]">
                <Sparkles className="h-3 w-3" />
                SubhoKusum Bridal Edition
              </div>
            )}
            <div
              className={`font-bengali text-sm ${
                isSindur ? 'text-[#F0CA6C]' : 'text-[#5E1922]'
              }`}
            >
              {product.bengaliName}
            </div>
            <h1 className="mt-1 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <span
                className={`text-2xl font-bold ${
                  isSindur ? 'text-[#F0CA6C]' : 'text-[#5E1922]'
                }`}
              >
                ₹{Number(product.price).toLocaleString('en-IN')}
              </span>
              {product.mrp > product.price && (
                <span className="text-sm line-through opacity-50">
                  ₹{Number(product.mrp).toLocaleString('en-IN')}
                </span>
              )}
              <span className="text-[11px] opacity-75">Inclusive of taxes</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed opacity-90">
              {product.description}
            </p>

            {/* Fabric & Delivery Pills */}
            <div
              className={`mt-4 flex flex-wrap gap-2 text-xs ${
                isSindur ? 'text-[#F3D9C6]' : 'text-[#5C4B47]'
              }`}
            >
              {product.fabric && (
                <span className="rounded-full border border-current/25 px-3 py-1">
                  {product.fabric}
                </span>
              )}
              {product.deliveryDays && (
                <span className="inline-flex items-center gap-1 rounded-full border border-current/25 px-3 py-1">
                  <Clock className="h-3.5 w-3.5" />
                  Est. {product.deliveryDays}
                </span>
              )}
            </div>

            {/* Color Options */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-6">
                <div className="text-xs font-semibold uppercase tracking-[0.14em]">
                  Color: <span className="opacity-80">{selectedColor}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {product.colors.map((c) => {
                    const active = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                          active
                            ? isSindur
                              ? 'border-[#F0CA6C] bg-[#730A15] ring-1 ring-[#F0CA6C]'
                              : 'border-[#5E1922] bg-white ring-1 ring-[#5E1922]'
                            : 'border-current/25 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <span
                          className="h-4 w-4 rounded-full border border-black/20"
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Options */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-6">
                <div className="text-xs font-semibold uppercase tracking-[0.14em]">
                  Select Size: <span className="opacity-80">{selectedSize}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-12 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                          active
                            ? isSindur
                              ? 'border-[#F0CA6C] bg-[#F0CA6C] text-[#46030A]'
                              : 'border-[#5E1922] bg-[#5E1922] text-white'
                            : 'border-current/25 opacity-85 hover:opacity-100'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ★ Interactive Measurement Scale */}
            <SizeScale
              selectedSize={selectedSize}
              measurements={product.measurements}
              isSindur={isSindur}
            />

            {/* CTA Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleAdd(false)}
                className={`inline-flex items-center justify-center gap-2 rounded-full border py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                  isSindur
                    ? 'border-[#F0CA6C] text-[#F0CA6C] hover:bg-[#730A15]'
                    : 'border-[#5E1922] text-[#5E1922] hover:bg-[#F2EAE0]'
                }`}
              >
                {addedToast ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleAdd(true)}
                className={`inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.14em] shadow-lg transition ${
                  isSindur
                    ? 'bg-[#F0CA6C] text-[#46030A] hover:brightness-105'
                    : 'bg-[#5E1922] text-[#FAF6F0] hover:bg-[#730A15]'
                }`}
              >
                <Zap className="h-4 w-4" />
                Order Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
