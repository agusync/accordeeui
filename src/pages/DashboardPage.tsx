import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, LayoutGrid, Pencil, Plus } from 'lucide-react';

const DASH_TABS = ['Overview', 'Revenue', 'Renewals', 'Pipeline', 'Support', 'Relationships'];

const LINE_DATA: Record<string, { labels: string[]; collected: number[]; invoiced: number[] }> = {
  '3M': {
    labels: ['Aug', 'Sep', 'Oct'],
    collected: [305, 312, 22],
    invoiced: [358, 352, 128],
  },
  '6M': {
    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    collected: [262, 72, 98, 305, 312, 22],
    invoiced: [264, 88, 102, 358, 352, 128],
  },
  '12M': {
    labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    collected: [82, 36, 344, 302, 282, 310, 260, 74, 96, 304, 310, 24],
    invoiced: [82, 36, 344, 306, 284, 312, 260, 88, 102, 356, 352, 126],
  },
};

const DONUT_SEGMENTS = [
  { label: 'Active', count: 43, pct: 66, color: '#16a34a' },
  { label: 'Expiring', count: 8, pct: 12, color: '#f59e0b' },
  { label: 'Awaiting signature', count: 11, pct: 17, color: '#2563eb' },
  { label: 'Draft', count: 3, pct: 5, color: '#71717a' },
];

function Sparkline({ points, dotColor = '#2a78d6' }: { points: number[]; dotColor?: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const w = 74;
  const h = 24;
  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - 3 - ((p - min) / (max - min || 1)) * (h - 6);
    return `${x},${y}`;
  });
  const last = coords[coords.length - 1].split(',');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polyline
        fill="none"
        stroke="var(--ac-text-muted)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords.join(' ')}
      />
      <circle cx={last[0]} cy={last[1]} r="2.5" fill={dotColor} />
    </svg>
  );
}

export const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [range, setRange] = useState<'3M' | '6M' | '12M'>('12M');

  const chart = LINE_DATA[range];
  const svgW = 680;
  const svgH = 220;
  const padL = 46;
  const padR = 16;
  const padT = 12;
  const padB = 28;
  const innerW = svgW - padL - padR;
  const innerH = svgH - padT - padB;
  const maxVal = 500;

  const toPath = (arr: number[]) =>
    arr
      .map((v, i) => {
        const x = padL + (i / (arr.length - 1)) * innerW;
        const y = padT + innerH - (v / maxVal) * innerH;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  const totalDonut = DONUT_SEGMENTS.reduce((sum, s) => sum + s.count, 0);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let offsetAcc = 0;

  return (
    <div className="flex min-h-full flex-col ac-enter">
      {/* Sub-tab bar */}
      <div className="sticky top-0 z-20 flex h-[44px] shrink-0 items-center justify-between gap-2 border-b border-[var(--ac-border)] bg-[var(--ac-app-bg)] px-3">
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto">
          {DASH_TABS.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`flex h-7 shrink-0 items-center gap-1.5 rounded-[7px] px-2.5 text-[13px] transition-colors ${
                  active
                    ? 'bg-[var(--ac-panel-bg)] font-medium text-[var(--ac-text-primary)]'
                    : 'text-[var(--ac-text-secondary)] hover:bg-[var(--ac-panel-bg)]/60 hover:text-[var(--ac-text-primary)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5 opacity-65" />
                {tab}
                {active && <ChevronDown className="h-3 w-3 opacity-60" />}
              </button>
            );
          })}
          <span className="mx-1 h-4 w-px shrink-0 bg-[var(--ac-border)]" />
          <button
            type="button"
            className="flex h-7 shrink-0 items-center gap-1 rounded-[7px] px-2 text-[12.5px] text-[var(--ac-text-secondary)] hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Dashboard
          </button>
        </div>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button
            type="button"
            className="flex h-7 items-center gap-1.5 rounded-[7px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] px-2.5 text-[12.5px] font-medium text-[var(--ac-text-primary)] hover:bg-[var(--ac-panel-bg)]"
          >
            <Pencil className="h-3 w-3" />
            Edit Cards
          </button>
          <button
            type="button"
            className="flex h-7 items-center gap-1.5 rounded-[7px] bg-[var(--ac-brand)] px-2.5 text-[12.5px] font-medium text-[var(--ac-brand-fg)] hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Card
          </button>
        </div>
      </div>

      {/* Dashboard Canvas */}
      <div className="space-y-4 p-4 sm:p-5">
        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-4">
            <div className="text-[12.5px] text-[var(--ac-text-muted)]">Annual recurring revenue</div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="truncate text-[26px] font-medium leading-none tracking-tight text-[var(--ac-text-primary)]">
                $3,215,500
              </span>
              <Sparkline points={[42, 46, 51, 58, 63, 71, 78, 86]} />
            </div>
            <div className="mt-2.5 text-[12px] text-[var(--ac-text-muted)]">51 live contracts</div>
          </div>

          <div className="rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-4">
            <div className="text-[12.5px] text-[var(--ac-text-muted)]">Collected this month</div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="text-[26px] font-medium leading-none tracking-tight text-[var(--ac-text-primary)]">
                $14,540
              </span>
              <Sparkline points={[44, 41, 88, 72, 74, 34, 82, 22]} />
            </div>
            <div className="mt-2.5 text-[12px] text-[var(--ac-text-muted)]">$309,771 in Sep</div>
          </div>

          <div className="rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-4">
            <div className="text-[12.5px] text-[var(--ac-text-muted)]">Customers</div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="text-[26px] font-medium leading-none tracking-tight text-[var(--ac-text-primary)]">
                51
              </span>
              <Sparkline points={[26, 30, 34, 38, 40, 44, 48, 51]} />
            </div>
            <div className="mt-2.5 text-[12px] text-[var(--ac-text-muted)]">with a live contract</div>
          </div>

          <div className="rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-4">
            <div className="text-[12.5px] text-[var(--ac-text-muted)]">Owed to you</div>
            <div className="mt-2 text-[26px] font-medium leading-none tracking-tight text-[var(--ac-text-primary)]">
              $186,250
            </div>
            <div className="mt-2.5 text-[12px] font-medium text-rose-500">$81,120 overdue</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          {/* Collected vs invoiced */}
          <div className="rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-4 lg:col-span-2">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[13.5px] font-medium text-[var(--ac-text-primary)]">
                  Collected vs invoiced
                </h2>
                <div className="mt-1.5 flex items-center gap-3 text-[12px] text-[var(--ac-text-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-[2.5px] w-2.5 rounded-full bg-[#2a78d6]" />
                    Collected
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-[2.5px] w-2.5 rounded-full bg-[#eb6834]" />
                    Invoiced
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center rounded-[7px] border border-[var(--ac-border)] p-0.5 text-[11.5px]">
                  {(['3M', '6M', '12M'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRange(r)}
                      className={`rounded-[5px] px-2 py-0.5 font-medium transition-colors ${
                        range === r
                          ? 'bg-[var(--ac-panel-bg)] text-[var(--ac-text-primary)]'
                          : 'text-[var(--ac-text-muted)] hover:text-[var(--ac-text-primary)]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <Link
                  to="/transactions"
                  className="inline-flex items-center gap-1 text-[12px] text-[var(--ac-text-muted)] hover:text-[var(--ac-text-primary)]"
                >
                  Transactions <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full min-w-[460px]">
                {[0, 250, 500].map((tick) => {
                  const y = padT + innerH - (tick / maxVal) * innerH;
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        x2={svgW - padR}
                        y1={y}
                        y2={y}
                        stroke="var(--ac-border)"
                        strokeDasharray={tick === 0 ? undefined : '2 2'}
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="var(--ac-text-muted)"
                        fontSize="11"
                      >
                        ${tick === 0 ? '0' : `${tick}K`}
                      </text>
                    </g>
                  );
                })}
                <path
                  d={toPath(chart.collected)}
                  fill="none"
                  stroke="#2a78d6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={toPath(chart.invoiced)}
                  fill="none"
                  stroke="#eb6834"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {chart.labels.map((label, i) => {
                  if (range === '12M' && i % 2 === 0) return null;
                  const x = padL + (i / (chart.labels.length - 1)) * innerW;
                  return (
                    <text
                      key={label}
                      x={x}
                      y={svgH - 6}
                      textAnchor="middle"
                      fill="var(--ac-text-muted)"
                      fontSize="11"
                    >
                      {label}
                    </text>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Contracts by status */}
          <div className="rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[13.5px] font-medium text-[var(--ac-text-primary)]">
                Contracts by status
              </h2>
              <Link
                to="/contracts"
                className="inline-flex items-center gap-1 text-[12px] text-[var(--ac-text-muted)] hover:text-[var(--ac-text-primary)]"
              >
                Contracts <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="flex flex-col items-center py-2">
              <div className="relative h-[140px] w-[140px]">
                <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
                  {DONUT_SEGMENTS.map((seg) => {
                    const segLen = (seg.count / totalDonut) * circumference;
                    const dashOffset = -offsetAcc;
                    offsetAcc += segLen;
                    return (
                      <circle
                        key={seg.label}
                        cx="70"
                        cy="70"
                        r={radius}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth="16"
                        strokeDasharray={`${Math.max(segLen - 2, 0)} ${circumference}`}
                        strokeDashoffset={dashOffset}
                      />
                    );
                  })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[22px] font-medium leading-none text-[var(--ac-text-primary)]">
                    65
                  </span>
                  <span className="mt-1 text-[11px] text-[var(--ac-text-muted)]">Contracts</span>
                </div>
              </div>

              <div className="mt-4 w-full space-y-2 text-[12.5px]">
                {DONUT_SEGMENTS.map((seg) => (
                  <div key={seg.label} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[var(--ac-text-secondary)]">
                      <span
                        className="h-2.5 w-2.5 rounded-[3px]"
                        style={{ background: seg.color }}
                      />
                      {seg.label}
                    </span>
                    <span className="flex items-center gap-3 tabular-nums">
                      <strong className="font-medium text-[var(--ac-text-primary)]">
                        {seg.count}
                      </strong>
                      <span className="w-8 text-right text-[var(--ac-text-muted)]">{seg.pct}%</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 2-column row */}
        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
          <div className="rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[13.5px] font-medium text-[var(--ac-text-primary)]">
                Pipeline funnel
              </h2>
              <Link
                to="/leads"
                className="inline-flex items-center gap-1 text-[12px] text-[var(--ac-text-muted)] hover:text-[var(--ac-text-primary)]"
              >
                Leads <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="space-y-2.5">
              {[
                { label: 'Inbound MQL', value: 142, pct: 100, color: 'var(--age-1)' },
                { label: 'Qualified Discovery', value: 68, pct: 64, color: 'var(--age-2)' },
                { label: 'Proposal & Quote', value: 29, pct: 38, color: 'var(--age-3)' },
                { label: 'Closed Won', value: 14, pct: 20, color: 'var(--age-4)' },
              ].map((step) => (
                <div key={step.label} className="space-y-1">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[var(--ac-text-secondary)]">{step.label}</span>
                    <span className="font-medium text-[var(--ac-text-primary)]">{step.value}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--ac-panel-bg)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${step.pct}%`, background: step.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[13.5px] font-medium text-[var(--ac-text-primary)]">
                Pipeline by source
              </h2>
              <Link
                to="/leads"
                className="inline-flex items-center gap-1 text-[12px] text-[var(--ac-text-muted)] hover:text-[var(--ac-text-primary)]"
              >
                Leads <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="space-y-2.5">
              {[
                { label: 'Organic Search', value: '$148,000', pct: 76, color: 'var(--series-1)' },
                { label: 'Partner Intros', value: '$94,000', pct: 54, color: 'var(--series-3)' },
                { label: 'Outbound (Aether)', value: '$46,000', pct: 31, color: 'var(--series-2)' },
                { label: 'Events & Webinars', value: '$24,000', pct: 18, color: 'var(--series-4)' },
              ].map((src) => (
                <div key={src.label} className="space-y-1">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[var(--ac-text-secondary)]">{src.label}</span>
                    <span className="font-medium text-[var(--ac-text-primary)]">{src.value}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--ac-panel-bg)]">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${src.pct}%`, background: src.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
