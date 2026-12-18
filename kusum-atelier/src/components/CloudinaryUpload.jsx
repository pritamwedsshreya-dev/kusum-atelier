import React, { useRef, useState } from 'react';
import { UploadCloud, CheckCircle2, Loader2, X, Crop } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const RATIOS = [
  { id: '4:5', label: '4:5 Product', w: 800, h: 1000 },
  { id: '1:1', label: '1:1 Square', w: 900, h: 900 },
  { id: '16:9', label: '16:9 Banner', w: 1280, h: 720 },
  { id: 'logo', label: 'Wide Logo', w: 1000, h: 300 },
];

export default function CloudinaryUpload({
  label,
  helperText,
  value,
  onChange,
  isSindur = false,
  compact = false,
  resourceType = 'image',
}) {
  const { config } = useStore();
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  // Crop / Reposition modal state
  const [rawSrc, setRawSrc] = useState('');
  const [ratio, setRatio] = useState('4:5');
  const [zoom, setZoom] = useState(1);
  const [posX, setPosX] = useState(0); // -100 to 100
  const [posY, setPosY] = useState(0); // -100 to 100

  const uploadBlobOrFile = async (fileOrBlob) => {
    setUploading(true);
    setStatusMsg('');
    try {
      if (config.cloudinaryCloudName && config.cloudinaryUploadPreset) {
        const formData = new FormData();
        formData.append('file', fileOrBlob);
        formData.append('upload_preset', config.cloudinaryUploadPreset);

        const endpoint =
          resourceType === 'video'
            ? `https://api.cloudinary.com/v1_1/${config.cloudinaryCloudName}/video/upload`
            : `https://api.cloudinary.com/v1_1/${config.cloudinaryCloudName}/image/upload`;

        const res = await fetch(endpoint, { method: 'POST', body: formData });
        const data = await res.json();
        if (data.secure_url) {
          onChange(data.secure_url);
          setStatusMsg('Uploaded to Cloudinary ✓');
        } else {
          throw new Error(data.error?.message || 'Upload failed');
        }
      } else {
        const reader = new FileReader();
        reader.onload = () => {
          onChange(reader.result);
          setStatusMsg('Preview saved locally (add Cloudinary details in Settings)');
        };
        reader.readAsDataURL(fileOrBlob);
      }
    } catch (err) {
      setStatusMsg(`Upload error: ${err.message}`);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (resourceType === 'video') {
      uploadBlobOrFile(file);
      return;
    }

    // Open Crop & Reposition modal for images
    const reader = new FileReader();
    reader.onload = () => {
      setRawSrc(reader.result);
      setZoom(1);
      setPosX(0);
      setPosY(0);
      setRatio('4:5');
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmCrop = () => {
    const preset = RATIOS.find((r) => r.id === ratio) || RATIOS[0];
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = preset.w;
      canvas.height = preset.h;
      const ctx = canvas.getContext('2d');

      // White background only if transparent PNG is zoomed out; keeps crisp look
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Compute "cover" base scale × user zoom
      const baseScale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const drawW = img.width * baseScale * zoom;
      const drawH = img.height * baseScale * zoom;

      const maxOffsetX = Math.max(0, (drawW - canvas.width) / 2);
      const maxOffsetY = Math.max(0, (drawH - canvas.height) / 2);
      const cx = (canvas.width - drawW) / 2 + (posX / 100) * maxOffsetX;
      const cy = (canvas.height - drawH) / 2 + (posY / 100) * maxOffsetY;

      ctx.drawImage(img, cx, cy, drawW, drawH);

      canvas.toBlob(
        (blob) => {
          if (blob) {
            setRawSrc('');
            uploadBlobOrFile(blob);
          }
        },
        ratio === 'logo' ? 'image/png' : 'image/jpeg',
        0.92
      );
    };
    img.src = rawSrc;
  };

  const activePreset = RATIOS.find((r) => r.id === ratio) || RATIOS[0];

  return (
    <div>
      {label && (
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em]">
          {label}
        </label>
      )}
      <div
        className={`flex flex-col items-center justify-center rounded-xl border border-dashed text-center transition ${
          compact ? 'p-2.5' : 'p-4'
        } ${
          isSindur
            ? 'border-[#F0CA6C]/45 bg-[#46030A]/60'
            : 'border-[#C59B43]/50 bg-[#FAF6F0]'
        }`}
      >
        {value ? (
          <div className="relative w-full">
            {resourceType === 'video' ? (
              <video
                src={value}
                controls
                className="mx-auto max-h-40 w-full rounded-lg object-cover"
              />
            ) : (
              <img
                src={value}
                alt="Uploaded preview"
                className={`mx-auto rounded-lg object-contain ${
                  compact ? 'h-20' : 'max-h-40'
                }`}
              />
            )}
            <button
              type="button"
              onClick={() => {
                onChange('');
                setStatusMsg('');
              }}
              aria-label="Remove media"
              className="absolute right-1 top-1 rounded-full bg-black/70 p-1 text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="flex flex-col items-center gap-1 py-1.5"
          >
            {uploading ? (
              <Loader2 className="h-5 w-5 animate-spin text-[#C59B43]" />
            ) : (
              <UploadCloud className="h-5 w-5 text-[#C59B43]" />
            )}
            <span className="text-[11px] font-semibold">
              {uploading ? 'Uploading...' : compact ? 'Upload' : 'Tap to Upload & Crop'}
            </span>
            {helperText && !compact && (
              <span className="text-[11px] opacity-65">{helperText}</span>
            )}
          </button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={resourceType === 'video' ? 'video/*' : 'image/*'}
          onChange={handleFile}
          className="hidden"
        />
      </div>
      {statusMsg && (
        <p className="mt-1 flex items-center gap-1 text-[10px] text-emerald-700">
          <CheckCircle2 className="h-3 w-3 shrink-0" />
          {statusMsg}
        </p>
      )}

      {/* ★ Crop & Reposition Modal */}
      {rawSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 text-[#241B19] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-display text-xl font-semibold">
                <Crop className="h-4 w-4 text-[#5E1922]" />
                Crop & Reposition
              </div>
              <button
                type="button"
                onClick={() => setRawSrc('')}
                className="rounded-full p-1 hover:bg-black/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Aspect Ratio Selector */}
            <div className="flex flex-wrap gap-1.5">
              {RATIOS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setRatio(r.id);
                    setPosX(0);
                    setPosY(0);
                  }}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    ratio === r.id
                      ? 'bg-[#5E1922] text-white'
                      : 'border border-[#C59B43]/40 bg-[#FAF6F0]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            {/* Live Crop Preview */}
            <div
              className="relative mx-auto w-full overflow-hidden rounded-xl border border-[#C59B43]/40 bg-[#F2EAE0]"
              style={{ aspectRatio: `${activePreset.w} / ${activePreset.h}`, maxHeight: '280px' }}
            >
              <img
                src={rawSrc}
                alt="Crop preview"
                className="h-full w-full object-cover transition-transform duration-75"
                style={{
                  transform: `scale(${zoom})`,
                  objectPosition: `${50 - posX / 2}% ${50 - posY / 2}%`,
                }}
              />
            </div>

            {/* Zoom & Position Sliders */}
            <div className="space-y-2 text-xs">
              <label className="block">
                <span className="font-medium">Zoom: {zoom.toFixed(2)}×</span>
                <input
                  type="range"
                  min="1"
                  max="3"
                  step="0.05"
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-[#5E1922]"
                />
              </label>
              <label className="block">
                <span className="font-medium">Move Left / Right</span>
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={posX}
                  onChange={(e) => setPosX(Number(e.target.value))}
                  className="w-full accent-[#5E1922]"
                />
              </label>
              <label className="block">
                <span className="font-medium">Move Up / Down</span>
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={posY}
                  onChange={(e) => setPosY(Number(e.target.value))}
                  className="w-full accent-[#5E1922]"
                />
              </label>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setRawSrc('')}
                className="flex-1 rounded-full border border-[#C59B43]/40 py-2.5 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmCrop}
                className="flex-1 rounded-full bg-[#5E1922] py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Crop & Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
