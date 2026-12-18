import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import CloudinaryUpload from '../components/CloudinaryUpload';

// ★ VERIFIED OWNER WHATSAPP & PAYMENT DETAILS
const OWNER_WHATSAPP = '918420783898';
const OWNER_PAYEE_NAME = 'Pika Manna';
// Double-check your exact PhonePe UPI ID suffix (@ybl, @ibl, or @axl) in PhonePe → Profile → UPI IDs
const OWNER_UPI_ID = '8420783898@ybl';

export default function OrderPage() {
  const { config, cart, updateCartQty, removeFromCart, clearCart, addOrder } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [mapsLink, setMapsLink] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [referenceImage, setReferenceImage] = useState('');
  const [paymentScreenshot, setPaymentScreenshot] = useState('');
  const [showCustom, setShowCustom] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [error, setError] = useState('');

  const activeUpiId =
    config.upiId && config.upiId !== 'yourname@upi' ? config.upiId : OWNER_UPI_ID;
  const activePayee =
    config.upiPayeeName && config.upiPayeeName !== 'Kusum Atelier'
      ? config.upiPayeeName
      : OWNER_PAYEE_NAME;

  const subtotal = cart.reduce((sum, i) => sum + Number(i.price) * i.qty, 0);
  const upiIntentUrl = `upi://pay?pa=${encodeURIComponent(activeUpiId)}&pn=${encodeURIComponent(activePayee)}&am=${subtotal}&cu=INR`;
  const qrUrl =
    config.upiQrImageUrl ||
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiIntentUrl)}`;

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(activeUpiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 1800);
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('GPS not supported here. You can skip or paste a Maps link.');
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setMapsLink(`https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`);
        setLocLoading(false);
      },
      () => {
        setError('Could not read GPS. Please allow location or paste your Maps link.');
        setLocLoading(false);
      }
    );
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setError('');
    if (cart.length === 0) return setError('Your cart is empty.');
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      return setError('Please enter your name, phone number, and address.');
    }

    const saved = addOrder({
      items: cart,
      total: subtotal,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      mapsLink: mapsLink.trim(),
      customNote: customNote.trim(),
      referenceImage,
      paymentScreenshot,
    });

    const itemLines = cart
      .map((i, idx) => `${idx + 1}. ${i.name} (${i.color}, ${i.size}) x${i.qty} = ₹${i.price * i.qty}`)
      .join('\n');

    const payLine = paymentScreenshot?.startsWith('http')
      ? paymentScreenshot
      : paymentScreenshot
        ? 'Attached (check Admin Panel)'
        : 'Will share on WhatsApp';

    const refLine = referenceImage?.startsWith('http')
      ? referenceImage
      : referenceImage
        ? 'Attached (check Admin Panel)'
        : 'None';

    const message =
      `NEW ORDER - ${config.brandName}\n` +
      `Order ID: ${saved.id}\n\n` +
      `${itemLines}\n\n` +
      `Total: ₹${subtotal.toLocaleString('en-IN')}\n` +
      `Payment Screenshot: ${payLine}\n\n` +
      `Name: ${customerName.trim()}\n` +
      `Phone: ${phone.trim()}\n` +
      `Address: ${address.trim()}\n` +
      `Maps: ${mapsLink.trim() || 'Not shared'}\n` +
      (customNote.trim() ? `\nCustom Note: ${customNote.trim()}` : '') +
      (referenceImage ? `\nReference Pic: ${refLine}` : '');

    // Always sends straight to your WhatsApp number (918420783898)
    const waUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(message)}`;

    setSubmittedOrder({ ...saved, waUrl });
    clearCart();
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  if (submittedOrder) {
    return (
      <main className="mx-auto max-w-md px-5 py-16 text-center">
        <div className="rounded-3xl border border-[#C59B43]/35 bg-white p-8 shadow-sm">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
          <h1 className="mt-3 font-display text-3xl font-semibold">Order Ready · {submittedOrder.id}</h1>
          <p className="mt-2 text-sm text-[#5C4B47]">
            Tap below to send your order details to {activePayee} on WhatsApp.
          </p>
          <a
            href={submittedOrder.waUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-sm font-semibold text-[#0B2E16]"
          >
            <MessageCircle className="h-5 w-5" />
            Send on WhatsApp
          </a>
          <Link to="/" className="mt-5 inline-block text-xs font-semibold text-[#5E1922] underline">
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF6F0] px-4 py-8 pb-20 sm:px-6">
      <div className="mx-auto max-w-xl">
        <h1 className="font-display text-3xl font-semibold">Checkout</h1>
        <p className="mt-1 text-xs text-[#5C4B47]">Quick 3-step order — finishes on WhatsApp.</p>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-[#C59B43]/30 bg-white p-10 text-center">
            <ShoppingBag className="mx-auto h-9 w-9 text-[#C59B43]" />
            <p className="mt-3 font-display text-2xl font-semibold">Your cart is empty</p>
            <Link
              to="/category/subhokusum"
              className="mt-5 inline-flex rounded-full bg-[#5E1922] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Browse Collections
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="mt-6 space-y-5">
            {/* Compact Cart Summary */}
            <div className="rounded-2xl border border-[#C59B43]/25 bg-white p-4">
              <div className="divide-y divide-[#C59B43]/15">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                    <img src={item.image} alt={item.name} className="h-14 w-12 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-display text-base font-semibold">{item.name}</div>
                      <div className="text-[11px] text-[#5C4B47]">{item.color} · {item.size}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B43]/35 px-2 py-0.5 text-xs">
                        <button type="button" onClick={() => updateCartQty(idx, -1)}><Minus className="h-3 w-3" /></button>
                        <span className="font-semibold">{item.qty}</span>
                        <button type="button" onClick={() => updateCartQty(idx, 1)}><Plus className="h-3 w-3" /></button>
                      </div>
                      <span className="w-16 text-right text-xs font-bold text-[#5E1922]">
                        ₹{(item.price * item.qty).toLocaleString('en-IN')}
                      </span>
                      <button type="button" onClick={() => removeFromCart(idx)} className="text-red-700/70">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#C59B43]/20 pt-3">
                <span className="text-xs font-medium text-[#5C4B47]">Total Amount</span>
                <span className="font-display text-2xl font-bold text-[#5E1922]">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="space-y-3 rounded-2xl border border-[#C59B43]/25 bg-white p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E1922]">
                Delivery Details
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#5E1922]"
                />
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="WhatsApp Number *"
                  className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#5E1922]"
                />
              </div>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Full Address with Pincode *"
                className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#5E1922]"
              />
              <div className="flex items-center gap-2">
                <input
                  value={mapsLink}
                  onChange={(e) => setMapsLink(e.target.value)}
                  placeholder="Google Maps pin (optional)"
                  className="flex-1 rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-xs outline-none focus:border-[#5E1922]"
                />
                <button
                  type="button"
                  onClick={handleGetLocation}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#F2EAE0] px-3 py-2 text-[11px] font-semibold text-[#5E1922]"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {locLoading ? '...' : 'GPS Pin'}
                </button>
              </div>

              {/* Optional Customization Accordion */}
              <button
                type="button"
                onClick={() => setShowCustom(!showCustom)}
                className="flex w-full items-center justify-between border-t border-[#C59B43]/20 pt-3 text-xs font-medium text-[#5E1922]"
              >
                <span>Add customization note or reference photo (optional)</span>
                <ChevronDown className={`h-4 w-4 transition ${showCustom ? 'rotate-180' : ''}`} />
              </button>
              {showCustom && (
                <div className="space-y-3 pt-1">
                  <textarea
                    rows={2}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="Names, wedding date, color tweaks, or measurements..."
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3.5 py-2 text-xs outline-none"
                  />
                  <CloudinaryUpload
                    compact
                    label="Reference Photo"
                    value={referenceImage}
                    onChange={setReferenceImage}
                  />
                </div>
              )}
            </div>

            {/* Light UPI Payment Card */}
            <div className="space-y-3 rounded-2xl border border-[#C59B43]/25 bg-white p-4 text-center">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E1922]">
                Pay {activePayee} via UPI
              </div>
              <img src={qrUrl} alt="UPI QR" className="mx-auto h-36 w-36 rounded-xl border border-[#C59B43]/25 p-1.5" />
              <div className="flex items-center justify-center gap-2">
                <code className="rounded-lg bg-[#FAF6F0] px-3 py-1 text-xs font-semibold">{activeUpiId}</code>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#C59B43]/35 px-2.5 py-1 text-xs"
                >
                  <Copy className="h-3 w-3" />
                  {copiedUpi ? 'Copied' : 'Copy'}
                </button>
              </div>
              <a href={upiIntentUrl} className="inline-block text-xs font-semibold text-[#5E1922] underline">
                Open GPay / PhonePe / Paytm
              </a>
              <div className="text-left pt-1">
                <CloudinaryUpload
                  compact
                  label="Attach Payment Screenshot (optional here — or send in WhatsApp)"
                  value={paymentScreenshot}
                  onChange={setPaymentScreenshot}
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">{error}</p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5E1922] py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#FAF6F0] shadow-lg transition hover:bg-[#730A15]"
            >
              <MessageCircle className="h-4 w-4 text-[#E5C67D]" />
              Place Order on WhatsApp
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
