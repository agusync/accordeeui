import React from 'react';
import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { ACCENT_OPTIONS, useTheme } from '../components/ThemeContext';

export const SettingsPage: React.FC = () => {
  const { theme, setTheme, accent, setAccent } = useTheme();

  return (
    <div className="mx-auto w-full max-w-[780px] space-y-6 p-4 sm:p-6 ac-enter">
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight text-[var(--ac-text-primary)]">
          General Settings
        </h1>
        <p className="mt-0.5 text-[13px] text-[var(--ac-text-muted)]">
          Manage your workspace profile, theme, and accent color.
        </p>
      </div>

      <section className="space-y-4 rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-5">
        <h2 className="text-[14px] font-medium text-[var(--ac-text-primary)]">Workspace</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-[12.5px]">
            <span className="text-[var(--ac-text-secondary)]">Organization name</span>
            <input
              defaultValue="Locally inc."
              className="h-9 w-full rounded-[8px] border border-[var(--ac-border)] bg-[var(--ac-app-bg)] px-3 text-[13px] outline-none focus:border-[var(--ac-text-muted)]"
            />
          </label>
          <label className="space-y-1.5 text-[12.5px]">
            <span className="text-[var(--ac-text-secondary)]">Owner email</span>
            <input
              defaultValue="jane@locally.inc"
              className="h-9 w-full rounded-[8px] border border-[var(--ac-border)] bg-[var(--ac-app-bg)] px-3 text-[13px] outline-none focus:border-[var(--ac-text-muted)]"
            />
          </label>
        </div>
      </section>

      <section className="space-y-4 rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-5">
        <h2 className="text-[14px] font-medium text-[var(--ac-text-primary)]">Appearance</h2>
        <div className="grid grid-cols-3 gap-2.5">
          {(
            [
              { id: 'light', label: 'Light', icon: Sun },
              { id: 'dark', label: 'Dark', icon: Moon },
              { id: 'system', label: 'System', icon: Monitor },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTheme(id)}
              className={`flex items-center justify-center gap-2 rounded-[8px] border px-3 py-2.5 text-[13px] transition-colors ${
                theme === id
                  ? 'border-[var(--ac-brand)] bg-[var(--ac-panel-bg)] font-medium text-[var(--ac-text-primary)]'
                  : 'border-[var(--ac-border)] text-[var(--ac-text-secondary)] hover:bg-[var(--ac-panel-bg)]/50'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="pt-2">
          <div className="mb-2 text-[12.5px] text-[var(--ac-text-secondary)]">Accent color</div>
          <div className="flex flex-wrap items-center gap-2.5">
            {ACCENT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAccent(opt.id)}
                className={`flex items-center gap-2 rounded-[8px] border px-3 py-1.5 text-[12.5px] transition-colors ${
                  accent === opt.id
                    ? 'border-[var(--ac-brand)] bg-[var(--ac-panel-bg)] font-medium text-[var(--ac-text-primary)]'
                    : 'border-[var(--ac-border)] text-[var(--ac-text-secondary)] hover:bg-[var(--ac-panel-bg)]/50'
                }`}
              >
                <span
                  className="flex h-4 w-4 items-center justify-center rounded-full"
                  style={{ background: opt.swatch }}
                >
                  {accent === opt.id && <Check className="h-2.5 w-2.5 text-white" />}
                </span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
