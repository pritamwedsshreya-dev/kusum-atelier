# Kusum Atelier — Luxury Hand-Painted Bengali Wedding E-Commerce Store

A mobile-first React + Vite + Tailwind CSS e-commerce storefront featuring:
- **Default Theme** (Ivory, Maroon, Antique Gold) for Home, Kusum Bostro, Kusumkoli & Kusum Silpo
- **SubhoKusum Sindur Crimson Theme** (Rich Bengali wedding red & gold) automatically activated on SubhoKusum & its product pages
- **4 Large Product Images**, color swatches, size selector & **interactive measurement scale** (Inches / CM)
- **Order & Checkout Page** with custom notes, reference image upload, UPI QR + copy ID, payment screenshot upload, GPS Google Maps pin, and instant WhatsApp order dispatch
- **PIN-Protected Admin Dashboard (`/admin`)** — manage orders, assign orders to your 4 designers via WhatsApp, add/delete products, categories, subcategories, and edit store settings directly from your phone!

## Where to Customize (2 Easy Ways)
### Option A — No-Code (Right from your phone)
1. Deploy to Vercel first, then open `https://your-site.vercel.app/admin`
2. Unlock with default PIN `1234`
3. Go to **Settings** tab to update Brand Name, Logo URL, WhatsApp Number, UPI ID, Cloudinary keys, Hero Video/Image, and Admin PIN.

### Option B — In Code (Before uploading to GitHub)
Edit **`src/config/storeConfig.js`**:
- `brandName`, `brandBengali`, `tagline`, `logoUrl`
- `whatsappNumber` (country code + 10 digits, e.g. `919876543210`)
- `upiId`, `upiPayeeName`, `upiQrImageUrl`
- `cloudinaryCloudName`, `cloudinaryUploadPreset` (create an **Unsigned** upload preset in Cloudinary → Settings → Upload)
- `heroVideoUrl` (your MP4 brush-stroke video URL from Cloudinary), `heroImageUrl`, `processImages`
- `adminPin`

Edit **`src/data/seedData.js`** to change initial products, categories, subcategories, and your **4 designers** (name, WhatsApp, rate, delivery time).

## How to Launch on GitHub + Vercel
1. Unzip this folder.
2. Create a new repository on GitHub and upload all files inside `kusum-atelier/`.
3. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your GitHub repo.
4. Click **Deploy** (Vercel auto-detects Vite and uses `vercel.json` for SPA routes).
5. Your store is live!

## Note About Storage
Orders, added products, designers, and settings are stored in `localStorage` out of the box (zero paid database needed to launch), and customers always send full order details directly to your WhatsApp. For automatic cross-device syncing of orders from customers' phones into your Admin dashboard, connect a free **Supabase** or **Firebase** database later.
