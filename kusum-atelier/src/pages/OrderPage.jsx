import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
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

export default function OrderPage() {
  const {
    config,
    cart,
    updateCartQty,
    removeFromCart,
    clearCart,
    addOrder,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [mapsLink, setMapsLink] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [referenceImage, setReferenceImage] = useState('');
  const [paymentScreenshot, setPaymentScreenshot] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [error, setError] = useState('');

  const subtotal = cart.reduce((sum, i) => sum + Number(i.price) * i.qty, 0);

  const upiIntentUrl = `upi://pay?pa=${encodeURIComponent(
    config.upiId
  )}&pn=${encodeURIComponent(config.upiPayeeName)}&am=${subtotal}&cu=INR`;

  const qrUrl =
    config.upiQrImageUrl ||
    `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
      upiIntentUrl
    )}`;

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(config.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 1800);
  };

  // ★ Auto-detect exact GPS location for Google Maps link
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('Location is not supported in this browser. Paste a Google Maps link instead.');
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setMapsLink(`https://maps.google.com/?q=${latitude},${longitude}`);
        setLocLoading(false);
      },
      () => {
        setError('Could not access GPS. Please paste your Google Maps pin link manually.');
        setLocLoading(false);
      }
    );
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setError('');
    if (cart.length === 0) {
      setError('Your cart is empty. Please add an item first.');
      return;
    }
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setError('Please fill your name, contact number, and full address.');
      return;
    }
    if (!paymentScreenshot) {
      setError('Please attach your UPI payment screenshot before placing the order.');
      return;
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
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.name} | Color: ${i.color} | Size: ${i.size} | Qty: ${
            i.qty
          } | ₹${i.price * i.qty}`
      )
      .join('\n');

    const refLine = referenceImage?.startsWith('http')
      ? referenceImage
      : referenceImage
        ? 'Attached (check Admin Panel)'
        : 'None';

    const payLine = paymentScreenshot?.startsWith('http')
      ? paymentScreenshot
      : 'Attached (check Admin Panel)';

    const message =
      `🌸 *NEW ORDER — ${config.brandName}*\n` +
      `Order ID: ${saved.id}\n\n` +
      `*Items:*\n${itemLines}\n\n` +
      `*Total Paid via UPI:* ₹${subtotal.toLocaleString('en-IN')}\n` +
      `*Payment Screenshot:* ${payLine}\n\n` +
      `*Customer Details:*\n` +
      `Name: ${customerName.trim()}\n` +
      `Phone: ${phone.trim()}\n` +
      `Address: ${address.trim()}\n` +
      `Google Maps: ${mapsLink.trim() || 'Not provided'}\n\n` +
      `*Customization Note:* ${customNote.trim() || 'None'}\n` +
      `*Reference Picture:* ${refLine}`;

    const waUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setSubmittedOrder({ ...saved, waUrl });
    clearCart();
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  if (submittedOrder) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-16 text-center">
        <div className="rounded-3xl border border-[#C59B43]/40 bg-white p-8 shadow-luxury">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h1 className="mt-4 font-display text-3xl font-semibold text-[#241B19]">
            Order Placed · {submittedOrder.id}
          </h1>
          <p className="mt-2 text-sm text-[#5C4B47]">
            Your order is saved and ready to send on WhatsApp. If WhatsApp did not open automatically, tap the button below to confirm your order with us.
          </p>
          <a
            href={submittedOrder.waUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-[#0B2E16]"
          >
            <MessageCircle className="h-5 w-5" />
            Send Order on WhatsApp
          </a>
          <div className="mt-6">
            <Link to="/" className="text-xs font-semibold uppercase tracking-wider text-[#5E1922] underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF6F0] px-4 py-8 pb-20 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">
          Checkout & Customization
        </h1>
        <p className="mt-1 text-sm text-[#5C4B47]">
          Review your items, add custom requests, pay via UPI, and send your order directly to our WhatsApp.
        </p>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-[#C59B43]/30 bg-white p-12 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#C59B43]" />
            <p className="mt-3 font-display text-2xl font-semibold">
              Your cart is empty
            </p>
            <Link
              to="/category/subhokusum"
              className="mt-5 inline-flex rounded-full bg-[#5E1922] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Browse SubhoKusum
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* LEFT: Cart + Customization + Customer Form */}
            <div className="space-y-6 lg:col-span-7">
              {/* Cart Items */}
              <div className="rounded-2xl border border-[#C59B43]/30 bg-white p-5">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5E1922]">
                  1. Selected Items ({cart.length})
                </h2>
                <div className="mt-4 divide-y divide-[#C59B43]/15">
                  {cart.map((item, idx) => (
                    <div key={idx} className="flex gap-3.5 py-3.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-16 shrink-0 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="font-display text-lg font-semibold leading-tight">
                          {item.name}
                        </div>
                        <div className="mt-0.5 text-xs text-[#5C4B47]">
                          {item.color} · Size {item.size}
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B43]/40 px-2 py-0.5">
                            <button
                              type="button"
                              onClick={() => updateCartQty(idx, -1)}
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="text-xs font-semibold">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(idx, 1)}
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-[#5E1922]">
                              ₹{(item.price * item.qty).toLocaleString('en-IN')}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(idx)}
                              className="text-red-700/70 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customization + Reference Picture */}
              <div className="rounded-2xl border border-[#C59B43]/30 bg-white p-5 space-y-4">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5E1922]">
                  2. Customization & Reference Picture (Optional)
                </h2>
                <div>
                  <label className="mb-1.5 block text-xs font-medium">
                    Write custom instructions (name, wedding date, motif color, fit notes)
                  </label>
                  <textarea
                    rows={3}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="Example: Please paint couple names 'Riya & Arjun' and date 14 Feb 2027 in gold on the kulo..."
                    className="w-full rounded-xl border border-[#C59B43]/40 bg-[#FAF6F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#5E1922]"
                  />
                </div>
                <CloudinaryUpload
                  label="Upload Reference Picture"
                  helperText="Upload any design inspiration image from your phone"
                  value={referenceImage}
                  onChange={setReferenceImage}
                />
              </div>

              {/* Customer Delivery Form + Google Maps Exact Pin */}
              <div className="rounded-2xl border border-[#C59B43]/30 bg-white p-5 space-y-4">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5E1922]">
                  3. Delivery Details & Google Maps Location
                </h2>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium">Full Name *</label>
                    <input
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#C59B43]/40 bg-[#FAF6F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#5E1922]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-[#C59B43]/40 bg-[#FAF6F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#5E1922]"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">
                    Full Postal Address (House No, Street, Landmark, Pincode) *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House/Flat no, Road, Area, City, State, PIN"
                    className="w-full rounded-xl border border-[#C59B43]/40 bg-[#FAF6F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#5E1922]"
                  />
                </div>
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <label className="text-xs font-medium">
                      Exact Address with Google Maps
                    </label>
                    <button
                      type="button"
                      onClick={handleGetLocation}
                      className="inline-flex items-center gap-1 rounded-full bg-[#5E1922] px-3 py-1 text-[11px] font-semibold text-white"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      {locLoading ? 'Detecting...' : 'Use Current GPS Pin'}
                    </button>
                  </div>
                  <input
                    value={mapsLink}
                    onChange={(e) => setMapsLink(e.target.value)}
                    placeholder="https://maps.google.com/?q=..."
                    className="w-full rounded-xl border border-[#C59B43]/40 bg-[#FAF6F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#5E1922]"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT: UPI PAYMENT + SCREENSHOT + PLACE ORDER */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 space-y-5 rounded-3xl border border-[#C59B43]/45 bg-white p-5 shadow-luxury sm:p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5E1922]">
                  4. Full Payment via UPI
                </h2>

                <div className="flex items-center justify-between rounded-xl bg-[#F2EAE0] px-4 py-3">
                  <span className="text-xs font-medium">Order Total</span>
                  <span className="font-display text-2xl font-bold text-[#5E1922]">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>

                {/* QR & UPI ID */}
                <div className="text-center">
                  <img
                    src={qrUrl}
                    alt="UPI QR Code"
                    className="mx-auto h-44 w-44 rounded-2xl border border-[#C59B43]/30 p-2"
                  />
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <code className="rounded-lg bg-[#FAF6F0] px-3 py-1.5 text-xs font-semibold">
                      {config.upiId}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#C59B43]/40 px-2.5 py-1.5 text-xs font-medium"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedUpi ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <a
                    href={upiIntentUrl}
                    className="mt-3 inline-block text-xs font-semibold text-[#5E1922] underline"
                  >
                    Tap to open PhonePe / GPay / Paytm
                  </a>
                </div>

                {/* Upload Payment Screenshot */}
                <CloudinaryUpload
                  label="Attach Payment Screenshot *"
                  helperText="Pay full amount above, take screenshot & upload here"
                  value={paymentScreenshot}
                  onChange={setPaymentScreenshot}
                />

                {error && (
                  <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5E1922] py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#FAF6F0] shadow-lg transition hover:bg-[#730A15]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E5C67D]" />
                  Confirm & Send Order on WhatsApp
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
