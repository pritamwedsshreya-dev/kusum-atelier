import React, { useState } from 'react';
import {
  ClipboardList,
  FolderPlus,
  Lock,
  MessageCircle,
  Package,
  Plus,
  Settings,
  Trash2,
  Users,
  Download,
  Upload,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DEFAULT_MEASUREMENTS, DECOR_MEASUREMENTS } from '../data/seedData';
import CloudinaryUpload from '../components/CloudinaryUpload';

const ORDER_STATUSES = [
  'New',
  'Assigned to Designer',
  'In Progress',
  'Ready for Delivery',
  'Dispatched',
];

export default function AdminPage() {
  const {
    config,
    setConfig,
    categories,
    setCategories,
    subcategories,
    setSubcategories,
    products,
    setProducts,
    designers,
    setDesigners,
    orders,
    updateOrder,
    deleteOrder,
    exportBackup,
    importBackup,
    resetToDefaults,
  } = useStore();

  const [pinInput, setPinInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState('');
  const [tab, setTab] = useState('orders'); // orders | cloudinary | products | categories | designers | settings

    const [editingProdId, setEditingProdId] = useState(null);
  // Product form state (direct upload OR pick from Cloudinary!)
  const [newProd, setNewProd] = useState({
    name: '',
    bengaliName: '',
    categoryId: categories[0]?.id || 'subhokusum',
    subcategoryId: '',
    price: '',
    mrp: '',
    fabric: '',
    deliveryDays: '7–10 days',
    description: '',
    image1: '',
    image2: '',
    image3: '',
    image4: '',
    colorNames: 'Sindur Crimson:#8F0B19, Ivory Gold:#FAF6F0',
    sizes: 'S, M, L, XL, XXL',
    measurementType: 'garment',
    trending: false,
  });

  // Category / Subcategory state
  const [newCat, setNewCat] = useState({
    name: '',
    bengaliName: '',
    subtitle: '',
    description: '',
    image: '',
  });
  const [newSub, setNewSub] = useState({
    categoryId: 'subhokusum',
    name: '',
    bengaliName: '',
  });

  // Designer state
  const [newDes, setNewDes] = useState({
    name: '',
    whatsapp: '',
    specialty: '',
    ratePerItem: '',
    deliveryTime: '',
    notes: '',
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (pinInput === String(config.adminPin)) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('Incorrect PIN (default PIN is 1234 — change it in Settings).');
    }
  };

  const startEditProduct = (p) => {
    setEditingProdId(p.id);
    setNewProd({
      name: p.name || '',
      bengaliName: p.bengaliName || '',
      categoryId: p.categoryId || 'subhokusum',
      subcategoryId: p.subcategoryId || '',
      price: p.price || '',
      mrp: p.mrp || '',
      fabric: p.fabric || '',
      deliveryDays: p.deliveryDays || '7–10 days',
      description: p.description || '',
      image1: p.images?.[0] || '',
      image2: p.images?.[1] || '',
      image3: p.images?.[2] || '',
      image4: p.images?.[3] || '',
      colorNames: (p.colors || []).map((c) => `${c.name}:${c.hex}`).join(', '),
      sizes: (p.sizes || []).join(', '),
      measurementType: p.measurementType || 'garment',
      trending: Boolean(p.trending),
    });
  };

  // ★ SEND ORDER DETAILS TO SELECTED DESIGNER'S WHATSAPP!
  const sendToDesignerWhatsApp = (order, designer) => {
    const itemLines = order.items
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.name} | Color: ${i.color} | Size: ${i.size} | Qty: ${
            i.qty
          }`
      )
      .join('\n');

    const refLine = order.referenceImage?.startsWith('http')
      ? order.referenceImage
      : order.referenceImage
        ? 'Attached in Admin Panel'
        : 'None';

    const msg =
      `🎨 *NEW WORK ASSIGNMENT — ${config.brandName}*\n` +
      `Order ID: ${order.id}\n` +
      `Assigned To: ${designer.name}\n` +
      `Agreed Rate: ${designer.ratePerItem}\n` +
      `Target Time: ${designer.deliveryTime}\n\n` +
      `*Items to Make:*\n${itemLines}\n\n` +
      `*Customer Customization:* ${order.customNote || 'Standard design'}\n` +
      `*Reference Picture:* ${refLine}\n\n` +
      `Please reply when ready so our delivery partner can pick it up.`;

    updateOrder(order.id, {
      assignedDesignerId: designer.id,
      status: 'Assigned to Designer',
    });

    const cleanPhone = String(designer.whatsapp).replace(/[^0-9]/g, '');
    window.open(
      `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) return;
    const colors = newProd.colorNames
      .split(',')
      .map((pair) => {
        const [n, h] = pair.split(':').map((s) => s.trim());
        return n ? { name: n, hex: h || '#5E1922' } : null;
      })
      .filter(Boolean);
    const sizes = newProd.sizes
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const images = [
      newProd.image1,
      newProd.image2,
      newProd.image3,
      newProd.image4,
    ].filter(Boolean);

    const payload = {
      id:
        editingProdId ||
        `${newProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()
          .toString()
          .slice(-4)}`,
      name: newProd.name,
      bengaliName: newProd.bengaliName,
      categoryId: newProd.categoryId,
      subcategoryId: newProd.subcategoryId,
      price: Number(newProd.price),
      mrp: Number(newProd.mrp || newProd.price),
      fabric: newProd.fabric,
      deliveryDays: newProd.deliveryDays,
      description: newProd.description,
      trending: newProd.trending,
      inStock: true,
      images:
        images.length > 0
          ? images
          : [
              'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80',
            ],
      colors,
      sizes: sizes.length > 0 ? sizes : ['Standard'],
      measurementType: newProd.measurementType,
      measurements:
        newProd.measurementType === 'garment'
          ? DEFAULT_MEASUREMENTS
          : DECOR_MEASUREMENTS,
    };

    if (editingProdId) {
      setProducts((prev) => prev.map((p) => (p.id === editingProdId ? payload : p)));
    } else {
      setProducts((prev) => [payload, ...prev]);
    }

    setEditingProdId(null);
    setNewProd({
      ...newProd,
      name: '',
      bengaliName: '',
      price: '',
      mrp: '',
      description: '',
      image1: '',
      image2: '',
      image3: '',
      image4: '',
    });
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCat.name) return;
    const slug = newCat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    setCategories((prev) => [
      ...prev,
      {
        id: slug,
        slug,
        name: newCat.name,
        bengaliName: newCat.bengaliName,
        subtitle: newCat.subtitle,
        description: newCat.description,
        theme: 'default',
        featured: false,
        image:
          newCat.image ||
          'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80',
      },
    ]);
    setNewCat({ name: '', bengaliName: '', subtitle: '', description: '', image: '' });
  };

  const handleUpdateCategoryImage = (catId, url) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === catId ? { ...c, image: url } : c))
    );
  };

  const handleAddSubcategory = (e) => {
    e.preventDefault();
    if (!newSub.name) return;
    const id = newSub.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    setSubcategories((prev) => [...prev, { id, ...newSub }]);
    setNewSub({ ...newSub, name: '', bengaliName: '' });
  };

  const handleAddDesigner = (e) => {
    e.preventDefault();
    if (!newDes.name || !newDes.whatsapp) return;
    setDesigners((prev) => [...prev, { id: `des-${Date.now()}`, ...newDes }]);
    setNewDes({
      name: '',
      whatsapp: '',
      specialty: '',
      ratePerItem: '',
      deliveryTime: '',
      notes: '',
    });
  };

  const handleUpdateProcessImage = (idx, url) => {
    setConfig((prev) => {
      const next = [...(prev.processImages || ['', '', ''])];
      next[idx] = url;
      return { ...prev, processImages: next };
    });
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importBackup(JSON.parse(reader.result));
        alert('Store backup imported successfully!');
      } catch {
        alert('Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  if (!unlocked) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-[#FAF6F0] px-5 py-12">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-3xl border border-[#C59B43]/40 bg-white p-7 text-center shadow-luxury"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5E1922] text-[#E5C67D]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-semibold">
            Owner Admin Panel
          </h1>
          <p className="mt-1 text-xs text-[#5C4B47]">
            Enter your PIN to manage orders, Cloudinary images, display banners, designers & products. (Default PIN: 1234)
          </p>
          <input
            type="password"
            inputMode="numeric"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Enter Admin PIN"
            className="mt-5 w-full rounded-xl border border-[#C59B43]/40 bg-[#FAF6F0] px-4 py-3 text-center text-lg tracking-widest outline-none focus:border-[#5E1922]"
          />
          {pinError && <p className="mt-2 text-xs text-red-700">{pinError}</p>}
          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-[#5E1922] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
          >
            Unlock Dashboard
          </button>
        </form>
      </main>
    );
  }

  const tabs = [
    { id: 'orders', label: `Orders (${orders.length})`, icon: ClipboardList },
    { id: 'products', label: `Products (${products.length})`, icon: Package },
    { id: 'categories', label: 'Categories & Heroes', icon: FolderPlus },
    { id: 'designers', label: `Designers (${designers.length})`, icon: Users },
    { id: 'settings', label: 'Site Images & Settings', icon: Settings },
  ];

  return (
    <main className="min-h-screen bg-[#FAF6F0] px-4 py-6 pb-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-semibold">
              Store Admin Dashboard
            </h1>
            <p className="text-xs text-[#5C4B47]">
              Upload directly to Cloudinary · Change every display & hero image from your phone
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={exportBackup}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B43]/50 bg-white px-3.5 py-2 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5" /> Backup
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C59B43]/50 bg-white px-3.5 py-2 text-xs font-semibold">
              <Upload className="h-3.5 w-3.5" /> Restore
              <input
                type="file"
                accept=".json"
                onChange={handleImportFile}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Mobile-Friendly Tab Strip */}
        <div className="mt-5 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  tab === t.id
                    ? 'bg-[#5E1922] text-[#FAF6F0]'
                    : 'border border-[#C59B43]/35 bg-white text-[#241B19]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* ============ ORDERS TAB ============ */}
        {tab === 'orders' && (
          <div className="mt-6 space-y-4">
            {orders.length === 0 ? (
              <div className="rounded-2xl border border-[#C59B43]/30 bg-white p-10 text-center text-sm text-[#5C4B47]">
                No orders yet in this browser. When a customer places an order, it appears here and also arrives on your WhatsApp!
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-[#C59B43]/35 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-xl font-bold text-[#5E1922]">
                          {order.id}
                        </span>
                        <span className="rounded-full bg-[#F2EAE0] px-2.5 py-0.5 text-[11px] font-semibold">
                          {order.status}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-[#5C4B47]">
                        {order.customerName} · {order.phone} · ₹
                        {Number(order.total).toLocaleString('en-IN')}
                      </div>
                      <div className="mt-0.5 text-xs text-[#5C4B47]">
                        {order.address}
                      </div>
                      {order.mapsLink && (
                        <a
                          href={order.mapsLink}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 inline-block text-xs font-semibold text-blue-700 underline"
                        >
                          Open Google Maps Pin
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrder(order.id, { status: e.target.value })
                        }
                        className="rounded-lg border border-[#C59B43]/40 bg-[#FAF6F0] px-2.5 py-1.5 text-xs"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => deleteOrder(order.id)}
                        className="rounded-lg p-1.5 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl bg-[#FAF6F0] p-3 text-xs space-y-1">
                    {order.items.map((it, idx) => (
                      <div key={idx}>
                        • {it.name} ({it.color}, {it.size}) × {it.qty}
                      </div>
                    ))}
                    {order.customNote && (
                      <div className="pt-1 font-medium text-[#5E1922]">
                        Customization: {order.customNote}
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-3">
                    {order.paymentScreenshot && (
                      <div>
                        <div className="mb-1 text-[10px] font-semibold uppercase">
                          Payment Screenshot
                        </div>
                        <img
                          src={order.paymentScreenshot}
                          alt="Payment"
                          className="h-24 rounded-lg border object-cover"
                        />
                      </div>
                    )}
                    {order.referenceImage && (
                      <div>
                        <div className="mb-1 text-[10px] font-semibold uppercase">
                          Reference Pic
                        </div>
                        <img
                          src={order.referenceImage}
                          alt="Reference"
                          className="h-24 rounded-lg border object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div className="mt-4 border-t border-[#C59B43]/20 pt-3">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#5E1922]">
                      Assign & Send Order to Designer on WhatsApp:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {designers.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => sendToDesignerWhatsApp(order, d)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                            order.assignedDesignerId === d.id
                              ? 'bg-[#25D366] text-[#0B2E16]'
                              : 'bg-[#5E1922] text-white hover:bg-[#730A15]'
                          }`}
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          {d.name} ({d.ratePerItem})
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ============ PRODUCTS TAB (DIRECT UPLOAD + EDIT) ============ */}
        {tab === 'products' && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveProduct}
              className="space-y-3 rounded-2xl border border-[#C59B43]/35 bg-white p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold">
                  {editingProdId ? 'Edit Product' : 'Add Product'}
                </h2>
                {editingProdId && (
                  <button
                    type="button"
                    onClick={() => setEditingProdId(null)}
                    className="text-xs underline text-[#5E1922]"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <input
                required
                placeholder="Product Name"
                value={newProd.name}
                onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
              />
              <input
                placeholder="Bengali Name (optional)"
                value={newProd.bengaliName}
                onChange={(e) =>
                  setNewProd({ ...newProd, bengaliName: e.target.value })
                }
                className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newProd.categoryId}
                  onChange={(e) =>
                    setNewProd({ ...newProd, categoryId: e.target.value })
                  }
                  className="rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={newProd.subcategoryId}
                  onChange={(e) =>
                    setNewProd({ ...newProd, subcategoryId: e.target.value })
                  }
                  className="rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                >
                  <option value="">Subcategory</option>
                  {subcategories
                    .filter((s) => s.categoryId === newProd.categoryId)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  type="number"
                  placeholder="Selling Price (₹)"
                  value={newProd.price}
                  onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                  className="rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  placeholder="MRP (₹)"
                  value={newProd.mrp}
                  onChange={(e) => setNewProd({ ...newProd, mrp: e.target.value })}
                  className="rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                />
              </div>

              {/* ★ 4 DIRECT UPLOAD SLOTS → CLOUDINARY */}
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5E1922]">
                Upload 4 Product Photos (Saves to Cloudinary)
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {['image1', 'image2', 'image3', 'image4'].map((key, idx) => (
                  <CloudinaryUpload
                    key={key}
                    compact
                    label={`Photo ${idx + 1}`}
                    value={newProd[key]}
                    onChange={(url) =>
                      setNewProd((prev) => ({ ...prev, [key]: url }))
                    }
                  />
                ))}
              </div>

              <input
                placeholder="Colors (Name:#Hex, Name:#Hex)"
                value={newProd.colorNames}
                onChange={(e) =>
                  setNewProd({ ...newProd, colorNames: e.target.value })
                }
                className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-xs"
              />
              <input
                placeholder="Sizes (e.g. S, M, L, XL, XXL)"
                value={newProd.sizes}
                onChange={(e) => setNewProd({ ...newProd, sizes: e.target.value })}
                className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-xs"
              />
              <textarea
                rows={2}
                placeholder="Product description"
                value={newProd.description}
                onChange={(e) =>
                  setNewProd({ ...newProd, description: e.target.value })
                }
                className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
              />
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={newProd.trending}
                  onChange={(e) =>
                    setNewProd({ ...newProd, trending: e.target.checked })
                  }
                />
                Show in Trending on Home Page
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-[#5E1922] py-3 text-xs font-semibold uppercase tracking-wider text-white"
              >
                {editingProdId ? 'Save Changes' : '+ Add Product'}
              </button>
            </form>

            <div className="space-y-2.5 lg:col-span-7">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#C59B43]/25 bg-white p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-14 w-12 rounded-lg object-cover"
                    />
                    <div>
                      <div className="font-display text-lg font-semibold leading-tight">
                        {p.name}
                      </div>
                      <div className="text-xs text-[#5C4B47]">
                        ₹{Number(p.price).toLocaleString('en-IN')} · {p.categoryId}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEditProduct(p)}
                      className="rounded-lg border border-[#C59B43]/40 px-2.5 py-1 text-xs font-semibold text-[#5E1922]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setProducts((prev) => prev.filter((x) => x.id !== p.id))
                      }
                      className="rounded-lg p-2 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============ CATEGORIES & EDITABLE HERO IMAGES ============ */}
        {tab === 'categories' && (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl border border-[#C59B43]/35 bg-white p-5">
              <h2 className="font-display text-2xl font-semibold">
                Change Category Hero Images (Direct Upload)
              </h2>
              <p className="mt-1 text-xs text-[#5C4B47]">
                Upload a new hero/banner image for any category straight to Cloudinary.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-[#C59B43]/25 bg-[#FAF6F0] p-3 space-y-2"
                  >
                    <div className="font-display text-lg font-semibold">
                      {c.name}
                    </div>
                    <CloudinaryUpload
                      compact
                      value={c.image}
                      onChange={(url) => handleUpdateCategoryImage(c.id, url)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4 rounded-2xl border border-[#C59B43]/35 bg-white p-5">
                <h2 className="font-display text-2xl font-semibold">
                  Add New Category
                </h2>
                <form onSubmit={handleAddCategory} className="space-y-2.5">
                  <input
                    required
                    placeholder="Category Name"
                    value={newCat.name}
                    onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Bengali Name"
                    value={newCat.bengaliName}
                    onChange={(e) =>
                      setNewCat({ ...newCat, bengaliName: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                  />
                  <CloudinaryUpload
                    label="Upload Category Hero Image"
                    compact
                    value={newCat.image}
                    onChange={(url) => setNewCat({ ...newCat, image: url })}
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#5E1922] py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
                  >
                    + Add Category
                  </button>
                </form>
                <div className="divide-y pt-2">
                  {categories.map((c) => (
                    <div key={c.id} className="flex items-center justify-between py-2 text-sm">
                      <span>
                        {c.name}{' '}
                        <span className="font-bengali text-xs opacity-65">
                          ({c.bengaliName})
                        </span>
                      </span>
                      {c.slug !== 'subhokusum' && (
                        <button
                          type="button"
                          onClick={() =>
                            setCategories((prev) => prev.filter((x) => x.id !== c.id))
                          }
                          className="text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 rounded-2xl border border-[#C59B43]/35 bg-white p-5">
                <h2 className="font-display text-2xl font-semibold">
                  Add New Subcategory
                </h2>
                <form onSubmit={handleAddSubcategory} className="space-y-2.5">
                  <select
                    value={newSub.categoryId}
                    onChange={(e) =>
                      setNewSub({ ...newSub, categoryId: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    placeholder="Subcategory Name (e.g. Chaalchitra)"
                    value={newSub.name}
                    onChange={(e) => setNewSub({ ...newSub, name: e.target.value })}
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Bengali Name"
                    value={newSub.bengaliName}
                    onChange={(e) =>
                      setNewSub({ ...newSub, bengaliName: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#5E1922] py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
                  >
                    + Add Subcategory
                  </button>
                </form>
                <div className="max-h-60 divide-y overflow-y-auto pt-2">
                  {subcategories.map((s) => (
                    <div key={s.id} className="flex items-center justify-between py-2 text-xs">
                      <span>
                        <b>{s.name}</b> ({s.categoryId})
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSubcategories((prev) => prev.filter((x) => x.id !== s.id))
                        }
                        className="text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============ DESIGNERS TAB ============ */}
        {tab === 'designers' && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddDesigner}
              className="space-y-3 rounded-2xl border border-[#C59B43]/35 bg-white p-5 lg:col-span-5"
            >
              <h2 className="font-display text-2xl font-semibold">
                Add Designer Profile
              </h2>
              <input
                required
                placeholder="Designer Name"
                value={newDes.name}
                onChange={(e) => setNewDes({ ...newDes, name: e.target.value })}
                className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="WhatsApp (with 91, e.g. 919876543210)"
                value={newDes.whatsapp}
                onChange={(e) => setNewDes({ ...newDes, whatsapp: e.target.value })}
                className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
              />
              <input
                placeholder="Specialty (e.g. Kulo, Panjabi, Sarees)"
                value={newDes.specialty}
                onChange={(e) => setNewDes({ ...newDes, specialty: e.target.value })}
                className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  placeholder="Rate (e.g. ₹800–₹1400)"
                  value={newDes.ratePerItem}
                  onChange={(e) =>
                    setNewDes({ ...newDes, ratePerItem: e.target.value })
                  }
                  className="rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                />
                <input
                  placeholder="Delivery Time (e.g. 7 days)"
                  value={newDes.deliveryTime}
                  onChange={(e) =>
                    setNewDes({ ...newDes, deliveryTime: e.target.value })
                  }
                  className="rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Notes"
                value={newDes.notes}
                onChange={(e) => setNewDes({ ...newDes, notes: e.target.value })}
                className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#5E1922] py-3 text-xs font-semibold uppercase tracking-wider text-white"
              >
                <Plus className="h-4 w-4" /> Save Designer
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {designers.map((d) => (
                <div
                  key={d.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-[#C59B43]/30 bg-white p-4"
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold">{d.name}</h3>
                    <div className="text-xs text-[#5E1922] font-medium">
                      {d.specialty}
                    </div>
                    <div className="mt-1 text-xs text-[#5C4B47]">
                      WhatsApp: {d.whatsapp} · Rate: <b>{d.ratePerItem}</b> · Time:{' '}
                      <b>{d.deliveryTime}</b>
                    </div>
                    {d.notes && (
                      <p className="mt-1 text-[11px] opacity-70">{d.notes}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setDesigners((prev) => prev.filter((x) => x.id !== d.id))
                    }
                    className="rounded-lg p-1.5 text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============ ★ SITE DISPLAY IMAGES & SETTINGS (ALL DIRECT UPLOADS!) ============ */}
        {tab === 'settings' && (
          <div className="mt-6 space-y-6">
            {/* Direct Uploads for ALL Site Images */}
            <div className="rounded-2xl border border-[#C59B43]/35 bg-white p-5 sm:p-6 space-y-5">
              <h2 className="font-display text-2xl font-semibold">
                Upload Website Display Images (Directly to Cloudinary)
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <CloudinaryUpload
                  label="Logo (with name inside)"
                  helperText="Only logo + subtle English text will appear"
                  value={config.logoUrl}
                  onChange={(url) => setConfig((prev) => ({ ...prev, logoUrl: url }))}
                />
                <CloudinaryUpload
                  label="Home Hero Display Image"
                  value={config.heroImageUrl}
                  onChange={(url) =>
                    setConfig((prev) => ({ ...prev, heroImageUrl: url }))
                  }
                />
                <CloudinaryUpload
                  label="Home Hero Video (MP4 Brush Strokes)"
                  resourceType="video"
                  value={config.heroVideoUrl}
                  onChange={(url) =>
                    setConfig((prev) => ({ ...prev, heroVideoUrl: url }))
                  }
                />
                <CloudinaryUpload
                  label="UPI QR Code Image"
                  value={config.upiQrImageUrl}
                  onChange={(url) =>
                    setConfig((prev) => ({ ...prev, upiQrImageUrl: url }))
                  }
                />
              </div>

              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#5E1922]">
                  3 Brush-Stroke / Process Display Photos (Home Page)
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[0, 1, 2].map((idx) => (
                    <CloudinaryUpload
                      key={idx}
                      compact
                      label={`Process Image ${idx + 1}`}
                      value={config.processImages?.[idx] || ''}
                      onChange={(url) => handleUpdateProcessImage(idx, url)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Text & Cloudinary Settings */}
            <div className="max-w-2xl space-y-4 rounded-2xl border border-[#C59B43]/35 bg-white p-5 sm:p-6">
              <h2 className="font-display text-2xl font-semibold">
                Store Info & Cloudinary Keys
              </h2>
              {[
                ['brandName', 'Brand Name (English text)'],
                ['tagline', 'Tagline'],
                ['whatsappNumber', 'Your WhatsApp Number (91 + 10 digits)'],
                ['phoneDisplay', 'Display Phone Number'],
                ['email', 'Email'],
                ['address', 'Atelier Address'],
                ['upiId', 'UPI ID (for Checkout)'],
                ['upiPayeeName', 'UPI Payee Name'],
                ['cloudinaryCloudName', 'Cloudinary Cloud Name'],
                ['cloudinaryUploadPreset', 'Cloudinary Unsigned Upload Preset'],
                ['adminPin', 'Admin Panel PIN'],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5E1922]">
                    {label}
                  </label>
                  <input
                    value={config[key] || ''}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#C59B43]/35 bg-[#FAF6F0] px-3.5 py-2 text-sm"
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={() => {
                  if (confirm('Reset store to default sample data?')) resetToDefaults();
                }}
                className="mt-4 rounded-full border border-red-300 px-4 py-2 text-xs font-semibold text-red-700"
              >
                Reset to Defaults
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
