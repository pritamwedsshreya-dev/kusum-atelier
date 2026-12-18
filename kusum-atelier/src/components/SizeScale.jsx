import React, { useState } from 'react';
import { Ruler } from 'lucide-react';

export default function SizeScale({ selectedSize, measurements, isSindur }) {
  const [unit, setUnit] = useState('in'); // 'in' | 'cm'
  const spec = measurements?.[selectedSize];

  if (!spec) return null;

  const formatVal = (val) => {
    if (unit === 'cm') return `${(Number(val) * 2.54).toFixed(1)} cm`;
    return `${val} in`;
  };

  // Determine visual bar percentage for scale illustration
  const entries = Object.entries(spec);
  const maxVal = Math.max(...entries.map(([, v]) => Number(v) || 1), 46);

  return (
    <div
      className={`mt-5 rounded-2xl border p-4 sm:p-5 ${
        isSindur
          ? 'bg-[#46030A]/80 border-[#F0CA6C]/35 text-[#FFF7EB]'
          : 'bg-[#F2EAE0]/75 border-[#C59B43]/35 text-[#241B19]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Ruler
            className={`h-4 w-4 ${isSindur ? 'text-[#F0CA6C]' : 'text-[#5E1922]'}`}
          />
          <span className="text-xs font-semibold uppercase tracking-[0.14em]">
            Exact Measurement Scale · Size {selectedSize}
          </span>
        </div>

        {/* Inches / CM Toggle */}
        <div
          className={`inline-flex rounded-full p-0.5 text-[11px] font-semibold ${
            isSindur ? 'bg-[#59050E]' : 'bg-white/80'
          }`}
        >
          <button
            type="button"
            onClick={() => setUnit('in')}
            className={`rounded-full px-2.5 py-1 transition ${
              unit === 'in'
                ? isSindur
                  ? 'bg-[#F0CA6C] text-[#46030A]'
                  : 'bg-[#5E1922] text-white'
                : 'opacity-70'
            }`}
          >
            Inches
          </button>
          <button
            type="button"
            onClick={() => setUnit('cm')}
            className={`rounded-full px-2.5 py-1 transition ${
              unit === 'cm'
                ? isSindur
                  ? 'bg-[#F0CA6C] text-[#46030A]'
                  : 'bg-[#5E1922] text-white'
                : 'opacity-70'
            }`}
          >
            CM
          </button>
        </div>
      </div>

      {/* Visual Ruler Bars */}
      <div className="mt-4 space-y-3.5">
        {entries.map(([key, val]) => {
          const pct = Math.min(100, Math.max(12, (Number(val) / maxVal) * 100));
          return (
            <div key={key}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="capitalize font-medium opacity-85">{key}</span>
                <span className="font-semibold tabular-nums">{formatVal(val)}</span>
              </div>
              <div
                className={`relative h-3 w-full overflow-hidden rounded-full ${
                  isSindur ? 'bg-[#730A15]' : 'bg-white'
                }`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isSindur
                      ? 'bg-gradient-to-r from-[#C59B43] to-[#F0CA6C]'
                      : 'bg-gradient-to-r from-[#5E1922] to-[#C59B43]'
                  }`}
                  style={{ width: `${pct}%` }}
                />
                {/* Ruler tick overlay */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, currentColor 0, currentColor 1px, transparent 1px, transparent 10px)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-[11px] opacity-70">
        Need custom tailoring measurements? Mention them on the Order page — our designer paints & stitches to your exact fit.
      </p>
    </div>
  );
}
