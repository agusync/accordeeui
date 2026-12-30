import React, { useMemo, useState } from 'react';
import { Filter, Plus, Search } from 'lucide-react';
import { RecordRow, WORKSPACE_DATA } from '../data/accordeeData';

const TONE_CLASS: Record<RecordRow['statusTone'], string> = {
  neutral: 'bg-[var(--ac-panel-bg)] text-[var(--ac-text-secondary)]',
  blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  rose: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export const WorkspacePage: React.FC<{ routeKey: string }> = ({ routeKey }) => {
  const data = WORKSPACE_DATA[routeKey] ?? WORKSPACE_DATA.inbox;
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data.rows;
    return data.rows.filter(
      (r) =>
        r.primary.toLowerCase().includes(q) ||
        r.secondary.toLowerCase().includes(q) ||
        r.owner.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
    );
  }, [data.rows, query]);

  return (
    <div className="mx-auto w-full max-w-[1160px] space-y-5 p-4 sm:p-6 ac-enter">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-[11.5px] font-medium uppercase tracking-wide text-[var(--ac-text-muted)]">
            {data.section}
          </div>
          <h1 className="mt-0.5 text-[22px] font-semibold tracking-tight text-[var(--ac-text-primary)]">
            {data.title}
          </h1>
          <p className="mt-0.5 text-[13px] text-[var(--ac-text-muted)]">{data.subtitle}</p>
        </div>

        <button
          type="button"
          className="flex h-8 items-center gap-1.5 rounded-[8px] bg-[var(--ac-brand)] px-3 text-[12.5px] font-medium text-[var(--ac-brand-fg)] transition-opacity hover:opacity-90"
        >
          <Plus className="h-3.5 w-3.5" />
          {data.primaryAction}
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {data.stats.map((st) => (
          <div
            key={st.label}
            className="rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-3.5"
          >
            <div className="text-[12px] text-[var(--ac-text-muted)]">{st.label}</div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="text-[22px] font-medium tracking-tight text-[var(--ac-text-primary)]">
                {st.value}
              </span>
              <span className="text-[11.5px] text-[var(--ac-text-muted)]">{st.delta}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex h-8 flex-1 min-w-[220px] max-w-[360px] items-center gap-2 rounded-[8px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] px-2.5">
          <Search className="h-3.5 w-3.5 text-[var(--ac-text-muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${data.title.toLowerCase()}…`}
            className="w-full bg-transparent text-[13px] outline-none placeholder:text-[var(--ac-text-muted)]"
          />
        </div>
        <button
          type="button"
          className="flex h-8 items-center gap-1.5 rounded-[8px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] px-2.5 text-[12.5px] text-[var(--ac-text-secondary)] hover:bg-[var(--ac-panel-bg)]"
        >
          <Filter className="h-3.5 w-3.5" />
          Filter
        </button>
      </div>

      {/* Records Table */}
      <div className="overflow-x-auto rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)]">
        <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-[var(--ac-border)] text-[11.5px] font-medium text-[var(--ac-text-muted)]">
              <th className="px-4 py-2.5">{data.columns[0]}</th>
              <th className="px-4 py-2.5">{data.columns[1]}</th>
              <th className="px-4 py-2.5">{data.columns[2]}</th>
              <th className="px-4 py-2.5 text-right">{data.columns[3]}</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-10 text-center text-[var(--ac-text-muted)]">
                  No matching records found.
                </td>
              </tr>
            ) : (
              filteredRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-[var(--ac-border)] last:border-b-0 transition-colors hover:bg-[var(--ac-panel-bg)]/50"
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-[var(--ac-text-primary)]">{row.primary}</div>
                    <div className="mt-0.5 text-[12px] text-[var(--ac-text-muted)]">
                      {row.secondary}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${TONE_CLASS[row.statusTone]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[var(--ac-text-secondary)]">{row.owner}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="font-medium tabular-nums text-[var(--ac-text-primary)]">
                      {row.metric}
                    </div>
                    <div className="text-[11px] text-[var(--ac-text-muted)]">{row.date}</div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
