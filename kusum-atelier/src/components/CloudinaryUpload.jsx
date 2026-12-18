import React, { useRef, useState } from 'react';
import { UploadCloud, CheckCircle2, Loader2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

/**
 * Direct upload widget for Cloudinary (images or MP4 videos).
 * Uses Unsigned Upload Preset configured in Admin → Settings (or storeConfig.js).
 * Falls back cleanly to a local preview if Cloudinary isn't configured yet.
 */
export default function CloudinaryUpload({
  label,
  helperText,
  value,
  onChange,
  isSindur = false,
  compact = false,
  resourceType = 'image', // 'image' | 'video' | 'auto'
}) {
  const { config } = useStore();
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatusMsg('');

    try {
      if (config.cloudinaryCloudName && config.cloudinaryUploadPreset) {
        const formData = new FormData();
        formData.append('file', file);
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
          setStatusMsg('Preview saved locally (add Cloudinary details in Settings to upload to cloud)');
        };
        reader.readAsDataURL(file);
      }
    } catch (err) {
      setStatusMsg(`Upload error: ${err.message}`);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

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
              {uploading ? 'Uploading...' : compact ? 'Upload' : 'Tap to Upload to Cloudinary'}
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
    </div>
  );
}
