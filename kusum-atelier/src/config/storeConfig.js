// =============================================================================
// ★ MASTER STORE CUSTOMIZATION FILE
// Edit values below OR change everything directly on your phone in /admin → Settings
// =============================================================================

export const DEFAULT_STORE_CONFIG = {
  // ★ Brand Name (shown as subtle English text beside your logo if desired)
  brandName: 'Kusum Atelier',
  brandBengali: 'কুসুম আতলিয়ার',
  tagline: 'Hand-Painted Bengali Wedding Couture & Heirloom Art',

  // ★ Logo URL (your logo already has your name in it — we show Logo + clean English text!)
  logoUrl: '',

  // ★ Contact & Socials
  whatsappNumber: '919876543210', // Country code + 10 digits, NO + or spaces
  phoneDisplay: '+91 98765 43210',
  email: 'hello@kusumatelier.com',
  instagramUrl: 'https://instagram.com/',
  facebookUrl: 'https://facebook.com/',
  address: 'Kolkata, West Bengal, India',

  // ★ UPI Payment Details (shown on Order / Checkout page)
  upiId: 'yourname@upi',
  upiPayeeName: 'Kusum Atelier',
  upiQrImageUrl: '',

  // ★ Cloudinary Account (for direct manual uploads)
  // 1. In Cloudinary → Settings → Upload → Add upload preset (Signing Mode: Unsigned)
  // 2. Paste Cloud Name and Upload Preset name below (or in /admin → Settings)
  cloudinaryCloudName: '',
  cloudinaryUploadPreset: '',

  // ★ Admin Panel Login PIN (change this to your private PIN!)
  adminPin: '1234',

  // ★ Hero Media (Can also be directly uploaded in /admin → Settings!)
  heroVideoUrl: '',
  heroImageUrl:
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1400&q=85',
  heroHeadline: 'Where Every Brushstroke Becomes an Heirloom',
  heroSubheadline:
    'Hand-painted Bengali panjabis, bridal sarees, ceremonial SubhoKusum wedding essentials, and artisan keepsakes crafted with devotion.',

  // ★ Studio / Brush-Stroke Display Images (Editable directly in /admin → Settings!)
  processImages: [
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1617627143750-d86bc21e425a?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80',
  ],

  // ★ Announcement bar text (leave empty '' to hide)
  announcement: 'Hand-Painted to Order · Worldwide Shipping · Direct WhatsApp Customization',
};
