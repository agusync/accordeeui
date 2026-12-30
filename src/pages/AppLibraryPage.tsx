import React, { useState } from 'react';
import { Check, Search } from 'lucide-react';
import { SUGGESTED_APPS } from '../data/accordeeData';

export const AppLibraryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [connected, setConnected] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(SUGGESTED_APPS.map((a) => [a.id, Boolean(a.connected)]))
  );

  const filtered = SUGGESTED_APPS.filter(
    (app) =>
      app.name.toLowerCase().includes(query.toLowerCase()) ||
      app.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto w-full max-w-[1160px] space-y-5 p-4 sm:p-6 ac-enter">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-[var(--ac-text-primary)]">
            App Library
          </h1>
          <p className="mt-0.5 text-[13px] text-[var(--ac-text-muted)]">
            Connect tools and MCP servers so your agents can act across your workspace.
          </p>
        </div>
        <div className="flex h-8 w-full max-w-[260px] items-center gap-2 rounded-[8px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] px-2.5">
          <Search className="h-3.5 w-3.5 text-[var(--ac-text-muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps…"
            className="w-full bg-transparent text-[13px] outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((app) => {
          const isOn = connected[app.id];
          return (
            <div
              key={app.id}
              className="flex flex-col justify-between rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-4"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[13px] font-semibold text-white"
                      style={{ background: app.color }}
                    >
                      {app.name[0]}
                    </span>
                    <div>
                      <div className="text-[13.5px] font-medium text-[var(--ac-text-primary)]">
                        {app.name}
                      </div>
                      <div className="text-[11px] text-[var(--ac-text-muted)]">{app.category}</div>
                    </div>
                  </div>
                  {app.badge && (
                    <span className="rounded-full bg-[var(--ac-panel-bg)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--ac-text-muted)]">
                      {app.badge}
                    </span>
                  )}
                </div>
                <p className="text-[12.5px] leading-[1.5] text-[var(--ac-text-muted)]">
                  {app.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setConnected((prev) => ({ ...prev, [app.id]: !prev[app.id] }))}
                className={`mt-4 flex h-8 w-full items-center justify-center gap-1.5 rounded-[8px] text-[12.5px] font-medium transition-colors ${
                  isOn
                    ? 'border border-[var(--ac-border)] bg-[var(--ac-panel-bg)] text-[var(--ac-text-primary)]'
                    : 'bg-[var(--ac-brand)] text-[var(--ac-brand-fg)] hover:opacity-90'
                }`}
              >
                {isOn && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                {isOn ? 'Connected' : 'Connect'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
