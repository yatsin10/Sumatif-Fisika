import React from 'react';
import { Stimulus, StimulusVisualType } from '../types/exam';

function LineChartStimulus1() {
  const width = 560;
  const height = 270;
  const pad = { top: 34, right: 28, bottom: 44, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const years = [0, 1, 2, 3, 4, 5];
  const skemaA = [10, 11.2, 12.4, 13.6, 14.8, 16.0];
  const skemaB = [10, 11, 12.1, 13.31, 14.64, 16.11];

  const yMin = 9;
  const yMax = 17;
  const xPos = (i: number) => pad.left + (i / 5) * plotW;
  const yPos = (val: number) => pad.top + ((yMax - val) / (yMax - yMin)) * plotH;

  const pathA = skemaA
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i).toFixed(1)} ${yPos(v).toFixed(1)}`)
    .join(' ');
  const pathB = skemaB
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i).toFixed(1)} ${yPos(v).toFixed(1)}`)
    .join(' ');

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-2">
        Perkembangan Nilai Simpanan Pak Rahman (Data Simulasi)
      </p>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-h-64" role="img" aria-label="Grafik garis perbandingan Skema A dan Skema B">
        {[9, 10, 11, 12, 13, 14, 15, 16, 17].map((tick) => {
          const y = yPos(tick);
          return (
            <g key={tick}>
              <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="#E2E8F0" strokeWidth="1" />
              <text x={pad.left - 8} y={y + 3.5} textAnchor="end" className="fill-slate-500 text-[10px] font-mono">
                {tick}
              </text>
            </g>
          );
        })}

        <line x1={pad.left} y1={pad.top} x2={pad.left} y2={height - pad.bottom} stroke="#94A3B8" strokeWidth="1.2" />
        <line x1={pad.left} y1={height - pad.bottom} x2={width - pad.right} y2={height - pad.bottom} stroke="#94A3B8" strokeWidth="1.2" />

        {years.map((yr, i) => (
          <text
            key={yr}
            x={xPos(i)}
            y={height - pad.bottom + 18}
            textAnchor="middle"
            className="fill-slate-600 text-[11px] font-mono"
          >
            {yr}
          </text>
        ))}

        <text
          x={14}
          y={pad.top + plotH / 2}
          textAnchor="middle"
          transform={`rotate(-90 14 ${pad.top + plotH / 2})`}
          className="fill-slate-600 text-[10px]"
        >
          Nilai simpanan (juta rupiah)
        </text>
        <text x={pad.left + plotW / 2} y={height - 8} textAnchor="middle" className="fill-slate-600 text-[10px]">
          Akhir tahun ke-
        </text>

        <path d={pathA} fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
        <path d={pathB} fill="none" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="6 4" />

        {skemaA.map((val, i) => (
          <g key={`a-${i}`}>
            <circle cx={xPos(i)} cy={yPos(val)} r="4" fill="#1D4ED8" />
            {i > 0 && (
              <text x={xPos(i)} y={yPos(val) - 9} textAnchor="middle" className="fill-blue-800 text-[9.5px] font-mono font-semibold">
                {val.toFixed(1)}
              </text>
            )}
          </g>
        ))}

        {skemaB.map((val, i) => (
          <g key={`b-${i}`}>
            <rect x={xPos(i) - 3.5} y={yPos(val) - 3.5} width="7" height="7" fill="#EA580C" />
            {i > 0 && (
              <text
                x={xPos(i)}
                y={i === 5 ? yPos(val) - 20 : yPos(val) + 15}
                textAnchor="middle"
                className="fill-orange-700 text-[9.5px] font-mono font-semibold"
              >
                {i >= 3 ? val.toFixed(2) : val.toFixed(1)}
              </text>
            )}
          </g>
        ))}

        <g transform={`translate(${pad.left + 12}, 8)`}>
          <rect x="0" y="0" width="215" height="34" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
          <line x1="10" y1="11" x2="28" y2="11" stroke="#1D4ED8" strokeWidth="2.5" />
          <circle cx="19" cy="11" r="3" fill="#1D4ED8" />
          <text x="34" y="14" className="fill-slate-700 text-[10px]">Skema A (bunga tunggal 12%)</text>
          <line x1="10" y1="25" x2="28" y2="25" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="4 3" />
          <rect x="16" y="22" width="6" height="6" fill="#EA580C" />
          <text x="34" y="28" className="fill-slate-700 text-[10px]">Skema B (bunga majemuk 10%)</text>
        </g>
      </svg>
    </div>
  );
}

function KarawoBlocksStimulus2() {
  const rows = [
    { label: 'Baris 1', count: 3 },
    { label: 'Baris 2', count: 5 },
    { label: 'Baris 3', count: 7 },
    { label: 'Baris 4', count: 9 },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-3">
        Empat baris pertama pola sulaman karawo (ilustrasi)
      </p>
      <div className="space-y-2 py-1">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-3">
            <span className="w-14 text-xs text-slate-500 font-medium shrink-0">{r.label}</span>
            <div className="flex-1 flex justify-center gap-1.5">
              {Array.from({ length: r.count }).map((_, idx) => (
                <span
                  key={idx}
                  className="w-5 h-5 sm:w-6 sm:h-6 rounded-[2px] bg-amber-500 border border-amber-700/70 inline-block"
                />
              ))}
            </div>
            <span className="w-14 text-right text-xs font-mono text-slate-500 tabular-nums shrink-0">
              {r.count} kotak
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BarChartGeneric({
  title,
  yLabel,
  xLabel,
  data,
  yMax,
  yTicks,
  barColor,
  formatVal,
}: {
  title: string;
  yLabel: string;
  xLabel: string;
  data: { label: string; value: number }[];
  yMax: number;
  yTicks: number[];
  barColor: string;
  formatVal?: (v: number) => string;
}) {
  const width = 540;
  const height = 240;
  const pad = { top: 26, right: 20, bottom: 42, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const slotW = plotW / data.length;
  const barW = Math.min(54, slotW * 0.56);
  const yPos = (val: number) => pad.top + ((yMax - val) / yMax) * plotH;

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-2">{title}</p>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-h-60" role="img" aria-label={title}>
        {yTicks.map((tick) => {
          const y = yPos(tick);
          return (
            <g key={tick}>
              <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="#E2E8F0" strokeWidth="1" />
              <text x={pad.left - 8} y={y + 3.5} textAnchor="end" className="fill-slate-500 text-[10px] font-mono">
                {tick}
              </text>
            </g>
          );
        })}

        <line x1={pad.left} y1={pad.top} x2={pad.left} y2={height - pad.bottom} stroke="#94A3B8" strokeWidth="1.2" />
        <line x1={pad.left} y1={height - pad.bottom} x2={width - pad.right} y2={height - pad.bottom} stroke="#94A3B8" strokeWidth="1.2" />

        <text
          x={14}
          y={pad.top + plotH / 2}
          textAnchor="middle"
          transform={`rotate(-90 14 ${pad.top + plotH / 2})`}
          className="fill-slate-600 text-[10px]"
        >
          {yLabel}
        </text>
        <text x={pad.left + plotW / 2} y={height - 8} textAnchor="middle" className="fill-slate-600 text-[10px]">
          {xLabel}
        </text>

        {data.map((d, i) => {
          const cx = pad.left + slotW * i + slotW / 2;
          const topY = yPos(d.value);
          const barH = Math.max(0, height - pad.bottom - topY);
          const labelStr = formatVal ? formatVal(d.value) : String(d.value);
          return (
            <g key={d.label}>
              <rect
                x={cx - barW / 2}
                y={topY}
                width={barW}
                height={barH}
                fill={barColor}
                rx="2"
              />
              <text x={cx} y={topY - 6} textAnchor="middle" className="fill-slate-700 text-[10px] font-mono font-semibold">
                {labelStr}
              </text>
              <text x={cx} y={height - pad.bottom + 16} textAnchor="middle" className="fill-slate-600 text-[11px] font-mono">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function TribuneSeatsStimulus9() {
  const rows = [
    { label: 'Baris 1', count: 15 },
    { label: 'Baris 2', count: 18 },
    { label: 'Baris 3', count: 21 },
    { label: 'Baris 4', count: 24 },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-3">
        Empat baris pertama susunan kursi tribun (ilustrasi; tiap kotak = 1 kursi)
      </p>
      <div className="space-y-2 py-1 overflow-x-auto">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-2 min-w-[420px]">
            <span className="w-12 text-xs text-slate-500 font-medium shrink-0">{r.label}</span>
            <div className="flex-1 flex justify-center gap-0.5">
              {Array.from({ length: r.count }).map((_, idx) => (
                <span
                  key={idx}
                  className="w-3 h-3.5 rounded-[1px] bg-blue-500/85 border border-blue-800/70 inline-block"
                />
              ))}
            </div>
            <span className="w-14 text-right text-xs font-mono text-slate-500 tabular-nums shrink-0">
              {r.count} kursi
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PlotsStimulusX2() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <svg
        viewBox="0 0 540 205"
        className="w-full h-auto max-h-52"
        role="img"
        aria-label="Sketsa petak A berbentuk persegi luas 200 meter persegi dan petak B berbentuk persegi panjang berukuran akar 18 meter kali akar 8 meter"
      >
        {/* Petak A (Persegi) */}
        <rect x="65" y="18" width="150" height="150" fill="#EBD591" stroke="#1E293B" strokeWidth="1.8" />
        <text x="140" y="82" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
          Petak A
        </text>
        <text x="140" y="99" textAnchor="middle" className="fill-slate-800 text-[11.5px]">
          (persegi)
        </text>
        <text x="140" y="117" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-medium">
          Luas 200 m²
        </text>

        {/* Petak B (Persegi panjang) */}
        <text x="370" y="66" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-medium">
          panjang = √18 m
        </text>
        <rect x="305" y="76" width="130" height="72" fill="#B6E1B0" stroke="#1E293B" strokeWidth="1.8" />
        <text x="370" y="116" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
          Petak B
        </text>
        <text x="444" y="109" textAnchor="start" className="fill-slate-800 text-[11.5px] font-medium">
          lebar
        </text>
        <text x="444" y="124" textAnchor="start" className="fill-slate-800 text-[11.5px] font-medium">
          = √8 m
        </text>

        <text x="270" y="194" textAnchor="middle" className="fill-slate-500 text-[11px] italic">
          Gambar. Sketsa petak A dan petak B (tidak sesuai skala)
        </text>
      </svg>
    </div>
  );
}

function ExponentialGrowthChartX7() {
  const width = 560;
  const height = 270;
  const pad = { top: 28, right: 26, bottom: 44, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xMin = -0.5;
  const xMax = 12.5;
  const yMin = 0;
  const yMax = 68;
  const xTicks = [0, 3, 6, 9, 12];
  const yTicks = [10, 20, 30, 40, 50, 60];
  const pts = [
    { x: 0, y: 4 },
    { x: 3, y: 8 },
    { x: 6, y: 16 },
    { x: 9, y: 32 },
    { x: 12, y: 64 },
  ];

  const xPos = (val: number) => pad.left + ((val - xMin) / (xMax - xMin)) * plotW;
  const yPos = (val: number) => pad.top + ((yMax - val) / (yMax - yMin)) * plotH;

  const curveSamples: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = (i / 60) * 12;
    const val = 4 * Math.pow(2, t / 3);
    curveSamples.push(`${i === 0 ? 'M' : 'L'} ${xPos(t).toFixed(1)} ${yPos(val).toFixed(1)}`);
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-2">
        Luas Tutupan Eceng Gondok (Data Simulasi)
      </p>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-h-64" role="img" aria-label="Grafik eksponensial luas tutupan eceng gondok terhadap waktu">
        {yTicks.map((tick) => {
          const y = yPos(tick);
          return (
            <g key={tick}>
              <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
              <text x={pad.left - 8} y={y + 3.5} textAnchor="end" className="fill-slate-500 text-[10px] font-mono">
                {tick}
              </text>
            </g>
          );
        })}

        {xTicks.map((tick) => {
          const x = xPos(tick);
          return (
            <g key={tick}>
              <line x1={x} y1={pad.top} x2={x} y2={height - pad.bottom} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
              <text x={x} y={height - pad.bottom + 17} textAnchor="middle" className="fill-slate-600 text-[10.5px] font-mono">
                {tick}
              </text>
            </g>
          );
        })}

        <rect x={pad.left} y={pad.top} width={plotW} height={plotH} fill="none" stroke="#64748B" strokeWidth="1.2" />

        <text
          x={14}
          y={pad.top + plotH / 2}
          textAnchor="middle"
          transform={`rotate(-90 14 ${pad.top + plotH / 2})`}
          className="fill-slate-600 text-[10px]"
        >
          Luas tutupan (hektare)
        </text>
        <text x={pad.left + plotW / 2} y={height - 8} textAnchor="middle" className="fill-slate-600 text-[10px]">
          Waktu pengamatan (minggu ke-)
        </text>

        <path d={curveSamples.join(' ')} fill="none" stroke="#15803D" strokeWidth="2.4" />

        {pts.map((pt) => (
          <g key={pt.x}>
            <circle cx={xPos(pt.x)} cy={yPos(pt.y)} r="4" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="1" />
            <text
              x={xPos(pt.x) - (pt.x === 0 ? -4 : 4)}
              y={yPos(pt.y) - 8}
              textAnchor="middle"
              className="fill-slate-800 text-[10px] font-mono font-semibold"
            >
              {pt.y}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function CageDockStimulusX9() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <svg
        viewBox="0 0 540 220"
        className="w-full h-auto max-h-56"
        role="img"
        aria-label="Sketsa keramba di tepi dermaga dengan dua sisi lebar x dan sisi berimpit dermaga y"
      >
        <text x="270" y="20" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
          Dermaga
        </text>
        <rect x="60" y="30" width="420" height="8" rx="2" fill="#8B6F60" />

        {/* Keramba rectangle (three dashed sides for net) */}
        <rect x="135" y="38" width="270" height="122" fill="#CFE7FA" />
        <line x1="135" y1="38" x2="135" y2="160" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="6 4" />
        <line x1="405" y1="38" x2="405" y2="160" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="6 4" />
        <line x1="135" y1="160" x2="405" y2="160" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="6 4" />

        {/* Dimension arrow for y */}
        <line x1="142" y1="56" x2="398" y2="56" stroke="#1E293B" strokeWidth="1.3" />
        <polygon points="138,56 146,52 146,60" fill="#1E293B" />
        <polygon points="402,56 394,52 394,60" fill="#1E293B" />
        <text x="270" y="50" textAnchor="middle" className="fill-slate-800 text-[11px] font-medium">
          y (berimpit dengan dermaga)
        </text>

        <text x="270" y="106" textAnchor="middle" className="fill-slate-900 text-[12.5px] font-semibold">
          Keramba
        </text>
        <text x="115" y="104" textAnchor="end" className="fill-slate-800 text-[12px] font-mono font-semibold">
          x
        </text>
        <text x="425" y="104" textAnchor="start" className="fill-slate-800 text-[12px] font-mono font-semibold">
          x
        </text>
        <text x="270" y="177" textAnchor="middle" className="fill-blue-800 text-[11px] font-medium">
          jaring
        </text>

        <text x="270" y="206" textAnchor="middle" className="fill-slate-500 text-[11px] italic">
          Gambar. Sketsa keramba di tepi dermaga
        </text>
      </svg>
    </div>
  );
}

function ScatterChartGeneric({
  title,
  yLabel,
  xLabel,
  xMin,
  xMax,
  xTicks,
  yMin,
  yMax,
  yTicks,
  points,
  regressionLine,
  showPointYLabels = false,
}: {
  title: string;
  yLabel: string;
  xLabel: string;
  xMin: number;
  xMax: number;
  xTicks: number[];
  yMin: number;
  yMax: number;
  yTicks: number[];
  points: { x: number; y: number; label?: string }[];
  regressionLine?: { x1: number; y1: number; x2: number; y2: number };
  showPointYLabels?: boolean;
}) {
  const width = 560;
  const height = 270;
  const pad = { top: 28, right: 26, bottom: 44, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xPos = (val: number) => pad.left + ((val - xMin) / (xMax - xMin)) * plotW;
  const yPos = (val: number) => pad.top + ((yMax - val) / (yMax - yMin)) * plotH;

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-2">{title}</p>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-h-64" role="img" aria-label={title}>
        {yTicks.map((tick) => {
          const y = yPos(tick);
          return (
            <g key={`y-${tick}`}>
              <line
                x1={pad.left}
                y1={y}
                x2={width - pad.right}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <text x={pad.left - 8} y={y + 3.5} textAnchor="end" className="fill-slate-500 text-[10px] font-mono">
                {tick}
              </text>
            </g>
          );
        })}

        {xTicks.map((tick) => {
          const x = xPos(tick);
          return (
            <g key={`x-${tick}`}>
              <line
                x1={x}
                y1={pad.top}
                x2={x}
                y2={height - pad.bottom}
                stroke="#E2E8F0"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <text
                x={x}
                y={height - pad.bottom + 17}
                textAnchor="middle"
                className="fill-slate-600 text-[10.5px] font-mono"
              >
                {tick}
              </text>
            </g>
          );
        })}

        <rect
          x={pad.left}
          y={pad.top}
          width={plotW}
          height={plotH}
          fill="none"
          stroke="#64748B"
          strokeWidth="1.2"
        />

        <text
          x={14}
          y={pad.top + plotH / 2}
          textAnchor="middle"
          transform={`rotate(-90 14 ${pad.top + plotH / 2})`}
          className="fill-slate-600 text-[10px]"
        >
          {yLabel}
        </text>
        <text x={pad.left + plotW / 2} y={height - 8} textAnchor="middle" className="fill-slate-600 text-[10px]">
          {xLabel}
        </text>

        {regressionLine && (
          <line
            x1={xPos(regressionLine.x1)}
            y1={yPos(regressionLine.y1)}
            x2={xPos(regressionLine.x2)}
            y2={yPos(regressionLine.y2)}
            stroke="#B91C1C"
            strokeWidth="2"
          />
        )}

        {points.map((pt, idx) => (
          <g key={idx}>
            <circle
              cx={xPos(pt.x)}
              cy={yPos(pt.y)}
              r="4.5"
              fill="#1D4ED8"
              stroke="#FFFFFF"
              strokeWidth="1"
            />
            {showPointYLabels && (
              <text
                x={xPos(pt.x)}
                y={yPos(pt.y) - 9}
                textAnchor="middle"
                className="fill-slate-800 text-[10px] font-mono font-semibold"
              >
                {pt.label ?? pt.y.toLocaleString('id-ID')}
              </text>
            )}
          </g>
        ))}

        {regressionLine && (
          <g transform={`translate(${pad.left + 10}, ${pad.top + 8})`}>
            <rect x="0" y="0" width="142" height="34" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
            <circle cx="14" cy="11" r="3.5" fill="#1D4ED8" />
            <text x="26" y="14" className="fill-slate-700 text-[10px]">Data pengamatan</text>
            <line x1="8" y1="25" x2="21" y2="25" stroke="#B91C1C" strokeWidth="2" />
            <text x="26" y="28" className="fill-slate-700 text-[10px]">Garis regresi</text>
          </g>
        )}
      </svg>
    </div>
  );
}

function VoltaCellStimulus4() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-2">
        Rangkaian Sel Volta Seng–Tembaga (Ilustrasi)
      </p>
      <svg
        viewBox="0 0 560 270"
        className="w-full h-auto max-h-64"
        role="img"
        aria-label="Rangkaian sel volta elektrode Zn dalam ZnSO4 1 M dan elektrode Cu dalam CuSO4 1 M dihubungkan jembatan garam dan voltmeter"
      >
        {/* Wires and Voltmeter */}
        <polyline
          points="155,74 155,34 252,34"
          fill="none"
          stroke="#1E293B"
          strokeWidth="2.2"
        />
        <polyline
          points="308,34 405,34 405,74"
          fill="none"
          stroke="#1E293B"
          strokeWidth="2.2"
        />
        <circle cx="280" cy="34" r="24" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
        <text x="280" y="39" textAnchor="middle" className="fill-slate-900 text-[15px] font-bold">
          V
        </text>

        {/* Left Beaker (ZnSO4) */}
        <rect x="75" y="138" width="160" height="86" fill="#E0F2FE" />
        <polyline
          points="75,92 75,224 235,224 235,92"
          fill="none"
          stroke="#334155"
          strokeWidth="2"
        />
        <line x1="75" y1="138" x2="235" y2="138" stroke="#60A5FA" strokeWidth="1.5" />

        {/* Right Beaker (CuSO4) */}
        <rect x="325" y="138" width="160" height="86" fill="#DBEAFE" />
        <polyline
          points="325,92 325,224 485,224 485,92"
          fill="none"
          stroke="#334155"
          strokeWidth="2"
        />
        <line x1="325" y1="138" x2="485" y2="138" stroke="#3B82F6" strokeWidth="1.5" />

        {/* Electrodes */}
        <rect x="141" y="74" width="28" height="122" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="391" y="74" width="28" height="122" fill="#B45309" stroke="#1E293B" strokeWidth="1.8" />

        {/* Salt Bridge */}
        <path
          d="M 192 178 L 192 114 Q 192 104 202 104 L 358 104 Q 368 104 368 114 L 368 178 L 350 178 L 350 122 L 210 122 L 210 178 Z"
          fill="#FDE68A"
          stroke="#78350F"
          strokeWidth="1.6"
        />

        {/* Labels */}
        <text x="155" y="65" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">
          Elektrode Zn
        </text>
        <text x="405" y="65" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">
          Elektrode Cu
        </text>
        <text x="280" y="96" textAnchor="middle" className="fill-amber-950 text-[10.5px] font-semibold">
          Jembatan garam
        </text>
        <text x="155" y="242" textAnchor="middle" className="fill-slate-700 text-[11px] font-medium">
          ZnSO₄ 1 M
        </text>
        <text x="405" y="242" textAnchor="middle" className="fill-slate-700 text-[11px] font-medium">
          CuSO₄ 1 M
        </text>
      </svg>
    </div>
  );
}

function KorosiTubesStimulus11() {
  const tubes = [
    {
      num: 'Tabung 1',
      top: 'Paku saja',
      bottom1: 'Air mendidih',
      bottom2: '+ lapisan minyak',
      fill: '#DBEAFE',
      oil: true,
      dry: false,
      rustLevel: 0,
      wrap: 'none' as const,
    },
    {
      num: 'Tabung 2',
      top: 'Paku saja',
      bottom1: 'Udara kering',
      bottom2: '+ CaCl₂',
      fill: '#F8FAFC',
      oil: false,
      dry: true,
      rustLevel: 0,
      wrap: 'none' as const,
    },
    {
      num: 'Tabung 3',
      top: 'Paku saja',
      bottom1: 'Air biasa',
      bottom2: '(terbuka)',
      fill: '#DBEAFE',
      oil: false,
      dry: false,
      rustLevel: 1,
      wrap: 'none' as const,
    },
    {
      num: 'Tabung 4',
      top: 'Paku saja',
      bottom1: 'Larutan garam',
      bottom2: '(terbuka)',
      fill: '#BFDBFE',
      oil: false,
      dry: false,
      rustLevel: 2,
      wrap: 'none' as const,
    },
    {
      num: 'Tabung 5',
      top: 'Paku + pita Mg',
      bottom1: 'Air biasa',
      bottom2: '(terbuka)',
      fill: '#DBEAFE',
      oil: false,
      dry: false,
      rustLevel: 0,
      wrap: 'mg' as const,
    },
    {
      num: 'Tabung 6',
      top: 'Paku + pita Cu',
      bottom1: 'Air biasa',
      bottom2: '(terbuka)',
      fill: '#DBEAFE',
      oil: false,
      dry: false,
      rustLevel: 2,
      wrap: 'cu' as const,
    },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-2">
        Rancangan 6 Tabung Reaksi Percobaan Korosi Besi
      </p>
      <svg
        viewBox="0 0 600 210"
        className="w-full h-auto max-h-56"
        role="img"
        aria-label="Enam tabung reaksi percobaan korosi paku besi"
      >
        {tubes.map((t, idx) => {
          const cx = 52 + idx * 99;
          const nailColor =
            t.rustLevel === 2 ? '#B45309' : t.rustLevel === 1 ? '#D97706' : '#64748B';
          return (
            <g key={t.num}>
              <text x={cx} y="16" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-medium">
                {t.top}
              </text>
              <text x={cx} y="31" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
                {t.num}
              </text>

              {/* Tube interior */}
              <rect x={cx - 22} y="42" width="44" height="114" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
              {/* Liquid / CaCl2 */}
              {!t.dry ? (
                <rect x={cx - 20.5} y="82" width="41" height="73" fill={t.fill} />
              ) : (
                <rect x={cx - 20.5} y="138" width="41" height="17" fill="#CBD5E1" />
              )}
              {t.oil && <rect x={cx - 20.5} y="74" width="41" height="8" fill="#FACC15" />}

              {/* Nail */}
              <rect x={cx - 5} y="62" width="10" height="4" fill={nailColor} stroke="#1E293B" strokeWidth="0.9" />
              <rect x={cx - 2.5} y="66" width="5" height="68" fill={nailColor} stroke="#1E293B" strokeWidth="0.9" />

              {/* Metal wrap */}
              {t.wrap === 'mg' && (
                <rect x={cx - 6} y="86" width="12" height="28" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />
              )}
              {t.wrap === 'cu' && (
                <rect x={cx - 6} y="86" width="12" height="28" fill="#C2410C" stroke="#7C2D12" strokeWidth="1" />
              )}

              <text x={cx} y="174" textAnchor="middle" className="fill-slate-700 text-[9.5px]">
                {t.bottom1}
              </text>
              <text x={cx} y="187" textAnchor="middle" className="fill-slate-600 text-[9px]">
                {t.bottom2}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function PhaseDiagramStimulus13() {
  const width = 540;
  const height = 260;
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-2">
        Diagram Fase Pelarut Murni dan Larutan (Skematik)
      </p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto max-h-60"
        role="img"
        aria-label="Diagram fase perbandingan kurva pelarut murni dan larutan menunjukkan ΔTf dan ΔTb"
      >
        {/* Grid & Axes */}
        <line x1="65" y1="24" x2="65" y2="218" stroke="#64748B" strokeWidth="1.4" />
        <line x1="65" y1="218" x2="500" y2="218" stroke="#64748B" strokeWidth="1.4" />

        {/* 1 atm dashed line */}
        <line x1="65" y1="54" x2="495" y2="54" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="72" y="48" className="fill-slate-700 text-[10px] font-mono">
          1 atm
        </text>

        {/* Triple point solvent (170, 152) and solution (148, 166) */}
        {/* Sublimation curve */}
        <path d="M 85 186 Q 130 176 170 152" fill="none" stroke="#1D4ED8" strokeWidth="2.2" />
        {/* Solvent solid-liquid */}
        <line x1="170" y1="152" x2="154" y2="30" stroke="#1D4ED8" strokeWidth="2.2" />
        {/* Solvent liquid-gas */}
        <path d="M 170 152 Q 330 138 446 30" fill="none" stroke="#1D4ED8" strokeWidth="2.2" />

        {/* Solution solid-liquid (shifted left) */}
        <line x1="148" y1="166" x2="130" y2="30" stroke="#DC2626" strokeWidth="2" />
        {/* Solution liquid-gas (shifted down/right) */}
        <path d="M 148 166 Q 350 152 470 30" fill="none" stroke="#DC2626" strokeWidth="2" />

        {/* Vertical drops at 1 atm (y=54) */}
        {/* Solution Tf: x ≈ 133, Solvent Tf: x ≈ 157 */}
        <line x1="133" y1="54" x2="133" y2="218" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="157" y1="54" x2="157" y2="218" stroke="#1D4ED8" strokeWidth="1" strokeDasharray="3 3" />
        {/* Solvent Tb: x ≈ 424, Solution Tb: x ≈ 448 */}
        <line x1="424" y1="54" x2="424" y2="218" stroke="#1D4ED8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="448" y1="54" x2="448" y2="218" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 3" />

        {/* Region Labels */}
        <text x="108" y="108" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
          PADAT
        </text>
        <text x="275" y="96" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
          CAIR
        </text>
        <text x="385" y="176" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
          GAS
        </text>

        {/* ΔTf & ΔTb */}
        <text x="145" y="208" textAnchor="middle" className="fill-slate-800 text-[10px] font-mono font-bold">
          ΔTf
        </text>
        <text x="436" y="46" textAnchor="middle" className="fill-slate-800 text-[10px] font-mono font-bold">
          ΔTb
        </text>

        {/* X axis ticks */}
        <text x="128" y="233" textAnchor="middle" className="fill-red-700 text-[9.5px]">
          Tf larutan
        </text>
        <text x="168" y="233" textAnchor="middle" className="fill-blue-700 text-[9.5px]">
          Tf pelarut
        </text>
        <text x="415" y="233" textAnchor="middle" className="fill-blue-700 text-[9.5px]">
          Tb pelarut
        </text>
        <text x="458" y="233" textAnchor="middle" className="fill-red-700 text-[9.5px]">
          Tb larutan
        </text>

        {/* Axis labels */}
        <text
          x="18"
          y="120"
          textAnchor="middle"
          transform="rotate(-90 18 120)"
          className="fill-slate-600 text-[10px]"
        >
          Tekanan uap (atm)
        </text>
        <text x="282" y="250" textAnchor="middle" className="fill-slate-600 text-[10px]">
          Suhu (°C)
        </text>

        {/* Legend */}
        <g transform="translate(80, 26)">
          <rect x="0" y="0" width="128" height="32" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
          <line x1="8" y1="10" x2="26" y2="10" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="32" y="13" className="fill-slate-700 text-[9.5px]">Pelarut murni</text>
          <line x1="8" y1="23" x2="26" y2="23" stroke="#DC2626" strokeWidth="2" />
          <text x="32" y="26" className="fill-slate-700 text-[9.5px]">Larutan</text>
        </g>
      </svg>
    </div>
  );
}

function PKWUXFlowchartStimulus7() {
  const topBoxes = [
    { label1: '1. Panen', label2: 'batang', x: 20 },
    { label1: '2. Pencucian', label2: '', x: 162 },
    { label1: '3. Pemotongan', label2: '60 cm', x: 304 },
    { label1: '4. Penjemuran', label2: '(tempat terbuka)', x: 446 },
  ];
  const bottomBoxes = [
    { label1: '8. Uji tarik', label2: 'pilinan', x: 20 },
    { label1: '7. Pemilinan', label2: 'menjadi tali', x: 162 },
    { label1: '6. Pelembapan', label2: 'ringan', x: 304 },
    { label1: '5. Penyortiran', label2: 'batang kering', x: 446 },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-2">
        Gambar 1. Diagram alir pengolahan batang eceng gondok dalam kajian
      </p>
      <svg
        viewBox="0 0 584 184"
        className="w-full h-auto max-h-52"
        role="img"
        aria-label="Diagram alir delapan tahap pengolahan batang eceng gondok mulai panen hingga uji tarik pilinan"
      >
        {/* Top row boxes */}
        {topBoxes.map((b, i) => (
          <g key={b.label1}>
            <rect
              x={b.x}
              y="18"
              width="118"
              height="50"
              rx="8"
              fill="#DCECD5"
              stroke="#334155"
              strokeWidth="1.5"
            />
            {b.label2 ? (
              <>
                <text x={b.x + 59} y="39" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-medium">
                  {b.label1}
                </text>
                <text x={b.x + 59} y="54" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-medium">
                  {b.label2}
                </text>
              </>
            ) : (
              <text x={b.x + 59} y="47" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-medium">
                {b.label1}
              </text>
            )}
            {i < 3 && (
              <>
                <line x1={b.x + 120} y1="43" x2={b.x + 136} y2="43" stroke="#1E293B" strokeWidth="1.6" />
                <polygon points={`${b.x + 141},43 ${b.x + 134},39 ${b.x + 134},47`} fill="#1E293B" />
              </>
            )}
          </g>
        ))}

        {/* Arrow down from step 4 to step 5 */}
        <line x1="505" y1="70" x2="505" y2="108" stroke="#1E293B" strokeWidth="1.6" />
        <polygon points="505,114 501,106 509,106" fill="#1E293B" />

        {/* Bottom row boxes */}
        {bottomBoxes.map((b, i) => (
          <g key={b.label1}>
            <rect
              x={b.x}
              y="116"
              width="118"
              height="50"
              rx="8"
              fill="#DCECD5"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <text x={b.x + 59} y="137" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-medium">
              {b.label1}
            </text>
            <text x={b.x + 59} y="152" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-medium">
              {b.label2}
            </text>
            {i > 0 && (
              <>
                <line x1={b.x - 2} y1="141" x2={b.x - 18} y2="141" stroke="#1E293B" strokeWidth="1.6" />
                <polygon points={`${b.x - 23},141 ${b.x - 16},137 ${b.x - 16},145`} fill="#1E293B" />
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

function PKWUXPosterStimulus11() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3 flex justify-center">
      <svg
        viewBox="0 0 380 430"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="Poster Pekan Kriya Nusantara 2026 beserta ilustrasi kerajinan, zona pameran, program acara, informasi tiket, dan baris tanggal/tempat di bagian bawah"
      >
        <rect x="6" y="6" width="368" height="418" fill="#EAE2CE" stroke="#5D3B26" strokeWidth="2.4" />

        <text x="190" y="42" textAnchor="middle" fill="#553623" className="text-[22px] font-extrabold tracking-wide">
          PEKAN KRIYA
        </text>
        <text x="190" y="70" textAnchor="middle" fill="#553623" className="text-[22px] font-extrabold tracking-wide">
          NUSANTARA 2026
        </text>
        <text x="190" y="92" textAnchor="middle" fill="#47382C" className="text-[9.5px]">
          Pameran  •  Workshop  •  Lomba Desain Produk Kerajinan
        </text>

        {/* Three Craft Icons */}
        {/* 1. Woven Bag */}
        <g transform="translate(48, 110)">
          <path d="M 18 14 Q 18 2 34 2 Q 50 2 50 14" fill="none" stroke="#5D3B26" strokeWidth="1.8" />
          <rect x="4" y="14" width="60" height="48" rx="4" fill="#C9A875" stroke="#5D3B26" strokeWidth="1.6" />
          <line x1="4" y1="26" x2="64" y2="26" stroke="#8C673D" strokeWidth="1" />
          <line x1="4" y1="38" x2="64" y2="38" stroke="#8C673D" strokeWidth="1" />
          <line x1="4" y1="50" x2="64" y2="50" stroke="#8C673D" strokeWidth="1" />
        </g>

        {/* 2. Coconut Bowl */}
        <g transform="translate(152, 122)">
          <polygon points="4,0 64,0 56,36 12,36" fill="#7D4E24" stroke="#3D2410" strokeWidth="1.6" />
        </g>

        {/* 3. Karawo Fabric */}
        <g transform="translate(250, 118)">
          <rect x="0" y="0" width="66" height="46" fill="#F8F3E6" stroke="#5D3B26" strokeWidth="1.6" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <text
                key={`${r}-${c}`}
                x={9 + c * 12}
                y={12 + r * 10}
                textAnchor="middle"
                fill="#A34924"
                className="text-[8px] font-mono"
              >
                ×
              </text>
            ))
          )}
        </g>

        {/* Zona Pameran */}
        <text x="34" y="206" fill="#553623" className="text-[11px] font-extrabold tracking-wide">
          ZONA PAMERAN
        </text>
        <text x="42" y="224" fill="#3D3127" className="text-[9.5px]">•  Zona Karawo</text>
        <text x="42" y="240" fill="#3D3127" className="text-[9.5px]">•  Zona Anyaman Eceng Gondok</text>
        <text x="42" y="256" fill="#3D3127" className="text-[9.5px]">•  Zona Tempurung Kelapa dan Klobot Jagung</text>
        <text x="42" y="272" fill="#3D3127" className="text-[9.5px]">•  Zona Kerajinan Daerah Lain</text>

        {/* Program */}
        <text x="34" y="302" fill="#553623" className="text-[11px] font-extrabold tracking-wide">
          PROGRAM
        </text>
        <text x="42" y="320" fill="#3D3127" className="text-[9.5px]">•  Hari 1 (Sabtu): Pembukaan dan pameran seluruh zona</text>
        <text x="42" y="336" fill="#3D3127" className="text-[9.5px]">•  Hari 2 (Minggu): Workshop anyam dan sulam (kuota 40 peserta)</text>
        <text x="42" y="352" fill="#3D3127" className="text-[9.5px]">•  Hari 3 (Senin): Lomba desain produk dan bazar</text>

        {/* Tiket */}
        <text x="190" y="384" textAnchor="middle" fill="#3D3127" className="text-[9.5px] font-medium">
          Tiket: gratis bagi pelajar berseragam  |  Umum Rp10.000
        </text>

        {/* Deliberately low-contrast small bottom text tested in Q24 */}
        <text x="190" y="416" textAnchor="middle" fill="#BDB39D" className="text-[7px]">
          5–7 Desember 2026 | Aula Budaya Daerah | pukul 09.00–17.00 WITA
        </text>
      </svg>
    </div>
  );
}

function PKWUXSalesAndBoxStimulus14() {
  const sales = [
    { label: 'Jul', value: 30, highlight: false },
    { label: 'Agu', value: 34, highlight: false },
    { label: 'Sep', value: 30, highlight: false },
    { label: 'Okt', value: 58, highlight: true },
    { label: 'Nov', value: 36, highlight: false },
    { label: 'Des', value: 40, highlight: false },
  ];
  const width = 560;
  const height = 250;
  const pad = { top: 34, right: 24, bottom: 40, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const yMax = 70;
  const yTicks = [0, 10, 20, 30, 40, 50, 60, 70];
  const yPos = (val: number) => pad.top + ((yMax - val) / yMax) * plotH;
  const slotW = plotW / sales.length;
  const barW = Math.min(48, slotW * 0.62);

  return (
    <div className="space-y-3">
      {/* Grafik 1 */}
      <div className="bg-white border border-slate-200 rounded-lg p-3">
        <p className="text-xs font-semibold text-slate-700 text-center mb-1.5">
          Grafik 1. Penjualan tas eceng gondok per bulan (data simulasi)
        </p>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto max-h-60"
          role="img"
          aria-label="Diagram batang penjualan tas eceng gondok Juli 30, Agustus 34, September 30, Oktober 58 saat bazar festival daerah, November 36, Desember 40"
        >
          {yTicks.map((t) => {
            const y = yPos(t);
            return (
              <g key={t}>
                <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                <text x={pad.left - 8} y={y + 3.5} textAnchor="end" className="fill-slate-500 text-[10px] font-mono">
                  {t}
                </text>
              </g>
            );
          })}
          <line x1={pad.left} y1={pad.top} x2={pad.left} y2={height - pad.bottom} stroke="#64748B" strokeWidth="1.2" />
          <line x1={pad.left} y1={height - pad.bottom} x2={width - pad.right} y2={height - pad.bottom} stroke="#64748B" strokeWidth="1.2" />

          {sales.map((item, i) => {
            const cx = pad.left + slotW * i + slotW / 2;
            const yTop = yPos(item.value);
            const h = height - pad.bottom - yTop;
            return (
              <g key={item.label}>
                <rect
                  x={cx - barW / 2}
                  y={yTop}
                  width={barW}
                  height={h}
                  fill={item.highlight ? '#B45309' : '#6B915E'}
                  stroke="#334155"
                  strokeWidth="1"
                  rx="2"
                />
                <text x={cx} y={yTop - 5} textAnchor="middle" className="fill-slate-800 text-[10.5px] font-mono font-bold">
                  {item.value}
                </text>
                <text x={cx} y={height - pad.bottom + 15} textAnchor="middle" className="fill-slate-700 text-[10.5px]">
                  {item.label}
                </text>
              </g>
            );
          })}

          {/* Callout Bazar festival daerah for October (index 3) */}
          <line
            x1={pad.left + slotW * 3 + slotW / 2 + 12}
            y1={yPos(58) - 4}
            x2={pad.left + slotW * 3 + slotW / 2 + 64}
            y2={pad.top - 10}
            stroke="#475569"
            strokeWidth="1.1"
          />
          <text
            x={pad.left + slotW * 3 + slotW / 2 + 68}
            y={pad.top - 12}
            className="fill-slate-700 text-[9.5px] font-medium"
          >
            Bazar festival daerah
          </text>

          <text
            x="16"
            y={pad.top + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
            className="fill-slate-600 text-[10px]"
          >
            Jumlah tas terjual (buah)
          </text>
          <text x={pad.left + plotW / 2} y={height - 6} textAnchor="middle" className="fill-slate-600 text-[10px]">
            Bulan
          </text>
        </svg>
      </div>

      {/* Gambar 2 */}
      <div className="bg-white border border-slate-200 rounded-lg p-3">
        <p className="text-xs font-semibold text-slate-700 text-center mb-1.5">
          Gambar 2. Tas balok tanpa tutup (tampak miring)
        </p>
        <svg
          viewBox="0 0 420 190"
          className="w-full h-auto max-h-48"
          role="img"
          aria-label="Sketsa tas balok tanpa tutup berdimensi panjang p, lebar l, dan tinggi t"
        >
          {/* Open interior top */}
          <polygon points="145,50 285,50 330,24 190,24" fill="#F1E8D5" stroke="#1E293B" strokeWidth="1.4" />
          {/* Back vertical dashed edge */}
          <line x1="190" y1="24" x2="190" y2="122" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="145" y1="148" x2="190" y2="122" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="190" y1="122" x2="330" y2="122" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />

          {/* Front face */}
          <polygon points="145,50 285,50 285,148 145,148" fill="#DFC9A1" fillOpacity="0.88" stroke="#1E293B" strokeWidth="1.8" />
          {/* Right face */}
          <polygon points="285,50 330,24 330,122 285,148" fill="#C9A875" stroke="#1E293B" strokeWidth="1.8" />

          {/* Labels */}
          <text x="136" y="102" textAnchor="end" className="fill-slate-800 text-[11px] font-medium">
            tinggi (t)
          </text>
          <text x="215" y="168" textAnchor="middle" className="fill-slate-800 text-[11px] font-medium">
            panjang (p)
          </text>
          <text x="316" y="148" textAnchor="start" className="fill-slate-800 text-[11px] font-medium">
            lebar (l)
          </text>
        </svg>
      </div>
    </div>
  );
}

function PKWUXIWeaveAndCylinderStimulus11() {
  const samples = [
    { sample: '1', silang: 19, kepang: 12 },
    { sample: '2', silang: 20, kepang: 28 },
    { sample: '3', silang: 21, kepang: 16 },
    { sample: '4', silang: 20, kepang: 24 },
    { sample: '5', silang: 19, kepang: 14 },
    { sample: '6', silang: 21, kepang: 26 },
  ];
  const width = 560;
  const height = 245;
  const pad = { top: 34, right: 24, bottom: 40, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const yMax = 35;
  const yTicks = [0, 5, 10, 15, 20, 25, 30, 35];
  const yPos = (val: number) => pad.top + ((yMax - val) / yMax) * plotH;
  const slotW = plotW / samples.length;
  const barW = 24;

  return (
    <div className="space-y-3">
      {/* Grafik 1 */}
      <div className="bg-white border border-slate-200 rounded-lg p-3">
        <p className="text-xs font-semibold text-slate-700 text-center mb-1.5">
          Grafik 1. Beban maksimum sebelum anyaman putus (data simulasi)
        </p>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto max-h-60"
          role="img"
          aria-label="Diagram batang ganda beban maksimum enam sampel Pola Silang dan Pola Kepang"
        >
          {/* Legend */}
          <rect x={pad.left + 8} y="10" width="14" height="9" fill="#325D55" rx="1" />
          <text x={pad.left + 27} y="18" className="fill-slate-700 text-[10px]">
            Pola Silang
          </text>
          <rect x={pad.left + 102} y="10" width="14" height="9" fill="#D2A03C" rx="1" />
          <text x={pad.left + 121} y="18" className="fill-slate-700 text-[10px]">
            Pola Kepang
          </text>

          {yTicks.map((t) => {
            const y = yPos(t);
            return (
              <g key={t}>
                <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="#E2E8F0" strokeWidth="1" />
                <text x={pad.left - 8} y={y + 3.5} textAnchor="end" className="fill-slate-500 text-[10px] font-mono">
                  {t}
                </text>
              </g>
            );
          })}
          <line x1={pad.left} y1={pad.top} x2={pad.left} y2={height - pad.bottom} stroke="#64748B" strokeWidth="1.2" />
          <line x1={pad.left} y1={height - pad.bottom} x2={width - pad.right} y2={height - pad.bottom} stroke="#64748B" strokeWidth="1.2" />

          {samples.map((item, i) => {
            const cx = pad.left + slotW * i + slotW / 2;
            const yS = yPos(item.silang);
            const hS = height - pad.bottom - yS;
            const yK = yPos(item.kepang);
            const hK = height - pad.bottom - yK;
            return (
              <g key={item.sample}>
                <rect x={cx - barW - 1} y={yS} width={barW} height={hS} fill="#325D55" rx="1.5" />
                <rect x={cx + 1} y={yK} width={barW} height={hK} fill="#D2A03C" rx="1.5" />
                <text x={cx} y={height - pad.bottom + 15} textAnchor="middle" className="fill-slate-700 text-[10.5px]">
                  {item.sample}
                </text>
              </g>
            );
          })}

          <text
            x="16"
            y={pad.top + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
            className="fill-slate-600 text-[10px]"
          >
            Beban maksimum (kg)
          </text>
          <text x={pad.left + plotW / 2} y={height - 6} textAnchor="middle" className="fill-slate-600 text-[10px]">
            Nomor sampel
          </text>
        </svg>
      </div>

      {/* Gambar 1 */}
      <div className="bg-white border border-slate-200 rounded-lg p-3">
        <p className="text-xs font-semibold text-slate-700 text-center mb-1.5">
          Gambar 1. Keranjang tabung tanpa tutup
        </p>
        <svg
          viewBox="0 0 380 210"
          className="w-full h-auto max-h-48"
          role="img"
          aria-label="Sketsa keranjang penyimpanan berbentuk tabung tanpa tutup dengan diameter 30 cm dan tinggi 40 cm"
        >
          {/* Diameter dimension arrow */}
          <line x1="120" y1="22" x2="240" y2="22" stroke="#1E293B" strokeWidth="1.2" />
          <polygon points="116,22 123,18.5 123,25.5" fill="#1E293B" />
          <polygon points="244,22 237,18.5 237,25.5" fill="#1E293B" />
          <text x="180" y="15" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-medium">
            diameter 30 cm
          </text>

          {/* Cylinder body */}
          <path
            d="M 118 46 L 118 168 A 62 16 0 0 0 242 168 L 242 46 Z"
            fill="#DED2B4"
            stroke="#3D3127"
            strokeWidth="1.6"
          />
          {/* Open top rim */}
          <ellipse cx="180" cy="46" rx="62" ry="15" fill="#F4EFE2" stroke="#3D3127" strokeWidth="1.6" />
          {/* Bottom inner dashed arc */}
          <path
            d="M 118 168 A 62 16 0 0 1 242 168"
            fill="none"
            stroke="#574B3F"
            strokeWidth="1.3"
          />

          {/* Height dimension arrow */}
          <line x1="262" y1="48" x2="262" y2="168" stroke="#1E293B" strokeWidth="1.2" />
          <polygon points="262,44 258.5,51 265.5,51" fill="#1E293B" />
          <polygon points="262,172 258.5,165 265.5,165" fill="#1E293B" />
          <text x="272" y="106" textAnchor="start" className="fill-slate-800 text-[10.5px] font-medium">
            tinggi
          </text>
          <text x="272" y="119" textAnchor="start" className="fill-slate-800 text-[10.5px] font-medium">
            40 cm
          </text>
        </svg>
      </div>
    </div>
  );
}

function FisikaXLintasanStimulus3() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-1.5">
        Gambar 1. Lintasan perjalanan Dodi
      </p>
      <svg
        viewBox="0 0 420 230"
        className="w-full h-auto max-h-56"
        role="img"
        aria-label="Lintasan perjalanan Dodi dari rumah R ke timur 60 m menuju kebun K lalu ke utara 80 m menuju sungai S"
      >
        {/* Compass indicator */}
        <g transform="translate(48, 30)">
          <line x1="0" y1="26" x2="0" y2="2" stroke="#0F172A" strokeWidth="1.5" />
          <polygon points="0,-3 -3.5,4 3.5,4" fill="#0F172A" />
          <text x="0" y="39" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
            U
          </text>
          <text x="12" y="18" className="fill-slate-800 text-[11px] font-semibold">
            T →
          </text>
        </g>

        {/* Grid-subtle right angle guide */}
        <rect x="242" y="160" width="12" height="12" fill="none" stroke="#94A3B8" strokeWidth="1.1" />

        {/* Path R -> K -> S */}
        <line x1="120" y1="172" x2="254" y2="172" stroke="#1D4ED8" strokeWidth="3" />
        <line x1="254" y1="172" x2="254" y2="42" stroke="#1D4ED8" strokeWidth="3" />

        {/* Points */}
        <circle cx="120" cy="172" r="5" fill="#991B1B" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="254" cy="172" r="5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="254" cy="42" r="5" fill="#991B1B" stroke="#FFFFFF" strokeWidth="1.2" />

        {/* Point & Distance Labels */}
        <text x="120" y="191" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-semibold">
          R (rumah)
        </text>
        <text x="254" y="191" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-semibold">
          K (kebun jagung)
        </text>
        <text x="266" y="46" textAnchor="start" className="fill-slate-900 text-[11.5px] font-semibold">
          S (sungai)
        </text>

        <text x="187" y="211" textAnchor="middle" className="fill-blue-900 text-[11.5px] font-semibold">
          60 m ke timur
        </text>
        <text x="266" y="106" textAnchor="start" className="fill-blue-900 text-[11.5px] font-semibold">
          80 m
        </text>
        <text x="266" y="121" textAnchor="start" className="fill-blue-900 text-[11.5px] font-semibold">
          ke utara
        </text>
      </svg>
    </div>
  );
}

function FisikaXGrafikSTStimulus24() {
  const width = 520;
  const height = 270;
  const pad = { top: 24, right: 30, bottom: 44, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xMax = 32;
  const yMax = 90;
  const xTicks = [0, 5, 10, 15, 20, 25, 30];
  const yTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90];

  const xPos = (t: number) => pad.left + (t / xMax) * plotW;
  const yPos = (s: number) => pad.top + ((yMax - s) / yMax) * plotH;

  const pts = [
    { t: 0, s: 0, label: 'O', dx: -10, dy: -6 },
    { t: 10, s: 20, label: 'A', dx: -2, dy: -11 },
    { t: 20, s: 20, label: 'B', dx: 6, dy: 14 },
    { t: 30, s: 80, label: 'C', dx: 10, dy: 4 },
  ];

  const polylinePoints = pts.map((p) => `${xPos(p.t)},${yPos(p.s)}`).join(' ');

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-1.5">
        Gambar 2. Grafik posisi–waktu (s–t) troli
      </p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto max-h-64"
        role="img"
        aria-label="Grafik posisi terhadap waktu troli dari O(0,0) ke A(10,20), mendatar ke B(20,20), lalu naik ke C(30,80)"
      >
        {/* Grid lines */}
        {yTicks.map((val) => {
          const y = yPos(val);
          return (
            <g key={`y-${val}`}>
              <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="#CBD5E1" strokeWidth="0.9" />
              <text x={pad.left - 8} y={y + 3.5} textAnchor="end" className="fill-slate-600 text-[10px] font-mono">
                {val}
              </text>
            </g>
          );
        })}
        {xTicks.map((val) => {
          const x = xPos(val);
          return (
            <g key={`x-${val}`}>
              <line x1={x} y1={pad.top} x2={x} y2={height - pad.bottom} stroke="#CBD5E1" strokeWidth="0.9" />
              <text x={x} y={height - pad.bottom + 15} textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
                {val}
              </text>
            </g>
          );
        })}

        {/* Axes */}
        <line x1={pad.left} y1={pad.top} x2={pad.left} y2={height - pad.bottom} stroke="#0F172A" strokeWidth="1.5" />
        <line x1={pad.left} y1={height - pad.bottom} x2={width - pad.right} y2={height - pad.bottom} stroke="#0F172A" strokeWidth="1.5" />

        {/* Plotted path */}
        <polyline points={polylinePoints} fill="none" stroke="#1D4ED8" strokeWidth="2.5" strokeLinejoin="round" />

        {/* Points */}
        {pts.map((p) => (
          <g key={p.label}>
            <circle cx={xPos(p.t)} cy={yPos(p.s)} r="4.5" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="1.3" />
            <text
              x={xPos(p.t) + p.dx}
              y={yPos(p.s) + p.dy}
              className="fill-slate-900 text-[11px] font-bold"
            >
              {p.label}
            </text>
          </g>
        ))}

        {/* Axis labels */}
        <text
          x="18"
          y={pad.top + plotH / 2}
          textAnchor="middle"
          transform={`rotate(-90 18 ${pad.top + plotH / 2})`}
          className="fill-slate-700 text-[11px] font-semibold"
        >
          s (m)
        </text>
        <text x={pad.left + plotW / 2} y={height - 8} textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold">
          t (s)
        </text>
      </svg>
    </div>
  );
}

function FisikaXMikrometerStimulus29() {
  // Main scale 0..6.5 mm exposed before bevel edge; rotating thimble line 30 aligns with horizontal datum
  const startX = 48;
  const mmPx = 28; // 1 mm = 28 px, so 0.5 mm = 14 px
  const datumY = 92;
  const bevelX = startX + 6.75 * mmPx; // 6.5 mm tick is at startX + 6.5*28 = 230, bevel at 237

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-1.5">
        Gambar 3. Pembacaan skala mikrometer sekrup
      </p>
      <svg
        viewBox="0 0 420 175"
        className="w-full h-auto max-h-48"
        role="img"
        aria-label="Pembacaan mikrometer sekrup menunjukkan skala utama 6,5 mm dan skala nonius tepat pada garis 30"
      >
        {/* Sleeve background */}
        <rect x="28" y="42" width={bevelX - 28} height="98" fill="#F8FAFC" stroke="#334155" strokeWidth="1.6" />

        {/* Horizontal datum line */}
        <line x1="28" y1={datumY} x2={bevelX} y2={datumY} stroke="#0F172A" strokeWidth="1.6" />

        {/* Whole mm marks (0..6) on upper side */}
        {[0, 1, 2, 3, 4, 5, 6].map((mm) => {
          const x = startX + mm * mmPx;
          return (
            <g key={`top-${mm}`}>
              <line x1={x} y1={datumY - 24} x2={x} y2={datumY} stroke="#0F172A" strokeWidth="1.6" />
              <text x={x} y={datumY - 30} textAnchor="middle" className="fill-slate-900 text-[11px] font-mono font-bold">
                {mm}
              </text>
            </g>
          );
        })}

        {/* Half-mm marks (0.5..6.5) on lower side */}
        {[0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5].map((half) => {
          const x = startX + half * mmPx;
          return (
            <line
              key={`bot-${half}`}
              x1={x}
              y1={datumY}
              x2={x}
              y2={datumY + 18}
              stroke="#0F172A"
              strokeWidth="1.5"
            />
          );
        })}

        {/* Beveled edge of thimble */}
        <polygon
          points={`${bevelX},42 ${bevelX + 26},28 ${bevelX + 26},154 ${bevelX},140`}
          fill="#E2E8F0"
          stroke="#334155"
          strokeWidth="1.6"
        />

        {/* Thimble body */}
        <rect x={bevelX + 26} y="28" width="110" height="126" rx="3" fill="#F1F5F9" stroke="#334155" strokeWidth="1.6" />

        {/* Thimble ticks: 25 to 34, 30 centered on datumY */}
        {[25, 26, 27, 28, 29, 30, 31, 32, 33, 34].map((val) => {
          const dy = (30 - val) * 10.5;
          const y = datumY + dy;
          const isMajor = val === 25 || val === 30;
          const tickEnd = isMajor ? bevelX + 54 : bevelX + 44;
          return (
            <g key={`thimble-${val}`}>
              <line
                x1={bevelX + 26}
                y1={y}
                x2={tickEnd}
                y2={y}
                stroke={val === 30 ? '#1D4ED8' : '#0F172A'}
                strokeWidth={val === 30 ? '2' : '1.3'}
              />
              {isMajor && (
                <text
                  x={bevelX + 60}
                  y={y + 4}
                  className={`text-[12px] font-mono font-bold ${val === 30 ? 'fill-blue-700' : 'fill-slate-900'}`}
                >
                  {val}
                </text>
              )}
            </g>
          );
        })}

        {/* Subtle alignment highlight on 30 */}
        <line x1={bevelX} y1={datumY} x2={bevelX + 26} y2={datumY} stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    </div>
  );
}

function FisikaXMotorStimulus34() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
      <p className="text-xs font-semibold text-slate-700 text-center mb-1.5">
        Gambar 4. Sepeda motor mengalami percepatan tetap
      </p>
      <svg
        viewBox="0 0 460 190"
        className="w-full h-auto max-h-52"
        role="img"
        aria-label="Ilustrasi sepeda motor dengan kecepatan awal v0 = 10 m/s, percepatan a = 3 m/s kuadrat ke kanan, dan waktu t = 4 s"
      >
        {/* Sky & road strip */}
        <rect x="16" y="14" width="428" height="108" rx="8" fill="#EFF6FF" stroke="#CBD5E1" strokeWidth="1.2" />
        <rect x="16" y="102" width="428" height="28" rx="4" fill="#334155" />
        <line x1="28" y1="116" x2="432" y2="116" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="16 12" />

        {/* Velocity badge & vector arrow (left) */}
        <rect x="34" y="24" width="94" height="24" rx="5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.4" />
        <text x="81" y="40" textAnchor="middle" className="fill-blue-900 text-[11px] font-bold">
          v₀ = 10 m/s
        </text>
        <line x1="34" y1="60" x2="124" y2="60" stroke="#1D4ED8" strokeWidth="3" />
        <polygon points="132,60 120,54 120,66" fill="#1D4ED8" />

        {/* Acceleration badge & vector arrow (right) */}
        <rect x="330" y="24" width="96" height="24" rx="5" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.4" />
        <text x="378" y="40" textAnchor="middle" className="fill-teal-900 text-[11px] font-bold">
          a = 3 m/s²
        </text>
        <line x1="330" y1="60" x2="418" y2="60" stroke="#0F766E" strokeWidth="3" />
        <polygon points="426,60 414,54 414,66" fill="#0F766E" />

        {/* Clean vector motorcycle + rider */}
        <g transform="translate(175, 56)">
          {/* Wheels */}
          <circle cx="18" cy="46" r="13" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />
          <circle cx="18" cy="46" r="5" fill="#E2E8F0" />
          <circle cx="88" cy="46" r="13" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />
          <circle cx="88" cy="46" r="5" fill="#E2E8F0" />
          {/* Frame & body */}
          <path d="M 18 46 L 42 30 L 72 30 L 88 46" fill="none" stroke="#DC2626" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M 35 28 L 62 24 L 74 20 L 80 34" fill="#DC2626" />
          {/* Rider */}
          <circle cx="52" cy="10" r="6.5" fill="#1D4ED8" />
          <path d="M 48 16 L 40 30 L 54 34 L 58 45" fill="none" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 50 18 L 66 23" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* Stopwatch & t = 4 s */}
        <g transform="translate(172, 140)">
          <rect x="0" y="2" width="116" height="36" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
          <circle cx="24" cy="20" r="11" fill="#FFFFFF" stroke="#92400E" strokeWidth="1.6" />
          <rect x="21" y="6" width="6" height="3" fill="#92400E" />
          <line x1="24" y1="20" x2="24" y2="13" stroke="#DC2626" strokeWidth="1.6" />
          <line x1="24" y1="20" x2="30" y2="20" stroke="#0F172A" strokeWidth="1.4" />
          <text x="44" y="24" className="fill-amber-950 text-[13px] font-bold">
            t = 4 s
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * KKA Kelas X — Stimulus 1: Peta Konsep Unsur Konten Multimedia Karawo
 */
function KKAXMultimediaStimulus1() {
  const boxes = [
    { label: 'Teks', x: 70, y: 42, ax: 145, ay: 86, tx: 222, ty: 126 },
    { label: 'Audio', x: 245, y: 24, ax: 295, ay: 68, tx: 295, ty: 102 },
    { label: 'Video', x: 420, y: 42, ax: 445, ay: 86, tx: 368, ty: 126 },
    { label: 'Gambar', x: 118, y: 214, ax: 192, ay: 214, tx: 235, ty: 184 },
    { label: 'Animasi', x: 372, y: 214, ax: 398, ay: 214, tx: 355, ty: 184 },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-md p-3">
      <svg
        viewBox="0 0 590 278"
        className="w-full h-auto max-w-[580px] mx-auto block"
        role="img"
        aria-label="Diagram unsur pada konten karawo tim siswa"
      >
        <defs>
          <marker
            id="kka-arrow-green"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803D" />
          </marker>
        </defs>

        <text
          x="295"
          y="16"
          textAnchor="middle"
          className="fill-slate-800 text-[12px] font-bold"
        >
          Unsur pada konten karawo tim siswa
        </text>

        {boxes.map((b) => (
          <g key={b.label}>
            <line
              x1={b.ax}
              y1={b.ay}
              x2={b.tx}
              y2={b.ty}
              stroke="#15803D"
              strokeWidth="2.2"
              markerEnd="url(#kka-arrow-green)"
            />
            <rect
              x={b.x}
              y={b.y}
              width="100"
              height="44"
              rx="10"
              fill="#DCFCE7"
              stroke="#15803D"
              strokeWidth="2"
            />
            <text
              x={b.x + 50}
              y={b.y + 27}
              textAnchor="middle"
              className="fill-emerald-950 text-[13px] font-bold"
            >
              {b.label}
            </text>
          </g>
        ))}

        <ellipse
          cx="295"
          cy="152"
          rx="82"
          ry="46"
          fill="#1D4ED8"
          stroke="#1E3A8A"
          strokeWidth="2.5"
        />
        <text
          x="295"
          y="148"
          textAnchor="middle"
          className="fill-white text-[13.5px] font-bold"
        >
          Konten
        </text>
        <text
          x="295"
          y="166"
          textAnchor="middle"
          className="fill-white text-[13.5px] font-bold"
        >
          multimedia
        </text>
      </svg>
    </div>
  );
}

/**
 * KKA Kelas X — Stimulus 2: Diagram Alir Tahapan Produksi Video Profil Karawo
 */
function KKAXProduksiStimulus2() {
  const steps = [
    {
      num: '1',
      title: 'Praproduksi',
      lines: ['ide, naskah,', 'storyboard'],
      x: 18,
    },
    {
      num: '2',
      title: 'Produksi',
      lines: ['pengambilan gambar', 'dan perekaman suara'],
      x: 224,
    },
    {
      num: '3',
      title: 'Pascaproduksi',
      lines: ['penyuntingan, penyelarasan', 'audio, rendering'],
      x: 430,
    },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-md p-3">
      <svg
        viewBox="0 0 622 146"
        className="w-full h-auto max-w-[620px] mx-auto block"
        role="img"
        aria-label="Tahapan produksi video profil karawo"
      >
        <defs>
          <marker
            id="kka-flow-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
          </marker>
        </defs>

        <text
          x="311"
          y="20"
          textAnchor="middle"
          className="fill-slate-800 text-[12.5px] font-bold"
        >
          Tahapan produksi video profil karawo
        </text>

        {steps.map((s, idx) => (
          <g key={s.title}>
            <rect
              x={s.x}
              y="38"
              width="174"
              height="90"
              rx="10"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="2"
            />
            <rect
              x={s.x}
              y="38"
              width="174"
              height="32"
              rx="10"
              fill="#1E40AF"
            />
            <rect x={s.x} y="58" width="174" height="12" fill="#1E40AF" />
            <text
              x={s.x + 87}
              y="59"
              textAnchor="middle"
              className="fill-white text-[12.5px] font-bold"
            >
              {s.num}. {s.title}
            </text>
            <text
              x={s.x + 87}
              y="94"
              textAnchor="middle"
              className="fill-slate-700 text-[10.8px] font-medium"
            >
              {s.lines[0]}
            </text>
            <text
              x={s.x + 87}
              y="110"
              textAnchor="middle"
              className="fill-slate-700 text-[10.8px] font-medium"
            >
              {s.lines[1]}
            </text>
            {idx < 2 && (
              <line
                x1={s.x + 174}
                y1="83"
                x2={s.x + 202}
                y2="83"
                stroke="#1E40AF"
                strokeWidth="2.6"
                markerEnd="url(#kka-flow-arrow)"
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * KKA Kelas X — Stimulus 5: Heatmap Matriks 5x5 Piksel Skala Abu-Abu (0–255)
 */
function KKAXPikselStimulus5() {
  const matrix = [
    [30, 45, 60, 52, 40],
    [48, 200, 215, 190, 55],
    [62, 210, 240, 205, 58],
    [50, 185, 208, 180, 47],
    [35, 52, 63, 49, 38],
  ];
  const cell = 46;
  const startX = 108;
  const startY = 44;

  return (
    <div className="bg-white border border-slate-200 rounded-md p-3">
      <svg
        viewBox="0 0 460 326"
        className="w-full h-auto max-w-[440px] mx-auto block"
        role="img"
        aria-label="Cuplikan 5 kali 5 piksel skala abu-abu 0 sampai 255"
      >
        <defs>
          <linearGradient id="kka-gray-scale" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="rgb(0,0,0)" />
            <stop offset="50%" stopColor="rgb(128,128,128)" />
            <stop offset="100%" stopColor="rgb(255,255,255)" />
          </linearGradient>
        </defs>

        <text
          x="223"
          y="22"
          textAnchor="middle"
          className="fill-slate-800 text-[12px] font-bold"
        >
          Cuplikan 5 × 5 piksel (skala abu-abu, 0–255)
        </text>

        {matrix.map((row, rIdx) => (
          <g key={rIdx}>
            <text
              x={startX - 12}
              y={startY + rIdx * cell + cell / 2 + 4}
              textAnchor="end"
              className="fill-slate-700 text-[11px] font-semibold"
            >
              {rIdx + 1}
            </text>
            {row.map((val, cIdx) => (
              <g key={cIdx}>
                <rect
                  x={startX + cIdx * cell}
                  y={startY + rIdx * cell}
                  width={cell}
                  height={cell}
                  fill={`rgb(${val},${val},${val})`}
                  stroke="#94A3B8"
                  strokeWidth="1"
                />
                <text
                  x={startX + cIdx * cell + cell / 2}
                  y={startY + rIdx * cell + cell / 2 + 4}
                  textAnchor="middle"
                  fill={val < 128 ? '#FFFFFF' : '#0F172A'}
                  className="text-[11.5px] font-bold font-mono"
                >
                  {val}
                </text>
              </g>
            ))}
          </g>
        ))}

        {[1, 2, 3, 4, 5].map((col, cIdx) => (
          <text
            key={col}
            x={startX + cIdx * cell + cell / 2}
            y={startY + 5 * cell + 18}
            textAnchor="middle"
            className="fill-slate-700 text-[11px] font-semibold"
          >
            {col}
          </text>
        ))}

        <text
          x={startX + 2.5 * cell}
          y={startY + 5 * cell + 36}
          textAnchor="middle"
          className="fill-slate-700 text-[11px] font-semibold"
        >
          kolom piksel
        </text>

        <text
          x="60"
          y={startY + 2.5 * cell}
          textAnchor="middle"
          transform={`rotate(-90 60 ${startY + 2.5 * cell})`}
          className="fill-slate-700 text-[11px] font-semibold"
        >
          baris piksel
        </text>

        {/* Colorbar */}
        <rect
          x={startX + 5 * cell + 28}
          y={startY}
          width="16"
          height={5 * cell}
          fill="url(#kka-gray-scale)"
          stroke="#64748B"
          strokeWidth="1"
        />
        {[
          { label: '255', y: startY + 4 },
          { label: '192', y: startY + 0.25 * 5 * cell + 4 },
          { label: '128', y: startY + 0.5 * 5 * cell + 4 },
          { label: '64', y: startY + 0.75 * 5 * cell + 4 },
          { label: '0', y: startY + 5 * cell + 4 },
        ].map((t) => (
          <text
            key={t.label}
            x={startX + 5 * cell + 50}
            y={t.y}
            className="fill-slate-600 text-[10px] font-mono"
          >
            {t.label}
          </text>
        ))}
      </svg>
    </div>
  );
}

/**
 * KKA Kelas X — Stimulus 7: Diagram Batang Jangkauan Video per Platform
 */
function KKAXJangkauanStimulus7() {
  const data = [
    { label: 'Platform A', value: 8000, text: '8.000', color: '#2563EB' },
    { label: 'Platform B', value: 5000, text: '5.000', color: '#16A34A' },
    { label: 'Platform C', value: 1200, text: '1.200', color: '#EA580C' },
  ];
  const yMax = 9000;
  const ticks = [0, 2000, 4000, 6000, 8000];
  const left = 78;
  const right = 490;
  const top = 42;
  const bottom = 224;
  const chartW = right - left;
  const chartH = bottom - top;
  const yOf = (v: number) => bottom - (v / yMax) * chartH;

  return (
    <div className="bg-white border border-slate-200 rounded-md p-3">
      <svg
        viewBox="0 0 520 264"
        className="w-full h-auto max-w-[520px] mx-auto block"
        role="img"
        aria-label="Jangkauan Video selama 2 Minggu Data Simulasi"
      >
        <text
          x="276"
          y="22"
          textAnchor="middle"
          className="fill-slate-800 text-[12px] font-bold"
        >
          Jangkauan Video selama 2 Minggu (Data Simulasi)
        </text>

        {ticks.map((t) => {
          const y = yOf(t);
          return (
            <g key={t}>
              <line
                x1={left}
                y1={y}
                x2={right}
                y2={y}
                stroke={t === 0 ? '#475569' : '#CBD5E1'}
                strokeWidth={t === 0 ? '1.5' : '1'}
                strokeDasharray={t === 0 ? undefined : '3,3'}
              />
              <text
                x={left - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-600 text-[10.5px] font-mono"
              >
                {t.toLocaleString('id-ID')}
              </text>
            </g>
          );
        })}

        <line x1={left} y1={top} x2={left} y2={bottom} stroke="#475569" strokeWidth="1.5" />

        {data.map((d, i) => {
          const slot = chartW / data.length;
          const barW = 72;
          const x = left + slot * i + (slot - barW) / 2;
          const y = yOf(d.value);
          const h = bottom - y;
          return (
            <g key={d.label}>
              <rect x={x} y={y} width={barW} height={h} rx="4" fill={d.color} />
              <text
                x={x + barW / 2}
                y={y - 6}
                textAnchor="middle"
                className="fill-slate-800 text-[11px] font-bold font-mono"
              >
                {d.text}
              </text>
              <text
                x={x + barW / 2}
                y={bottom + 18}
                textAnchor="middle"
                className="fill-slate-700 text-[11px] font-semibold"
              >
                {d.label}
              </text>
            </g>
          );
        })}

        <text
          x="22"
          y={(top + bottom) / 2}
          textAnchor="middle"
          transform={`rotate(-90 22 ${(top + bottom) / 2})`}
          className="fill-slate-700 text-[11px] font-semibold"
        >
          Jangkauan (orang)
        </text>
      </svg>
    </div>
  );
}

/**
 * KKA Kelas X — Stimulus 8: Diagram Batang Hasil Uji Coba pada 40 Siswa
 */
function KKAXEvaluasiStimulus8() {
  const data = [
    { label: ['Isi dan', 'informasi'], value: 4.5, text: '4,5', color: '#2563EB' },
    { label: ['Desain', 'visual'], value: 4.0, text: '4,0', color: '#0D9488' },
    { label: ['Kualitas', 'audio'], value: 2.5, text: '2,5', color: '#DC2626' },
    { label: ['Alur dan', 'durasi'], value: 3.0, text: '3,0', color: '#D97706' },
  ];
  const yMax = 5.2;
  const ticks = [0, 1, 2, 3, 4, 5];
  const left = 66;
  const right = 504;
  const top = 40;
  const bottom = 218;
  const chartW = right - left;
  const chartH = bottom - top;
  const yOf = (v: number) => bottom - (v / yMax) * chartH;

  return (
    <div className="bg-white border border-slate-200 rounded-md p-3">
      <svg
        viewBox="0 0 530 272"
        className="w-full h-auto max-w-[530px] mx-auto block"
        role="img"
        aria-label="Hasil Uji Coba pada 40 Siswa Data Simulasi"
      >
        <text
          x="278"
          y="22"
          textAnchor="middle"
          className="fill-slate-800 text-[12px] font-bold"
        >
          Hasil Uji Coba pada 40 Siswa (Data Simulasi)
        </text>

        {ticks.map((t) => {
          const y = yOf(t);
          return (
            <g key={t}>
              <line
                x1={left}
                y1={y}
                x2={right}
                y2={y}
                stroke={t === 0 ? '#475569' : '#CBD5E1'}
                strokeWidth={t === 0 ? '1.5' : '1'}
                strokeDasharray={t === 0 ? undefined : '3,3'}
              />
              <text
                x={left - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-600 text-[10.5px] font-mono"
              >
                {t}
              </text>
            </g>
          );
        })}

        <line x1={left} y1={top} x2={left} y2={bottom} stroke="#475569" strokeWidth="1.5" />

        {data.map((d, i) => {
          const slot = chartW / data.length;
          const barW = 58;
          const x = left + slot * i + (slot - barW) / 2;
          const y = yOf(d.value);
          const h = bottom - y;
          return (
            <g key={d.label[0]}>
              <rect x={x} y={y} width={barW} height={h} rx="4" fill={d.color} />
              <text
                x={x + barW / 2}
                y={y - 6}
                textAnchor="middle"
                className="fill-slate-800 text-[11px] font-bold font-mono"
              >
                {d.text}
              </text>
              <text
                x={x + barW / 2}
                y={bottom + 17}
                textAnchor="middle"
                className="fill-slate-700 text-[10.5px] font-semibold"
              >
                {d.label[0]}
              </text>
              <text
                x={x + barW / 2}
                y={bottom + 31}
                textAnchor="middle"
                className="fill-slate-700 text-[10.5px] font-semibold"
              >
                {d.label[1]}
              </text>
            </g>
          );
        })}

        <text
          x="22"
          y={(top + bottom) / 2}
          textAnchor="middle"
          transform={`rotate(-90 22 ${(top + bottom) / 2})`}
          className="fill-slate-700 text-[10.5px] font-semibold"
        >
          Rata-rata skor (skala 1–5)
        </text>
      </svg>
    </div>
  );
}

/**
 * KKA Kelas X — Stimulus 9: Diagram Batang Berkelompok Bantuan Nelayan
 */
function KKAXBantuanStimulus9() {
  const groups = [
    { label: 'Perahu bermotor', applied: 200, approved: 150 },
    { label: 'Perahu tanpa motor', applied: 100, approved: 30 },
  ];
  const yMax = 225;
  const ticks = [0, 50, 100, 150, 200];
  const left = 68;
  const right = 492;
  const top = 62;
  const bottom = 232;
  const chartW = right - left;
  const chartH = bottom - top;
  const yOf = (v: number) => bottom - (v / yMax) * chartH;

  return (
    <div className="bg-white border border-slate-200 rounded-md p-3">
      <svg
        viewBox="0 0 520 274"
        className="w-full h-auto max-w-[520px] mx-auto block"
        role="img"
        aria-label="Pengajuan dan Persetujuan Sistem KA Data Simulasi"
      >
        <text
          x="272"
          y="20"
          textAnchor="middle"
          className="fill-slate-800 text-[12px] font-bold"
        >
          Pengajuan dan Persetujuan Sistem KA (Data Simulasi)
        </text>

        {/* Legend */}
        <g transform="translate(132, 32)">
          <rect x="0" y="0" width="14" height="11" rx="2" fill="#60A5FA" />
          <text x="20" y="9.5" className="fill-slate-700 text-[10.5px] font-medium">
            Jumlah pengajuan
          </text>
          <rect x="136" y="0" width="14" height="11" rx="2" fill="#1E3A8A" />
          <text x="156" y="9.5" className="fill-slate-700 text-[10.5px] font-medium">
            Disetujui sistem KA
          </text>
        </g>

        {ticks.map((t) => {
          const y = yOf(t);
          return (
            <g key={t}>
              <line
                x1={left}
                y1={y}
                x2={right}
                y2={y}
                stroke={t === 0 ? '#475569' : '#CBD5E1'}
                strokeWidth={t === 0 ? '1.5' : '1'}
                strokeDasharray={t === 0 ? undefined : '3,3'}
              />
              <text
                x={left - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-600 text-[10.5px] font-mono"
              >
                {t}
              </text>
            </g>
          );
        })}

        <line x1={left} y1={top} x2={left} y2={bottom} stroke="#475569" strokeWidth="1.5" />

        {groups.map((g, i) => {
          const slot = chartW / groups.length;
          const centerX = left + slot * i + slot / 2;
          const barW = 56;
          const gap = 10;
          const x1 = centerX - barW - gap / 2;
          const x2 = centerX + gap / 2;
          const y1 = yOf(g.applied);
          const y2 = yOf(g.approved);
          return (
            <g key={g.label}>
              <rect x={x1} y={y1} width={barW} height={bottom - y1} rx="3" fill="#60A5FA" />
              <text
                x={x1 + barW / 2}
                y={y1 - 6}
                textAnchor="middle"
                className="fill-slate-800 text-[11px] font-bold font-mono"
              >
                {g.applied}
              </text>

              <rect x={x2} y={y2} width={barW} height={bottom - y2} rx="3" fill="#1E3A8A" />
              <text
                x={x2 + barW / 2}
                y={y2 - 6}
                textAnchor="middle"
                className="fill-slate-800 text-[11px] font-bold font-mono"
              >
                {g.approved}
              </text>

              <text
                x={centerX}
                y={bottom + 20}
                textAnchor="middle"
                className="fill-slate-700 text-[11px] font-semibold"
              >
                {g.label}
              </text>
            </g>
          );
        })}

        <text
          x="22"
          y={(top + bottom) / 2}
          textAnchor="middle"
          transform={`rotate(-90 22 ${(top + bottom) / 2})`}
          className="fill-slate-700 text-[10.5px] font-semibold"
        >
          Jumlah pengajuan (orang)
        </text>
      </svg>
    </div>
  );
}

/**
 * KKA Kelas X — Stimulus 10: Matriks Konfusi 2x2 Model A (200 Foto)
 */
function KKAXConfusionStimulus10() {
  const cells = [
    { r: 0, c: 0, val: 70, fill: '#3B82F6', text: '#FFFFFF' },
    { r: 0, c: 1, val: 10, fill: '#EFF6FF', text: '#0F172A' },
    { r: 1, c: 0, val: 20, fill: '#DBEAFE', text: '#0F172A' },
    { r: 1, c: 1, val: 100, fill: '#1E3A8A', text: '#FFFFFF' },
  ];
  const cw = 112;
  const ch = 78;
  const startX = 128;
  const startY = 48;

  return (
    <div className="bg-white border border-slate-200 rounded-md p-3">
      <svg
        viewBox="0 0 436 258"
        className="w-full h-auto max-w-[430px] mx-auto block"
        role="img"
        aria-label="Hasil Uji Model A pada 200 Foto Data Simulasi"
      >
        <text
          x="228"
          y="24"
          textAnchor="middle"
          className="fill-slate-800 text-[12px] font-bold"
        >
          Hasil Uji Model A pada 200 Foto (Data Simulasi)
        </text>

        {cells.map((cell) => (
          <g key={`${cell.r}-${cell.c}`}>
            <rect
              x={startX + cell.c * cw}
              y={startY + cell.r * ch}
              width={cw}
              height={ch}
              fill={cell.fill}
              stroke="#64748B"
              strokeWidth="1.2"
            />
            <text
              x={startX + cell.c * cw + cw / 2}
              y={startY + cell.r * ch + ch / 2 + 6}
              textAnchor="middle"
              fill={cell.text}
              className="text-[20px] font-bold font-mono"
            >
              {cell.val}
            </text>
          </g>
        ))}

        {/* Row labels */}
        <text
          x={startX - 10}
          y={startY + ch / 2 + 4}
          textAnchor="end"
          className="fill-slate-700 text-[11.5px] font-semibold"
        >
          Bercak
        </text>
        <text
          x={startX - 10}
          y={startY + ch + ch / 2 + 4}
          textAnchor="end"
          className="fill-slate-700 text-[11.5px] font-semibold"
        >
          Sehat
        </text>
        <text
          x="52"
          y={startY + ch}
          textAnchor="middle"
          transform={`rotate(-90 52 ${startY + ch})`}
          className="fill-slate-800 text-[11.5px] font-bold"
        >
          Kondisi sebenarnya
        </text>

        {/* Column labels */}
        <text
          x={startX + cw / 2}
          y={startY + 2 * ch + 20}
          textAnchor="middle"
          className="fill-slate-700 text-[11.5px] font-semibold"
        >
          Bercak
        </text>
        <text
          x={startX + cw + cw / 2}
          y={startY + 2 * ch + 20}
          textAnchor="middle"
          className="fill-slate-700 text-[11.5px] font-semibold"
        >
          Sehat
        </text>
        <text
          x={startX + cw}
          y={startY + 2 * ch + 40}
          textAnchor="middle"
          className="fill-slate-800 text-[11.5px] font-bold"
        >
          Prediksi Model A
        </text>
      </svg>
    </div>
  );
}

function renderVisual(visualType: StimulusVisualType) {
  switch (visualType) {
    case 'x_stimulus_2_plots':
      return <PlotsStimulusX2 />;
    case 'x_stimulus_7_hyacinth_growth':
      return <ExponentialGrowthChartX7 />;
    case 'x_stimulus_9_cage_dock':
      return <CageDockStimulusX9 />;
    case 'x_stimulus_10_snail_scatter':
      return (
        <ScatterChartGeneric
          title="Populasi Siput Bakau (Data Simulasi)"
          xLabel="Bulan ke-"
          yLabel="Banyak siput bakau (ekor)"
          xMin={1}
          xMax={9}
          xTicks={[2, 4, 6, 8]}
          yMin={0}
          yMax={2750}
          yTicks={[500, 1000, 1500, 2000, 2500]}
          showPointYLabels
          points={[
            { x: 2, y: 300, label: '300' },
            { x: 4, y: 600, label: '600' },
            { x: 6, y: 1200, label: '1.200' },
            { x: 8, y: 2400, label: '2.400' },
          ]}
        />
      );
    case 'stimulus_1_line_chart':
      return <LineChartStimulus1 />;
    case 'stimulus_2_karawo_blocks':
      return <KarawoBlocksStimulus2 />;
    case 'stimulus_3_hyacinth_bar':
      return (
        <BarChartGeneric
          title="Luas tutupan eceng gondok (data simulasi)"
          yLabel="Luas tutupan (ha)"
          xLabel="Akhir bulan ke-"
          yMax={36}
          yTicks={[0, 5, 10, 15, 20, 25, 30, 35]}
          barColor="#4B9662"
          data={[
            { label: '0', value: 2 },
            { label: '1', value: 4 },
            { label: '2', value: 8 },
            { label: '3', value: 16 },
            { label: '4', value: 32 },
          ]}
        />
      );
    case 'stimulus_4_loan_bar':
      return (
        <BarChartGeneric
          title="Sisa pinjaman setelah pembayaran angsuran (data simulasi)"
          yLabel="Sisa pinjaman (juta rupiah)"
          xLabel="Akhir tahun ke-"
          yMax={11}
          yTicks={[0, 2, 4, 6, 8, 10]}
          barColor="#3B6BB3"
          formatVal={(v) => v.toFixed(2).replace('.', ',')}
          data={[
            { label: '0', value: 9.93 },
            { label: '1', value: 6.93 },
            { label: '2', value: 3.63 },
            { label: '3', value: 0 },
          ]}
        />
      );
    case 'stimulus_7_corn_bar':
      return (
        <BarChartGeneric
          title="Hasil panen jagung pipil kering (data simulasi)"
          yLabel="Hasil panen (kg)"
          xLabel="Musim tanam ke-"
          yMax={2050}
          yTicks={[0, 250, 500, 750, 1000, 1250, 1500, 1750, 2000]}
          barColor="#D69E36"
          formatVal={(v) => v.toLocaleString('id-ID')}
          data={[
            { label: '1', value: 1200 },
            { label: '2', value: 1350 },
            { label: '3', value: 1500 },
            { label: '4', value: 1650 },
            { label: '5', value: 1800 },
          ]}
        />
      );
    case 'stimulus_9_tribune_seats':
      return <TribuneSeatsStimulus9 />;
    case 'xii_stimulus_1_scatter':
      return (
        <ScatterChartGeneric
          title="Diagram Pencar (data simulasi)"
          xLabel="Tutupan eceng gondok (%)"
          yLabel="Hasil tangkapan (kg/hari)"
          xMin={0}
          xMax={60}
          xTicks={[0, 10, 20, 30, 40, 50, 60]}
          yMin={20}
          yMax={55}
          yTicks={[20, 25, 30, 35, 40, 45, 50, 55]}
          points={[
            { x: 10, y: 49 },
            { x: 20, y: 46 },
            { x: 30, y: 41 },
            { x: 40, y: 34 },
            { x: 50, y: 30 },
          ]}
        />
      );
    case 'xii_stimulus_2_scatter':
      return (
        <ScatterChartGeneric
          title="Diagram Pencar (data simulasi)"
          xLabel="Kerapatan mangrove (pohon/100 m²)"
          yLabel="Tinggi gelombang di pantai (cm)"
          xMin={0}
          xMax={30}
          xTicks={[0, 5, 10, 15, 20, 25, 30]}
          yMin={20}
          yMax={70}
          yTicks={[20, 30, 40, 50, 60, 70]}
          points={[
            { x: 5, y: 60 },
            { x: 10, y: 52 },
            { x: 15, y: 45 },
            { x: 20, y: 38 },
            { x: 25, y: 30 },
          ]}
        />
      );
    case 'xii_stimulus_7_regression':
      return (
        <ScatterChartGeneric
          title="Diagram Pencar dan Garis Regresi (data simulasi)"
          xLabel="Dosis urea (kg/ha)"
          yLabel="Hasil panen (ton/ha)"
          xMin={0}
          xMax={300}
          xTicks={[0, 50, 100, 150, 200, 250, 300]}
          yMin={3}
          yMax={9}
          yTicks={[3, 4, 5, 6, 7, 8, 9]}
          points={[
            { x: 50, y: 4.2 },
            { x: 100, y: 5.0 },
            { x: 150, y: 6.0 },
            { x: 200, y: 6.2 },
            { x: 250, y: 7.6 },
          ]}
          regressionLine={{ x1: 0, y1: 3.4, x2: 300, y2: 8.2 }}
        />
      );
    case 'xii_stimulus_8_scatter':
      return (
        <ScatterChartGeneric
          title="Diagram Pencar (data simulasi)"
          xLabel="Penjualan es kelapa muda (gelas/hari)"
          yLabel="Kasus kulit terbakar (orang/hari)"
          xMin={30}
          xMax={90}
          xTicks={[30, 40, 50, 60, 70, 80, 90]}
          yMin={0}
          yMax={8}
          yTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
          points={[
            { x: 42, y: 2 },
            { x: 50, y: 3 },
            { x: 62, y: 4 },
            { x: 68, y: 5 },
            { x: 78, y: 6 },
          ]}
        />
      );
    case 'xii_stimulus_10_scatter':
      return (
        <ScatterChartGeneric
          title="Diagram Pencar (data simulasi)"
          xLabel="Umur bibit (bulan)"
          yLabel="Tinggi bibit (cm)"
          xMin={0}
          xMax={12}
          xTicks={[0, 2, 4, 6, 8, 10, 12]}
          yMin={0}
          yMax={80}
          yTicks={[0, 10, 20, 30, 40, 50, 60, 70, 80]}
          points={[
            { x: 2, y: 18 },
            { x: 4, y: 30 },
            { x: 6, y: 45 },
            { x: 8, y: 52 },
            { x: 10, y: 65 },
          ]}
        />
      );
    case 'kimia_xii_stimulus_4_volta':
      return <VoltaCellStimulus4 />;
    case 'kimia_xii_stimulus_11_korosi':
      return <KorosiTubesStimulus11 />;
    case 'kimia_xii_stimulus_13_diagram_fase':
      return <PhaseDiagramStimulus13 />;
    case 'pkwu_x_stimulus_7_flowchart':
      return <PKWUXFlowchartStimulus7 />;
    case 'pkwu_x_stimulus_11_poster':
      return <PKWUXPosterStimulus11 />;
    case 'pkwu_x_stimulus_14_sales_and_box':
      return <PKWUXSalesAndBoxStimulus14 />;
    case 'pkwu_xi_stimulus_11_weave_and_cylinder':
      return <PKWUXIWeaveAndCylinderStimulus11 />;
    case 'fisika_x_stimulus_3_lintasan':
      return <FisikaXLintasanStimulus3 />;
    case 'fisika_x_stimulus_24_grafik_st':
      return <FisikaXGrafikSTStimulus24 />;
    case 'fisika_x_stimulus_29_mikrometer':
      return <FisikaXMikrometerStimulus29 />;
    case 'fisika_x_stimulus_34_motor':
      return <FisikaXMotorStimulus34 />;
    case 'kka_x_stimulus_1_multimedia':
      return <KKAXMultimediaStimulus1 />;
    case 'kka_x_stimulus_2_produksi':
      return <KKAXProduksiStimulus2 />;
    case 'kka_x_stimulus_5_piksel':
      return <KKAXPikselStimulus5 />;
    case 'kka_x_stimulus_7_jangkauan':
      return <KKAXJangkauanStimulus7 />;
    case 'kka_x_stimulus_8_evaluasi':
      return <KKAXEvaluasiStimulus8 />;
    case 'kka_x_stimulus_9_bantuan':
      return <KKAXBantuanStimulus9 />;
    case 'kka_x_stimulus_10_confusion':
      return <KKAXConfusionStimulus10 />;
    case 'bing_x_stimulus_2_chat':
      return <BingXChatStimulus2 />;
    case 'bing_x_stimulus_5_post':
      return <BingXPostStimulus5 />;
    case 'bing_x_stimulus_7_groupchat':
      return <BingXGroupChatStimulus7 />;
    case 'bing_x_stimulus_10_banner':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-x/banner_x1.jpg"
            alt="Congratulation banner for Class X-1 Champions of the School English Day 2026 measuring 2.4 m (240 cm) wide by 90 cm tall"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-2xl"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Banner Class X-1 — Lebar: 2,4 m (240 cm), Tinggi: 90 cm
          </figcaption>
        </figure>
      );
    case 'bing_x_stimulus_12_poster':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-x/poster_dance.jpg"
            alt="Poster School Cultural Festival SMA Negeri 1 Batudaa Pantai — Traditional Gorontalo Dance performed by Class X-2, Saturday 09.00 at School Hall"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-md"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Poster School Cultural Festival — Traditional Gorontalo Dance (Class X-2)
          </figcaption>
        </figure>
      );
    case 'bing_x_stimulus_20_certificate':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-x/certificate_taufiq.jpg"
            alt="Certificate of Achievement presented to Taufiq Y. Rahman for winning Second Place in the English Storytelling Competition 2026 — Congratulations on your outstanding achievement! — English Club SMA Negeri 1 Batudaa Pantai"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-lg"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Gambar 6. Sertifikat penghargaan
          </figcaption>
        </figure>
      );
    case 'bing_x_stimulus_26_debate':
      return <BingXDebateStimulus26 />;
    case 'bing_x_stimulus_28_barchart':
      return <BingXBarChartStimulus28 />;
    case 'bing_x_stimulus_34_linechart':
      return <BingXLineChartStimulus34 />;
    case 'bing_xi_stimulus_1_sea':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-xi/fishing_sea.jpg"
            alt="Illustration of Rafli and his uncle Pak Hasan on a fishing boat at night under the full moon and lantern light"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-xl"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Ilustrasi: My First Night at Sea (Rafli dan Pak Hasan melaut pada malam hari)
          </figcaption>
        </figure>
      );
    case 'bing_xi_stimulus_2_bubohu':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-xi/bubohu_park.jpg"
            alt="Taman Wisata Religius Bubohu showing brown wooden cottages with steep roofs around a big green pond with pigeons and green plants"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-xl"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Taman Wisata Religius Bubohu, Desa Bongo, Batudaa Pantai, Gorontalo
          </figcaption>
        </figure>
      );
    case 'bing_xi_stimulus_3_dulanga':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-xi/pantai_dulanga.jpg"
            alt="Pantai Dulanga in Desa Bongo showing white sand, clear blue water, wooden swing, and green hills"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-sm"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Pantai Dulanga, Desa Bongo, Batudaa Pantai
          </figcaption>
        </figure>
      );
    case 'bing_xi_stimulus_5_masjid':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-xi/masjid_walima.jpg"
            alt="Masjid Walima Emas featuring a large golden middle dome, two smaller domes with black and gold stripes, black walls, yellow door frame, and long stone stairs with black blocks"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-xl"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Masjid Walima Emas, Desa Bongo, Batudaa Pantai, Gorontalo
          </figcaption>
        </figure>
      );
    case 'bing_xi_stimulus_6_walima':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-xi/walima_day.jpg"
            alt="Decorated tall tolangga containers filled with kolombengi cakes during the Walima tradition celebrating Maulid Nabi Muhammad SAW"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-xl"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Tradisi Walima — tolangga berisi kue kolombengi pada perayaan Maulid Nabi Muhammad SAW
          </figcaption>
        </figure>
      );
    case 'bing_xi_stimulus_7_poster_data':
      return <BingXIPosterDataStimulus7 />;
    case 'bing_xi_stimulus_8_karawo':
      return <BingXIKarawoStimulus8 />;
    case 'bing_xii_stimulus_1_rafi':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-xii/rafi_net.jpg"
            alt="Illustration of Rafi holding a new fishing net with a red ribbon tied to one corner on the rocky beach of Bongo Village"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-md"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Ilustrasi Text L1: Rafi and the Red Ribbon Net
          </figcaption>
        </figure>
      );
    case 'bing_xii_stimulus_2_lake':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-xii/lake_guardian.jpg"
            alt="Illustration of Grandfather Hasan telling the story of the Lake Guardian to Sari beside the lake with a white plate tied to a rope"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-sm"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Ilustrasi Text L2: Grandfather&apos;s Story of the Lake Guardian
          </figcaption>
        </figure>
      );
    case 'bing_xii_stimulus_3_maulid':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-xii/maulid_volunteers.jpg"
            alt="Illustration of student volunteers sweeping the yard and arranging chairs in front of Mushala At-Taqwa before the Maulid celebration"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-md"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Ilustrasi Text L3: Nadia Leads Student Volunteers at Mushala At-Taqwa
          </figcaption>
        </figure>
      );
    case 'bing_xii_stimulus_4_mangrove':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-xii/mangrove_olele.jpg"
            alt="Illustration of two high school students measuring the height of a mangrove seedling with a ruler and recording data at Pantai Olele"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-md"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Ilustrasi Text L4: Students Check Growth of Mangrove Seedlings at Pantai Olele
          </figcaption>
        </figure>
      );
    case 'bing_xii_stimulus_5_dual':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <figure className="bg-white border border-slate-200 rounded-lg p-2.5 space-y-1.5">
            <img
              src="/assets/bing-xii/walima_bongo.jpg"
              alt="Illustration of families in Bongo Village decorating traditional cakes with flowers and tolangga containers for the Walima tradition"
              className="w-full h-auto rounded border border-slate-100 block"
            />
            <figcaption className="text-[11px] italic text-slate-500 text-center">
              Text 1: Preparing for the Walima Tradition (Bongo Village)
            </figcaption>
          </figure>
          <figure className="bg-white border border-slate-200 rounded-lg p-2.5 space-y-1.5">
            <img
              src="/assets/bing-xii/elderly_packages.jpg"
              alt="Illustration of senior high school students handing a food package to a smiling elderly neighbor at her doorstep"
              className="w-full h-auto rounded border border-slate-100 block"
            />
            <figcaption className="text-[11px] italic text-slate-500 text-center">
              Text 2: Students Give Food Packages to Elderly Neighbors
            </figcaption>
          </figure>
        </div>
      );
    case 'bing_xii_stimulus_6_beach':
      return (
        <figure className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <img
            src="/assets/bing-xii/beach_cleanup.jpg"
            alt="Illustration of volunteers wearing gloves collecting plastic bottles and waste into black bags on Bongo Beach next to a sign reading Jaga Pantai Kita Bersama"
            className="w-full h-auto rounded border border-slate-100 mx-auto block max-w-md"
          />
          <figcaption className="text-xs italic text-slate-500 text-center">
            Ilustrasi Texts L6: Volunteers Clean Bongo Beach (“Jaga Pantai Kita Bersama”)
          </figcaption>
        </figure>
      );
    case 'bing_xii_stimulus_7_fish_mangrove':
      return <BingXIIFishMangroveStimulus7 />;
  }
}

function BingXChatStimulus2() {
  return (
    <figure className="max-w-lg mx-auto">
      <div className="rounded-lg overflow-hidden border border-slate-300 shadow-xs">
        <div className="bg-[#1F3F5B] text-white px-4 py-2.5 flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-teal-600 flex items-center justify-center text-xs font-bold shrink-0">
            D
          </div>
          <span className="text-sm font-semibold">Dina &amp; Rafi</span>
        </div>
        <div className="bg-[#ECE6DD] p-4 space-y-3 text-xs sm:text-sm">
          <div className="flex flex-col items-start">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 ml-1">Rafi</span>
            <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2 max-w-[82%] text-slate-800 shadow-2xs">
              Thanks for helping me with the English homework, Dina!
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 mr-1">Dina</span>
            <div className="bg-[#D4F0C3] border border-emerald-200 rounded-lg px-3.5 py-2 max-w-[82%] text-slate-800 shadow-2xs">
              No problem! Oh, I have to go now. My mom is waiting outside.
            </div>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 ml-1">Rafi</span>
            <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2 max-w-[82%] text-slate-800 shadow-2xs">
              Alright, take care! See you tomorrow.
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 mr-1">Dina</span>
            <div className="bg-[#D4F0C3] border border-emerald-200 rounded-lg px-3.5 py-2 max-w-[82%] text-slate-800 shadow-2xs">
              See you! Bye!
            </div>
          </div>
        </div>
      </div>
      <figcaption className="text-xs italic text-slate-500 text-center mt-1.5">
        Gambar 1. Percakapan Dina dan Rafi
      </figcaption>
    </figure>
  );
}

function BingXPostStimulus5() {
  return (
    <figure className="max-w-lg mx-auto">
      <div className="bg-white border border-slate-300 rounded-xl p-4 space-y-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E06449] text-white flex items-center justify-center font-bold text-base shrink-0">
            R
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 leading-tight">Rizky Pomalingo</p>
            <p className="text-xs text-slate-500">Class X-3 | 2 hours ago</p>
          </div>
        </div>
        <div className="text-sm sm:text-[15px] text-slate-800 space-y-1.5 leading-relaxed">
          <p>Congratulations, Nadia! You won first place in the District Speech Contest.</p>
          <p>Good luck for the national round!</p>
        </div>
        <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-4">
            <span>Like</span>
            <span>Comment</span>
            <span>Share</span>
          </div>
          <span>48 likes</span>
        </div>
      </div>
      <figcaption className="text-xs italic text-slate-500 text-center mt-1.5">
        Gambar 2. Unggahan media sosial
      </figcaption>
    </figure>
  );
}

function BingXGroupChatStimulus7() {
  return (
    <figure className="max-w-lg mx-auto">
      <div className="rounded-lg overflow-hidden border border-slate-300 shadow-xs">
        <div className="bg-[#1F3F5B] text-white px-4 py-2.5 flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-teal-600 flex items-center justify-center text-xs font-bold shrink-0">
            C
          </div>
          <span className="text-sm font-semibold">Class X-3 Committee</span>
        </div>
        <div className="bg-[#ECE6DD] p-4 space-y-3 text-xs sm:text-sm">
          <div className="flex flex-col items-start">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 ml-1">Raka</span>
            <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2 max-w-[85%] text-slate-800 shadow-2xs">
              Our class is planning a clean-up activity at the beach. What do you think about holding it on Saturday morning?
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 mr-1">Lina</span>
            <div className="bg-[#D4F0C3] border border-emerald-200 rounded-lg px-3.5 py-2 max-w-[85%] text-slate-800 shadow-2xs">
              In my opinion, it&apos;s a good idea because the weather is usually cooler in the morning.
            </div>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 ml-1">Raka</span>
            <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2 max-w-[85%] text-slate-800 shadow-2xs">
              That makes sense. How about you, Putri? Do you agree?
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 mr-1">Putri</span>
            <div className="bg-[#F8E2B4] border border-amber-200 rounded-lg px-3.5 py-2 max-w-[85%] text-slate-800 shadow-2xs">
              I&apos;m afraid I don&apos;t agree. I think Sunday would be better because many students have extra classes on Saturday.
            </div>
          </div>
        </div>
      </div>
      <figcaption className="text-xs italic text-slate-500 text-center mt-1.5">
        Gambar 3. Diskusi rencana bersih pantai
      </figcaption>
    </figure>
  );
}

function BingXDebateStimulus26() {
  return (
    <figure className="max-w-lg mx-auto">
      <div className="rounded-lg overflow-hidden border border-slate-300 shadow-xs">
        <div className="bg-[#1F3F5B] text-white px-4 py-2.5 flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-teal-600 flex items-center justify-center text-xs font-bold shrink-0">
            D
          </div>
          <span className="text-sm font-semibold">Debate Club: Daily Homework</span>
        </div>
        <div className="bg-[#ECE6DD] p-4 space-y-3 text-xs sm:text-sm">
          <div className="flex flex-col items-start">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 ml-1">Aisyah</span>
            <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2 max-w-[85%] text-slate-800 shadow-2xs">
              In my opinion, students should get homework every day because it helps them review the lesson.
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 mr-1">Yusuf</span>
            <div className="bg-[#D4F0C3] border border-emerald-200 rounded-lg px-3.5 py-2 max-w-[85%] text-slate-800 shadow-2xs">
              I see your point, but I&apos;m not convinced. Too much homework makes students tired, and they may not have time to rest.
            </div>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 ml-1">Aisyah</span>
            <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2 max-w-[85%] text-slate-800 shadow-2xs">
              That may be true, but I still believe short daily homework, around 15 minutes, is enough to build good habits without causing stress.
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[11px] font-semibold text-slate-600 mb-0.5 mr-1">Yusuf</span>
            <div className="bg-[#D4F0C3] border border-emerald-200 rounded-lg px-3.5 py-2 max-w-[85%] text-slate-800 shadow-2xs">
              Hmm, if it&apos;s only 15 minutes, I could agree with you.
            </div>
          </div>
        </div>
      </div>
      <figcaption className="text-xs italic text-slate-500 text-center mt-1.5">
        Gambar 7. Debat tentang pekerjaan rumah harian
      </figcaption>
    </figure>
  );
}

function BingXBarChartStimulus28() {
  const items = [
    { label: 'Music', value: 24, color: '#2B9388' },
    { label: 'Sports', value: 20, color: '#1F3A5F' },
    { label: 'Technology', value: 16, color: '#EDAD2B' },
    { label: 'Environment', value: 12, color: '#E46A4B' },
    { label: 'Culture', value: 8, color: '#7D5C7A' },
  ];
  const baseY = 225;
  const maxVal = 25;
  const chartH = 165;
  const ticks = [0, 5, 10, 15, 20, 25];

  return (
    <figure className="bg-white border border-slate-200 rounded-lg p-3">
      <svg
        viewBox="0 0 520 270"
        className="w-full h-auto max-w-xl mx-auto block"
        role="img"
        aria-label="Bar chart of Topics Students Like to Discuss in English (80 students): Music 24, Sports 20, Technology 16, Environment 12, Culture 8"
      >
        <text x="275" y="20" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
          Topics Students Like to Discuss in English
        </text>
        <text x="275" y="36" textAnchor="middle" className="fill-slate-600 text-[10.5px] font-semibold">
          (simulated data, 80 students)
        </text>
        <text
          x="18"
          y="142"
          textAnchor="middle"
          transform="rotate(-90 18 142)"
          className="fill-slate-700 text-[10px] font-medium"
        >
          Number of students
        </text>

        {ticks.map((t) => {
          const y = baseY - (t / maxVal) * chartH;
          return (
            <g key={t}>
              <line x1="60" y1={y} x2="492" y2={y} stroke="#E2E8F0" strokeWidth="1" />
              <line x1="55" y1={y} x2="60" y2={y} stroke="#334155" strokeWidth="1.2" />
              <text x="50" y={y + 3.5} textAnchor="end" className="fill-slate-700 text-[10px] font-mono">
                {t}
              </text>
            </g>
          );
        })}

        <line x1="60" y1={52} x2="60" y2={baseY} stroke="#334155" strokeWidth="1.5" />
        <line x1="60" y1={baseY} x2="492" y2={baseY} stroke="#334155" strokeWidth="1.5" />

        {items.map((it, i) => {
          const slotW = 432 / items.length;
          const barW = 52;
          const x = 60 + i * slotW + (slotW - barW) / 2;
          const h = (it.value / maxVal) * chartH;
          const y = baseY - h;
          return (
            <g key={it.label}>
              <rect x={x} y={y} width={barW} height={h} fill={it.color} rx="2" />
              <text
                x={x + barW / 2}
                y={y - 6}
                textAnchor="middle"
                className="fill-slate-900 text-[11px] font-bold font-mono"
              >
                {it.value}
              </text>
              <text
                x={x + barW / 2}
                y={baseY + 18}
                textAnchor="middle"
                className="fill-slate-800 text-[10.5px] font-medium"
              >
                {it.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="text-xs italic text-slate-500 text-center mt-1">
        Gambar 8. Topik diskusi favorit siswa
      </figcaption>
    </figure>
  );
}

function BingXLineChartStimulus34() {
  const pts = [
    { week: 1, val: 12 },
    { week: 2, val: 15 },
    { week: 3, val: 18 },
    { week: 4, val: 17 },
    { week: 5, val: 22 },
    { week: 6, val: 26 },
  ];
  const left = 64;
  const right = 476;
  const baseY = 216;
  const maxVal = 30;
  const chartH = 156;
  const ticks = [0, 5, 10, 15, 20, 25, 30];

  const mapX = (w: number) => left + ((w - 1) / 5) * (right - left - 36) + 18;
  const mapY = (v: number) => baseY - (v / maxVal) * chartH;
  const polyline = pts.map((p) => `${mapX(p.week)},${mapY(p.val)}`).join(' ');

  return (
    <figure className="bg-white border border-slate-200 rounded-lg p-3">
      <svg
        viewBox="0 0 510 264"
        className="w-full h-auto max-w-xl mx-auto block"
        role="img"
        aria-label="Line chart of Participants in the English Corner (Weeks 1-6): Week 1=12, Week 2=15, Week 3=18, Week 4=17, Week 5=22, Week 6=26"
      >
        <text x="270" y="20" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
          Participants in the English Corner
        </text>
        <text x="270" y="36" textAnchor="middle" className="fill-slate-600 text-[10.5px] font-semibold">
          (simulated data, Weeks 1–6)
        </text>
        <text
          x="18"
          y="138"
          textAnchor="middle"
          transform="rotate(-90 18 138)"
          className="fill-slate-700 text-[10px] font-medium"
        >
          Number of participants
        </text>
        <text x="270" y="252" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-medium">
          Week
        </text>

        {ticks.map((t) => {
          const y = mapY(t);
          return (
            <g key={t}>
              <line x1={left} y1={y} x2={right} y2={y} stroke="#E2E8F0" strokeWidth="1" />
              <line x1={left - 5} y1={y} x2={left} y2={y} stroke="#334155" strokeWidth="1.2" />
              <text x={left - 9} y={y + 3.5} textAnchor="end" className="fill-slate-700 text-[10px] font-mono">
                {t}
              </text>
            </g>
          );
        })}

        {pts.map((p) => (
          <line
            key={`gx-${p.week}`}
            x1={mapX(p.week)}
            y1={56}
            x2={mapX(p.week)}
            y2={baseY}
            stroke="#F1F5F9"
            strokeWidth="1"
          />
        ))}

        <line x1={left} y1={54} x2={left} y2={baseY} stroke="#334155" strokeWidth="1.5" />
        <line x1={left} y1={baseY} x2={right} y2={baseY} stroke="#334155" strokeWidth="1.5" />

        <polyline
          fill="none"
          stroke="#1F3A5F"
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={polyline}
        />

        {pts.map((p) => {
          const cx = mapX(p.week);
          const cy = mapY(p.val);
          return (
            <g key={p.week}>
              <circle cx={cx} cy={cy} r="5.5" fill="#F2B705" stroke="#1F3A5F" strokeWidth="2" />
              <text
                x={cx}
                y={p.week === 4 ? cy + 17 : cy - 10}
                textAnchor="middle"
                className="fill-slate-900 text-[11px] font-bold font-mono"
              >
                {p.val}
              </text>
              <text
                x={cx}
                y={baseY + 17}
                textAnchor="middle"
                className="fill-slate-700 text-[10.5px] font-mono"
              >
                {p.week}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="text-xs italic text-slate-500 text-center mt-1">
        Gambar 9. Jumlah peserta English Corner
      </figcaption>
    </figure>
  );
}

/**
 * Bahasa Inggris Kelas XI — Stimulus 7: Data 1 (Grouped Bar Chart) & Data 2 (Poster 20×30 cm)
 */
function BingXIPosterDataStimulus7() {
  const days = [
    { day: 'Mon', dulanga: 40, bubohu: 20 },
    { day: 'Tue', dulanga: 35, bubohu: 25 },
    { day: 'Wed', dulanga: 45, bubohu: 30 },
    { day: 'Thu', dulanga: 50, bubohu: 30 },
    { day: 'Fri', dulanga: 80, bubohu: 60 },
    { day: 'Sat', dulanga: 150, bubohu: 120 },
    { day: 'Sun', dulanga: 170, bubohu: 140 },
  ];
  const left = 64;
  const right = 528;
  const top = 36;
  const bottom = 236;
  const plotW = right - left;
  const plotH = bottom - top;
  const maxVal = 180;
  const yOf = (v: number) => bottom - (v / maxVal) * plotH;
  const majorTicks = [0, 20, 40, 60, 80, 100, 120, 140, 160, 180];
  const minorTicks = [10, 30, 50, 70, 90, 110, 130, 150, 170];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* Data 1: Grouped bar chart */}
        <figure className="lg:col-span-8 bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold text-blue-900 mb-1">Data 1 — Visitor Chart</p>
            <svg
              viewBox="0 0 548 274"
              className="w-full h-auto block"
              role="img"
              aria-label="Grouped bar chart: Visitors in one week (simulated data). Pantai Dulanga: Mon 40, Tue 35, Wed 45, Thu 50, Fri 80, Sat 150, Sun 170. Taman Wisata Bubohu: Mon 20, Tue 25, Wed 30, Thu 30, Fri 60, Sat 120, Sun 140."
            >
              <text
                x={(left + right) / 2}
                y="21"
                textAnchor="middle"
                className="fill-slate-900 text-[13px] font-semibold"
              >
                Visitors in one week (simulated data)
              </text>

              {minorTicks.map((t) => (
                <line
                  key={`m-${t}`}
                  x1={left}
                  y1={yOf(t)}
                  x2={right}
                  y2={yOf(t)}
                  stroke="#F1F5F9"
                  strokeWidth="0.8"
                />
              ))}

              {majorTicks.map((t) => {
                const y = yOf(t);
                return (
                  <g key={t}>
                    <line
                      x1={left}
                      y1={y}
                      x2={right}
                      y2={y}
                      stroke={t === 0 ? '#0F172A' : '#CBD5E1'}
                      strokeWidth={t === 0 ? '1.3' : '0.9'}
                    />
                    <line x1={left - 5} y1={y} x2={left} y2={y} stroke="#0F172A" strokeWidth="1.2" />
                    <text
                      x={left - 9}
                      y={y + 3.5}
                      textAnchor="end"
                      className="fill-slate-800 text-[10.5px] font-mono"
                    >
                      {t}
                    </text>
                  </g>
                );
              })}

              {/* Plot border matching original figure */}
              <rect
                x={left}
                y={top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="#0F172A"
                strokeWidth="1.3"
              />

              {days.map((d, i) => {
                const slot = plotW / days.length;
                const center = left + slot * (i + 0.5);
                const barW = 22;
                const x1 = center - barW;
                const x2 = center;
                const y1 = yOf(d.dulanga);
                const y2 = yOf(d.bubohu);
                return (
                  <g key={d.day}>
                    <rect x={x1} y={y1} width={barW} height={bottom - y1} fill="#2682BD" />
                    <rect x={x2} y={y2} width={barW} height={bottom - y2} fill="#23A956" />
                    <line
                      x1={center}
                      y1={bottom}
                      x2={center}
                      y2={bottom + 4}
                      stroke="#0F172A"
                      strokeWidth="1.1"
                    />
                    <text
                      x={center}
                      y={bottom + 18}
                      textAnchor="middle"
                      className="fill-slate-800 text-[11.5px] font-medium"
                    >
                      {d.day}
                    </text>
                  </g>
                );
              })}

              {/* Legend */}
              <g transform={`translate(${left + 10}, ${top + 9})`}>
                <rect
                  x="0"
                  y="0"
                  width="174"
                  height="44"
                  rx="4"
                  fill="#FFFFFF"
                  fillOpacity="0.96"
                  stroke="#CBD5E1"
                  strokeWidth="1"
                />
                <rect x="9" y="10" width="22" height="9" fill="#2682BD" />
                <text x="37" y="18" className="fill-slate-800 text-[10.5px] font-medium">
                  Pantai Dulanga
                </text>
                <rect x="9" y="26" width="22" height="9" fill="#23A956" />
                <text x="37" y="34" className="fill-slate-800 text-[10.5px] font-medium">
                  Taman Wisata Bubohu
                </text>
              </g>

              <text
                x="19"
                y={(top + bottom) / 2}
                textAnchor="middle"
                transform={`rotate(-90 19 ${(top + bottom) / 2})`}
                className="fill-slate-800 text-[11px] font-medium"
              >
                Number of visitors
              </text>
            </svg>
          </div>
          <figcaption className="text-[11px] italic text-slate-500 text-center mt-1">
            Data 1: Jumlah pengunjung mingguan (data simulasi).
          </figcaption>
        </figure>

        {/* Data 2: Poster layout 20 cm × 30 cm with 10 cm × 10 cm picture */}
        <figure className="lg:col-span-4 bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold text-blue-900 mb-1">Data 2 — Poster Size</p>
            <svg
              viewBox="0 0 240 295"
              className="w-full h-auto max-w-[225px] mx-auto block"
              role="img"
              aria-label="Poster layout: rectangular paper 20 cm wide and 30 cm long containing a square picture 10 cm by 10 cm and English text below"
            >
              <defs>
                <marker
                  id="bing-xi-dim-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#0F172A" strokeWidth="1.8" />
                </marker>
              </defs>

              {/* Paper 20 cm × 30 cm -> 140 × 210 px */}
              <rect
                x="64"
                y="26"
                width="140"
                height="210"
                fill="#FFFDF2"
                stroke="#1E293B"
                strokeWidth="2.5"
              />

              {/* Picture 10 cm × 10 cm -> 70 × 70 px */}
              <rect
                x="99"
                y="62"
                width="70"
                height="70"
                fill="#C2E7FF"
                stroke="#0B4F71"
                strokeWidth="2"
              />
              <text
                x="134"
                y="101"
                textAnchor="middle"
                className="fill-slate-900 text-[12px] font-semibold"
              >
                Picture
              </text>

              {/* 10 cm top label */}
              <text
                x="134"
                y="53"
                textAnchor="middle"
                className="fill-[#1E5B7A] text-[11px] font-semibold font-mono"
              >
                10 cm
              </text>

              {/* 10 cm right rotated label */}
              <text
                x="185"
                y="97"
                textAnchor="middle"
                transform="rotate(-90 185 97)"
                className="fill-[#1E5B7A] text-[11px] font-semibold font-mono"
              >
                10 cm
              </text>

              {/* English text placeholder */}
              <text
                x="134"
                y="188"
                textAnchor="middle"
                className="fill-slate-600 text-[12px] font-medium"
              >
                English text
              </text>

              {/* Left vertical arrow: 30 cm */}
              <line
                x1="46"
                y1="30"
                x2="46"
                y2="232"
                stroke="#0F172A"
                strokeWidth="1.5"
                markerStart="url(#bing-xi-dim-arrow)"
                markerEnd="url(#bing-xi-dim-arrow)"
              />
              <text
                x="32"
                y="131"
                textAnchor="middle"
                transform="rotate(-90 32 131)"
                className="fill-slate-900 text-[12px] font-semibold font-mono"
              >
                30 cm
              </text>

              {/* Bottom horizontal arrow: 20 cm */}
              <line
                x1="68"
                y1="252"
                x2="200"
                y2="252"
                stroke="#0F172A"
                strokeWidth="1.5"
                markerStart="url(#bing-xi-dim-arrow)"
                markerEnd="url(#bing-xi-dim-arrow)"
              />
              <text
                x="134"
                y="273"
                textAnchor="middle"
                className="fill-slate-900 text-[12px] font-semibold font-mono"
              >
                20 cm
              </text>
            </svg>
          </div>
          <figcaption className="text-[11px] italic text-slate-500 text-center mt-1">
            Data 2: Paper 20 cm × 30 cm, picture 10 cm × 10 cm.
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

/**
 * Bahasa Inggris Kelas XI — Stimulus 8: Foto Kain Karawo + Dual-Line Chart (Made vs Sold)
 */
function BingXIKarawoStimulus8() {
  const months = [
    { m: 'Jul', made: 12, sold: 12 },
    { m: 'Aug', made: 15, sold: 15 },
    { m: 'Sep', made: 18, sold: 18 },
    { m: 'Oct', made: 21, sold: 20 },
    { m: 'Nov', made: 24, sold: 20 },
    { m: 'Dec', made: 27, sold: 18 },
  ];
  const left = 58;
  const right = 508;
  const top = 34;
  const bottom = 228;
  const plotW = right - left;
  const plotH = bottom - top;
  const maxVal = 32;
  const ticks = [0, 5, 10, 15, 20, 25, 30];
  const xOf = (i: number) => left + 26 + (i / (months.length - 1)) * (plotW - 52);
  const yOf = (v: number) => bottom - (v / maxVal) * plotH;

  const madePts = months.map((d, i) => `${xOf(i).toFixed(1)},${yOf(d.made).toFixed(1)}`).join(' ');
  const soldPts = months.map((d, i) => `${xOf(i).toFixed(1)},${yOf(d.sold).toFixed(1)}`).join(' ');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
      <figure className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
        <img
          src="/assets/bing-xi/karawo_mawar.jpg"
          alt="Handmade embroidered Karawo cloth from Gorontalo showing intricate geometric patterns in blue, gold, and green"
          className="w-full h-auto rounded border border-slate-100 mx-auto block object-cover"
        />
        <figcaption className="text-[11px] italic text-slate-500 text-center mt-2">
          Kain sulam khas Gorontalo (Karawo)
        </figcaption>
      </figure>

      <figure className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
        <svg
          viewBox="0 0 530 266"
          className="w-full h-auto block"
          role="img"
          aria-label="Dual line chart of Karawo cloth of group Mawar (simulated data). Made: Jul 12, Aug 15, Sep 18, Oct 21, Nov 24, Dec 27. Sold: Jul 12, Aug 15, Sep 18, Oct 20, Nov 20, Dec 18."
        >
          <text
            x={(left + right) / 2}
            y="20"
            textAnchor="middle"
            className="fill-slate-900 text-[12.5px] font-semibold"
          >
            Karawo cloth of group “Mawar” (simulated data)
          </text>

          {ticks.map((t) => {
            const y = yOf(t);
            return (
              <g key={t}>
                <line x1={left} y1={y} x2={right} y2={y} stroke="#CBD5E1" strokeWidth="0.9" />
                <line x1={left - 5} y1={y} x2={left} y2={y} stroke="#0F172A" strokeWidth="1.2" />
                <text
                  x={left - 9}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-slate-800 text-[10.5px] font-mono"
                >
                  {t}
                </text>
              </g>
            );
          })}

          {months.map((d, i) => (
            <line
              key={`vx-${d.m}`}
              x1={xOf(i)}
              y1={top}
              x2={xOf(i)}
              y2={bottom}
              stroke="#E2E8F0"
              strokeWidth="0.9"
            />
          ))}

          <rect
            x={left}
            y={top}
            width={plotW}
            height={plotH}
            fill="none"
            stroke="#0F172A"
            strokeWidth="1.3"
          />

          <polyline
            fill="none"
            stroke="#C0392B"
            strokeWidth="2.5"
            strokeLinejoin="round"
            points={madePts}
          />
          <polyline
            fill="none"
            stroke="#1B6CA8"
            strokeWidth="2.5"
            strokeDasharray="7 4"
            strokeLinejoin="round"
            points={soldPts}
          />

          {months.map((d, i) => {
            const cx = xOf(i);
            const ym = yOf(d.made);
            const ys = yOf(d.sold);
            return (
              <g key={d.m}>
                <circle cx={cx} cy={ym} r="5" fill="#C0392B" />
                <rect x={cx - 4.5} y={ys - 4.5} width="9" height="9" fill="#1B6CA8" />
                <text
                  x={cx}
                  y={ym - 10}
                  textAnchor="middle"
                  className="fill-[#C0392B] text-[10.5px] font-bold font-mono"
                >
                  {d.made}
                </text>
                {d.sold !== d.made && (
                  <text
                    x={cx}
                    y={ys + 18}
                    textAnchor="middle"
                    className="fill-[#1B6CA8] text-[10.5px] font-bold font-mono"
                  >
                    {d.sold}
                  </text>
                )}
                <line x1={cx} y1={bottom} x2={cx} y2={bottom + 4} stroke="#0F172A" strokeWidth="1.1" />
                <text
                  x={cx}
                  y={bottom + 18}
                  textAnchor="middle"
                  className="fill-slate-800 text-[11.5px] font-medium"
                >
                  {d.m}
                </text>
              </g>
            );
          })}

          {/* Legend */}
          <g transform={`translate(${left + 9}, ${top + 8})`}>
            <rect
              x="0"
              y="0"
              width="86"
              height="44"
              rx="4"
              fill="#FFFFFF"
              fillOpacity="0.96"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
            <line x1="8" y1="14" x2="34" y2="14" stroke="#C0392B" strokeWidth="2.3" />
            <circle cx="21" cy="14" r="4.2" fill="#C0392B" />
            <text x="41" y="18" className="fill-slate-800 text-[10.5px] font-medium">
              Made
            </text>
            <line
              x1="8"
              y1="31"
              x2="34"
              y2="31"
              stroke="#1B6CA8"
              strokeWidth="2.3"
              strokeDasharray="5 3"
            />
            <rect x="17" y="27" width="8" height="8" fill="#1B6CA8" />
            <text x="41" y="35" className="fill-slate-800 text-[10.5px] font-medium">
              Sold
            </text>
          </g>

          <text
            x="17"
            y={(top + bottom) / 2}
            textAnchor="middle"
            transform={`rotate(-90 17 ${(top + bottom) / 2})`}
            className="fill-slate-800 text-[11px] font-medium"
          >
            Number of sheets
          </text>
        </svg>
        <figcaption className="text-[11px] italic text-slate-500 text-center mt-1">
          Grafik jumlah kain karawo yang dibuat (Made) dan terjual (Sold), Jul–Des.
        </figcaption>
      </figure>
    </div>
  );
}

/**
 * Bahasa Inggris Kelas XII — Stimulus 7 (Text N1): Fish Catch Bar Chart & 8 m × 5 m Planting Area
 */
function BingXIIFishMangroveStimulus7() {
  const data = [
    { day: 'Mon', kg: 40 },
    { day: 'Tue', kg: 60 },
    { day: 'Wed', kg: 30 },
    { day: 'Thu', kg: 50 },
    { day: 'Fri', kg: 70 },
  ];
  const left = 58;
  const right = 456;
  const top = 34;
  const bottom = 208;
  const plotW = right - left;
  const plotH = bottom - top;
  const maxVal = 85;
  const ticks = [0, 20, 40, 60, 80];
  const yOf = (v: number) => bottom - (v / maxVal) * plotH;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
      {/* Bar chart: Fish Catch in Bongo Village (kg) */}
      <figure className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
        <svg
          viewBox="0 0 478 248"
          className="w-full h-auto block"
          role="img"
          aria-label="Bar chart of Fish Catch in Bongo Village (kg): Mon 40, Tue 60, Wed 30, Thu 50, Fri 70"
        >
          <text
            x={(left + right) / 2}
            y="20"
            textAnchor="middle"
            className="fill-slate-900 text-[12px] font-bold"
          >
            Fish Catch in Bongo Village (kg)
          </text>

          {ticks.map((t) => {
            const y = yOf(t);
            return (
              <g key={t}>
                <line
                  x1={left}
                  y1={y}
                  x2={right}
                  y2={y}
                  stroke={t === 0 ? '#334155' : '#E2E8F0'}
                  strokeWidth={t === 0 ? '1.3' : '0.9'}
                />
                <line x1={left - 4} y1={y} x2={left} y2={y} stroke="#334155" strokeWidth="1.2" />
                <text
                  x={left - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-slate-700 text-[10.5px] font-mono"
                >
                  {t}
                </text>
              </g>
            );
          })}

          <line x1={left} y1={top} x2={left} y2={bottom} stroke="#334155" strokeWidth="1.3" />
          <line x1={left} y1={bottom} x2={right} y2={bottom} stroke="#334155" strokeWidth="1.3" />

          {data.map((d, i) => {
            const slot = plotW / data.length;
            const barW = 54;
            const x = left + slot * i + (slot - barW) / 2;
            const y = yOf(d.kg);
            return (
              <g key={d.day}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={bottom - y}
                  fill="#5489B3"
                  stroke="#1E3A5F"
                  strokeWidth="1"
                />
                <text
                  x={x + barW / 2}
                  y={y - 6}
                  textAnchor="middle"
                  className="fill-slate-900 text-[10.5px] font-bold font-mono"
                >
                  {d.kg}
                </text>
                <line
                  x1={x + barW / 2}
                  y1={bottom}
                  x2={x + barW / 2}
                  y2={bottom + 4}
                  stroke="#334155"
                  strokeWidth="1.1"
                />
                <text
                  x={x + barW / 2}
                  y={bottom + 18}
                  textAnchor="middle"
                  className="fill-slate-800 text-[11px] font-medium"
                >
                  {d.day}
                </text>
              </g>
            );
          })}

          <text
            x={(left + right) / 2}
            y="241"
            textAnchor="middle"
            className="fill-slate-700 text-[10.5px] font-medium"
          >
            Day
          </text>
          <text
            x="18"
            y={(top + bottom) / 2}
            textAnchor="middle"
            transform={`rotate(-90 18 ${(top + bottom) / 2})`}
            className="fill-slate-700 text-[10.5px] font-medium"
          >
            Fish (kg)
          </text>
        </svg>
        <figcaption className="text-[11px] italic text-slate-500 text-center mt-1">
          Grafik hasil tangkapan ikan (Table 1, data simulasi).
        </figcaption>
      </figure>

      {/* Rectangle diagram: 8 m × 5 m Mangrove planting area */}
      <figure className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between">
        <div className="flex-1 flex items-center justify-center">
          <svg
            viewBox="0 0 320 206"
            className="w-full h-auto max-w-[300px] block"
            role="img"
            aria-label="Rectangular mangrove planting area measuring 8 m long and 5 m wide with a rope around the edge"
          >
            <text
              x="148"
              y="26"
              textAnchor="middle"
              className="fill-slate-900 text-[12.5px] font-bold font-mono"
            >
              8 m
            </text>
            <rect
              x="36"
              y="38"
              width="224"
              height="140"
              fill="#D4E8D0"
              stroke="#2C6B3F"
              strokeWidth="2.4"
              strokeDasharray="7 4"
            />
            <text
              x="148"
              y="95"
              textAnchor="middle"
              className="fill-slate-800 text-[11.5px] font-semibold"
            >
              Mangrove
            </text>
            <text
              x="148"
              y="111"
              textAnchor="middle"
              className="fill-slate-800 text-[11.5px] font-semibold"
            >
              planting area
            </text>
            <text
              x="148"
              y="128"
              textAnchor="middle"
              className="fill-slate-700 text-[10.5px]"
            >
              (rope around the edge)
            </text>
            <text
              x="275"
              y="112"
              textAnchor="start"
              className="fill-slate-900 text-[12.5px] font-bold font-mono"
            >
              5 m
            </text>
          </svg>
        </div>
        <figcaption className="text-[11px] italic text-slate-500 text-center mt-1">
          Planting area: 8 m long × 5 m wide (rope around the edge).
        </figcaption>
      </figure>
    </div>
  );
}

function renderStimulusTable(table: NonNullable<Stimulus['table']>) {
  return (
    <div className="space-y-1.5 py-1">
      {table.caption && (
        <p className="text-xs font-semibold text-slate-700 text-center">{table.caption}</p>
      )}
      <div className="overflow-x-auto bg-white border border-slate-200 rounded-md">
        <table className="w-full text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-[#0F2A56] text-white">
              {table.headers.map((h, i) => (
                <th
                  key={i}
                  className={`px-3 py-2 font-semibold border-r border-blue-900/40 last:border-r-0 ${
                    i === 0 ? 'text-center' : 'text-right'
                  }`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx} className="border-t border-slate-200 even:bg-slate-50/70">
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-3 py-1.5 font-mono tabular-nums text-slate-800 border-r border-slate-200 last:border-r-0 ${
                      cIdx === 0
                        ? typeof cell === 'string' && cell.length > 3
                          ? 'text-left font-sans font-semibold'
                          : 'text-center font-semibold'
                        : 'text-right'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const StimulusCard: React.FC<{ stimulus: Stimulus; compact?: boolean }> = ({
  stimulus,
  compact = false,
}) => {
  return (
    <div className="bg-slate-50/90 border border-slate-200 rounded-lg p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2.5">
        <div>
          <p className="text-xs font-semibold text-blue-900 tracking-wide">
            Stimulus {stimulus.id} · {stimulus.questionRange}
          </p>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">{stimulus.title}</h3>
        </div>
      </div>

      <div className={`space-y-2.5 text-slate-700 leading-relaxed ${compact ? 'text-sm' : 'text-[15px]'}`}>
        {stimulus.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}

        {stimulus.table && renderStimulusTable(stimulus.table)}

        {stimulus.extraTable && renderStimulusTable(stimulus.extraTable)}

        {stimulus.visualType && <div className="py-1">{renderVisual(stimulus.visualType)}</div>}

        {stimulus.extraLines && (
          <ul className="space-y-1.5 pl-4 list-disc text-slate-700">
            {stimulus.extraLines.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ul>
        )}
      </div>

      <p className="text-xs italic text-slate-500">{stimulus.note}</p>
    </div>
  );
};
