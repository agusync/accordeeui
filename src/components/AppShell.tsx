import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Banknote,
  Building2,
  Calendar,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronsUpDown,
  CircleHelp,
  Clock,
  CreditCard,
  FileSignature,
  FileText,
  FolderOpen,
  Headphones,
  History,
  Inbox,
  LayoutGrid,
  Mail,
  Menu,
  MessageSquare,
  Monitor,
  Moon,
  MoreHorizontal,
  Package,
  Palette,
  PanelLeft,
  PenTool,
  Receipt,
  Search,
  Settings,
  Share2,
  Sparkles,
  Sun,
  Users,
  Workflow,
  X,
  Zap,
  GitBranch,
  UserPlus,
  Handshake,
} from 'lucide-react';
import { AgentIcon, SoftMeshAvatar } from './AgentIcon';
import { ACCENT_OPTIONS, useTheme } from './ThemeContext';

interface NavLinkItem {
  to: string;
  label: string;
  icon: React.FC<{ className?: string }>;
  badge?: string;
  shortcut?: string;
  isAgent?: boolean;
}

const TOP_NAV: NavLinkItem[] = [
  { to: '/', label: 'Agents', icon: Sparkles, shortcut: '⌘ Y', isAgent: true },
  { to: '/home', label: 'Dashboard', icon: Monitor },
  { to: '/inbox', label: 'Inbox', icon: Inbox, badge: '39' },
  { to: '/messages', label: 'Messages', icon: MessageSquare, badge: '17' },
];

const YOUR_SPACE_NAV: NavLinkItem[] = [
  { to: '/emails', label: 'Emails', icon: Mail, badge: '6' },
  { to: '/meetings', label: 'Meetings', icon: Calendar },
  { to: '/tasks', label: 'Tasks', icon: CheckSquare, badge: '15' },
  { to: '/notes', label: 'Notes', icon: FileText },
  { to: '/whiteboards', label: 'Whiteboards', icon: PenTool },
];

const COMPANY_NAV: NavLinkItem[] = [
  { to: '/leads', label: 'Leads', icon: UserPlus, badge: '8' },
  { to: '/customers', label: 'Customers', icon: Users },
  { to: '/quotes', label: 'Quotes', icon: FileSignature },
  { to: '/contracts', label: 'Contracts', icon: Handshake },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/network', label: 'Network', icon: Building2 },
  { to: '/helpdesk', label: 'Helpdesk', icon: Headphones },
  { to: '/documents', label: 'Documents', icon: FolderOpen },
  { to: '/workflows', label: 'Workflows', icon: Workflow },
];

const FINANCE_NAV: NavLinkItem[] = [
  { to: '/invoices', label: 'Invoices', icon: Receipt, badge: '17' },
  { to: '/balances', label: 'Balances', icon: Banknote },
  { to: '/transactions', label: 'Transactions', icon: CreditCard },
];

const COLLABORATOR_AVATARS = [
  { name: 'Jane Moore', bg: 'radial-gradient(circle at 30% 30%, #fde68a, #f97316, #ec4899)' },
  { name: 'Marcus Chen', bg: 'radial-gradient(circle at 30% 30%, #fef3c7, #fb923c, #f43f5e)' },
  { name: 'Elena Novak', bg: 'radial-gradient(circle at 30% 30%, #e0f2fe, #60a5fa, #818cf8)' },
  { name: 'David Park', bg: 'radial-gradient(circle at 30% 30%, #f3e8ff, #c084fc, #3b82f6)' },
  { name: 'Rune Agent', bg: 'radial-gradient(circle at 30% 30%, #fdf2f8, #ec4899, #7c3aed)' },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, setTheme, accent, setAccent } = useTheme();

  const [bannerOpen, setBannerOpen] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [yourSpaceOpen, setYourSpaceOpen] = useState(true);
  const [companyOpen, setCompanyOpen] = useState(true);
  const [financeOpen, setFinanceOpen] = useState(true);
  const [themesOpen, setThemesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickChatToast, setQuickChatToast] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        navigate('/');
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setThemesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const allNavItems = useMemo(
    () => [
      ...TOP_NAV,
      ...YOUR_SPACE_NAV,
      ...COMPANY_NAV,
      ...FINANCE_NAV,
      { to: '/apps', label: 'App Library', icon: LayoutGrid },
      { to: '/settings/general', label: 'Settings', icon: Settings },
      { to: '/memory', label: 'Memory', icon: History },
    ],
    []
  );

  const filteredSearchItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allNavItems;
    return allNavItems.filter((item) => item.label.toLowerCase().includes(q));
  }, [allNavItems, searchQuery]);

  const headerMeta = useMemo(() => {
    const path = location.pathname;
    if (path === '/') return { isAgent: true, section: 'Agent', title: 'Ask Rune' };
    if (path === '/home') return { isAgent: false, section: '', title: 'Dashboard', icon: Monitor };
    if (path === '/apps') return { isAgent: false, section: '', title: 'App Library', icon: LayoutGrid };
    if (path.startsWith('/settings')) return { isAgent: false, section: 'Workspace', title: 'Settings', icon: Settings };
    if (path === '/memory') return { isAgent: false, section: 'Agent', title: 'Memory', icon: History };
    const found = allNavItems.find((n) => n.to === path);
    if (found) return { isAgent: false, section: '', title: found.label, icon: found.icon };
    return { isAgent: false, section: '', title: 'Accordee', icon: Sparkles };
  }, [location.pathname, allNavItems]);

  const renderNavLink = (item: NavLinkItem) => {
    const active =
      item.to === '/'
        ? location.pathname === '/'
        : location.pathname === item.to ||
          (item.to === '/settings/general' && location.pathname.startsWith('/settings'));
    const Icon = item.icon;
    return (
      <Link
        key={item.to}
        to={item.to}
        className={`group flex h-[30px] items-center gap-2 rounded-[7px] px-2 text-[13px] transition-colors duration-150 ${
          active
            ? 'bg-[var(--ac-sidebar-active)] font-medium text-[var(--ac-text-primary)]'
            : 'font-normal text-[var(--ac-text-secondary)] hover:bg-[var(--ac-sidebar-active)]/70 hover:text-[var(--ac-text-primary)]'
        }`}
      >
        {item.isAgent ? (
          <AgentIcon agentId="rune" size={15} />
        ) : (
          <Icon className="h-[15px] w-[15px] shrink-0 opacity-75 group-hover:opacity-100" />
        )}
        <span className="truncate">{item.label}</span>
        {item.badge && (
          <span className="ml-auto inline-flex h-[18px] min-w-[20px] items-center justify-center rounded-full bg-[var(--ac-panel-bg)] px-1.5 text-[11px] font-medium text-[var(--ac-text-muted)]">
            {item.badge}
          </span>
        )}
        {item.shortcut && (
          <span className="ml-auto flex items-center gap-0.5 text-[10px] font-medium text-[var(--ac-text-muted)]">
            {item.shortcut.split(' ').map((k) => (
              <kbd
                key={k}
                className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded bg-[var(--ac-panel-bg)] px-1 font-sans text-[10px] text-[var(--ac-text-muted)] border border-[var(--ac-border)]"
              >
                {k}
              </kbd>
            ))}
          </span>
        )}
      </Link>
    );
  };

  const sidebarContent = (
    <div className="flex h-full w-[204px] shrink-0 flex-col bg-[var(--ac-sidebar-bg)] px-2 pb-2 pt-2.5 select-none">
      {/* Workspace switcher + collapse */}
      <div className="mb-2 flex items-center gap-1 px-1">
        <button
          type="button"
          className="flex min-w-0 flex-1 items-center gap-2 rounded-[7px] px-1 py-1 text-left transition-colors hover:bg-[var(--ac-sidebar-active)]"
          aria-label="Locally inc."
        >
          <span
            className="h-4 w-4 shrink-0 rounded-[4px] ring-1 ring-black/10"
            style={{ background: 'linear-gradient(135deg, #f472b6, #e5e7eb 60%, #fb7185)' }}
          />
          <span className="truncate text-[13px] font-medium text-[var(--ac-text-primary)]">
            Locally inc.
          </span>
          <ChevronsUpDown className="ml-auto h-3.5 w-3.5 shrink-0 text-[var(--ac-text-muted)]" />
        </button>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-[7px] text-[var(--ac-text-muted)] transition-colors hover:bg-[var(--ac-sidebar-active)] hover:text-[var(--ac-text-primary)] lg:flex"
          title="Toggle sidebar"
          aria-label="Collapse sidebar"
        >
          <PanelLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] text-[var(--ac-text-muted)] hover:bg-[var(--ac-sidebar-active)] lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Search button */}
      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        className="mb-2.5 flex h-8 w-full items-center gap-2 rounded-[8px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] px-2.5 text-[13px] text-[var(--ac-text-muted)] shadow-[0_1px_1px_rgba(0,0,0,0.03)] transition-colors hover:text-[var(--ac-text-primary)]"
      >
        <Search className="h-3.5 w-3.5 shrink-0" />
        <span>Search</span>
        <span className="ml-auto flex items-center gap-0.5">
          <kbd className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded bg-[var(--ac-panel-bg)] px-1 text-[10px] text-[var(--ac-text-muted)]">
            ⌘
          </kbd>
          <kbd className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded bg-[var(--ac-panel-bg)] px-1 text-[10px] text-[var(--ac-text-muted)]">
            K
          </kbd>
        </span>
      </button>

      {/* Scrollable nav groups */}
      <div className="flex-1 overflow-y-auto pr-0.5">
        <div className="space-y-0.5">{TOP_NAV.map(renderNavLink)}</div>

        {/* Your Space */}
        <div className="mt-3.5">
          <button
            type="button"
            onClick={() => setYourSpaceOpen((v) => !v)}
            className="mb-1 flex w-full items-center gap-1 px-2 text-[11.5px] font-medium text-[var(--ac-text-muted)] hover:text-[var(--ac-text-primary)]"
          >
            <span>Your Space</span>
            <ChevronDown
              className={`h-3 w-3 transition-transform duration-150 ${
                yourSpaceOpen ? '' : '-rotate-90'
              }`}
            />
          </button>
          {yourSpaceOpen && <div className="space-y-0.5">{YOUR_SPACE_NAV.map(renderNavLink)}</div>}
        </div>

        {/* Company */}
        <div className="mt-3.5">
          <button
            type="button"
            onClick={() => setCompanyOpen((v) => !v)}
            className="mb-1 flex w-full items-center gap-1 px-2 text-[11.5px] font-medium text-[var(--ac-text-muted)] hover:text-[var(--ac-text-primary)]"
          >
            <span>Company</span>
            <ChevronDown
              className={`h-3 w-3 transition-transform duration-150 ${
                companyOpen ? '' : '-rotate-90'
              }`}
            />
          </button>
          {companyOpen && <div className="space-y-0.5">{COMPANY_NAV.map(renderNavLink)}</div>}
        </div>

        {/* Finance */}
        <div className="mt-3.5 pb-3">
          <button
            type="button"
            onClick={() => setFinanceOpen((v) => !v)}
            className="mb-1 flex w-full items-center gap-1 px-2 text-[11.5px] font-medium text-[var(--ac-text-muted)] hover:text-[var(--ac-text-primary)]"
          >
            <span>Finance</span>
            <ChevronDown
              className={`h-3 w-3 transition-transform duration-150 ${
                financeOpen ? '' : '-rotate-90'
              }`}
            />
          </button>
          {financeOpen && <div className="space-y-0.5">{FINANCE_NAV.map(renderNavLink)}</div>}
        </div>
      </div>

      {/* Bottom utilities */}
      <div className="relative mt-1 space-y-0.5 border-t border-[var(--ac-border)] pt-2">
        {renderNavLink({ to: '/apps', label: 'App Library', icon: LayoutGrid })}

        <div className="relative">
          <button
            type="button"
            onClick={() => setThemesOpen((v) => !v)}
            className="flex h-[30px] w-full items-center gap-2 rounded-[7px] px-2 text-[13px] text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-sidebar-active)]/70 hover:text-[var(--ac-text-primary)]"
          >
            <Palette className="h-[15px] w-[15px] opacity-75" />
            <span>Themes</span>
          </button>

          {themesOpen && (
            <div className="absolute bottom-9 left-0 z-40 w-[212px] rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-2.5 shadow-lg">
              <div className="mb-2 text-[11px] font-medium uppercase tracking-wide text-[var(--ac-text-muted)]">
                Appearance
              </div>
              <div className="mb-3 grid grid-cols-3 gap-1">
                {(
                  [
                    { id: 'light', label: 'Light', icon: Sun },
                    { id: 'dark', label: 'Dark', icon: Moon },
                    { id: 'system', label: 'Auto', icon: Monitor },
                  ] as const
                ).map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTheme(id)}
                    className={`flex flex-col items-center gap-1 rounded-[7px] border px-2 py-1.5 text-[11px] transition-colors ${
                      theme === id
                        ? 'border-[var(--ac-brand)] bg-[var(--ac-panel-bg)] font-medium text-[var(--ac-text-primary)]'
                        : 'border-transparent text-[var(--ac-text-secondary)] hover:bg-[var(--ac-panel-bg)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                ))}
              </div>
              <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-[var(--ac-text-muted)]">
                Accent
              </div>
              <div className="flex items-center justify-between gap-1">
                {ACCENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAccent(opt.id)}
                    title={opt.label}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border transition-transform hover:scale-105 ${
                      accent === opt.id
                        ? 'border-[var(--ac-text-primary)] ring-2 ring-[var(--ac-text-primary)]/15'
                        : 'border-transparent'
                    }`}
                  >
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-full"
                      style={{ background: opt.swatch }}
                    >
                      {accent === opt.id && <Check className="h-3 w-3 text-white" />}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {renderNavLink({ to: '/settings/general', label: 'Settings', icon: Settings })}

        <button
          type="button"
          className="flex h-[30px] w-full items-center gap-2 rounded-[7px] px-2 text-[13px] text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-sidebar-active)]/70 hover:text-[var(--ac-text-primary)]"
        >
          <MoreHorizontal className="h-[15px] w-[15px] opacity-75" />
          <span>More</span>
        </button>

        <a
          href="https://demo.accordee.app/"
          target="_blank"
          rel="noreferrer"
          className="ac-mesh-cta mt-2 flex h-7 w-full items-center justify-between rounded-[8px] px-2.5 text-[12.5px] font-medium text-white shadow-sm transition-opacity hover:opacity-95"
        >
          <span className="flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 fill-white/25" />
            Get the code
          </span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>

        <div className="mt-2 flex items-center gap-2 rounded-[8px] px-1.5 py-1.5 hover:bg-[var(--ac-sidebar-active)]/70">
          <SoftMeshAvatar
            colors="radial-gradient(circle at 30% 30%, #fde68a, #f97316, #ec4899)"
            size={22}
          />
          <span className="truncate text-[13px] font-medium text-[var(--ac-text-primary)]">
            Jane Moore
          </span>
          <MoreHorizontal className="ml-auto h-4 w-4 shrink-0 text-[var(--ac-text-muted)]" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[var(--ac-sidebar-bg)] text-[var(--ac-text-primary)]">
      {/* Top Demo Banner */}
      {bannerOpen && (
        <div className="ac-mesh-banner relative flex h-9 shrink-0 items-center justify-center px-10 text-[13px] text-white">
          <a
            href="https://demo.accordee.app/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 truncate font-normal hover:underline"
          >
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/60">
              <Check className="h-2.5 w-2.5" />
            </span>
            <span className="truncate">
              You’re exploring the Accordee codebase, running on sample data.
            </span>
            <span className="hidden items-center gap-1 font-medium sm:inline-flex">
              Get the code <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </a>
          <button
            type="button"
            onClick={() => setBannerOpen(false)}
            className="absolute right-2.5 flex h-5 w-5 items-center justify-center rounded-[5px] bg-black/20 text-white/90 transition-colors hover:bg-black/35"
            aria-label="Dismiss banner"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Main Split Shell */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        {sidebarOpen && <aside className="hidden h-full lg:block">{sidebarContent}</aside>}

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-black/35 backdrop-blur-[1px]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative z-10 h-full shadow-2xl">{sidebarContent}</div>
          </div>
        )}

        {/* Inset White Rounded Content Surface */}
        <div className="flex min-w-0 flex-1 p-1.5 lg:py-1.5 lg:pl-0 lg:pr-1.5">
          <main className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[8px] border border-[var(--ac-border)] bg-[var(--ac-app-bg)] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
            {/* Top 44px Header */}
            <header className="flex h-[44px] shrink-0 items-center justify-between gap-2 border-b border-[var(--ac-border)] bg-[var(--ac-app-bg)] px-3">
              <div className="flex min-w-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--ac-text-secondary)] hover:bg-[var(--ac-panel-bg)] lg:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="h-4 w-4" />
                </button>

                {!sidebarOpen && (
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(true)}
                    className="hidden h-7 w-7 items-center justify-center rounded-[6px] text-[var(--ac-text-secondary)] hover:bg-[var(--ac-panel-bg)] lg:flex"
                    aria-label="Expand sidebar"
                  >
                    <PanelLeft className="h-4 w-4" />
                  </button>
                )}

                <div className="flex min-w-0 items-center gap-1.5 text-[13px]">
                  {headerMeta.isAgent ? (
                    <>
                      <AgentIcon agentId="rune" size={15} />
                      <span className="text-[var(--ac-text-muted)]">Agent</span>
                      <span className="text-[var(--ac-text-muted)]">/</span>
                      <span className="truncate font-medium text-[var(--ac-text-primary)]">
                        {headerMeta.title}
                      </span>
                    </>
                  ) : (
                    <>
                      {headerMeta.icon && (
                        <headerMeta.icon className="h-[15px] w-[15px] shrink-0 text-[var(--ac-text-secondary)]" />
                      )}
                      {headerMeta.section && (
                        <>
                          <span className="text-[var(--ac-text-muted)]">{headerMeta.section}</span>
                          <span className="text-[var(--ac-text-muted)]">/</span>
                        </>
                      )}
                      <span className="truncate font-medium text-[var(--ac-text-primary)]">
                        {headerMeta.title}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Right Header Actions */}
              <div className="flex shrink-0 items-center gap-1.5">
                <div className="flex items-center overflow-hidden rounded-[7px] border border-[var(--ac-border)] bg-[var(--ac-app-bg)] shadow-[0_1px_1px_rgba(0,0,0,0.03)]">
                  <button
                    type="button"
                    onClick={() => {
                      setQuickChatToast(true);
                      setTimeout(() => setQuickChatToast(false), 2000);
                    }}
                    className="flex h-7 items-center gap-1.5 px-2.5 text-[12.5px] font-medium text-[var(--ac-text-primary)] transition-colors hover:bg-[var(--ac-panel-bg)]"
                  >
                    <AgentIcon agentId="rune" size={14} />
                    <span className="hidden sm:inline">Quick Chat</span>
                  </button>
                  <button
                    type="button"
                    className="flex h-7 w-6 items-center justify-center border-l border-[var(--ac-border)] text-[var(--ac-text-muted)] transition-colors hover:bg-[var(--ac-panel-bg)]"
                    aria-label="Quick Chat options"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>

                {headerMeta.isAgent && (
                  <>
                    <Link
                      to="/memory"
                      className="hidden h-7 items-center gap-1.5 rounded-[7px] px-2 text-[12.5px] text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)] md:flex"
                    >
                      <Clock className="h-3.5 w-3.5" />
                      Memory
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href).catch(() => {});
                        setShareCopied(true);
                        setTimeout(() => setShareCopied(false), 1800);
                      }}
                      className="hidden h-7 items-center gap-1.5 rounded-[7px] px-2 text-[12.5px] text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)] sm:flex"
                    >
                      {shareCopied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Share2 className="h-3.5 w-3.5" />
                      )}
                      {shareCopied ? 'Copied' : 'Share'}
                    </button>
                  </>
                )}

                <span className="mx-0.5 hidden h-4 w-px bg-[var(--ac-border)] sm:block" />

                <div className="hidden items-center -space-x-1.5 sm:flex">
                  {COLLABORATOR_AVATARS.map((av) => (
                    <SoftMeshAvatar key={av.name} colors={av.bg} size={20} title={av.name} />
                  ))}
                </div>

                <button
                  type="button"
                  className="flex h-7 w-7 items-center justify-center rounded-[7px] text-[var(--ac-text-muted)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
                  aria-label="Help"
                >
                  <CircleHelp className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Page Content */}
            <div className="relative min-h-0 flex-1 overflow-y-auto [overflow-anchor:none]">
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* Quick Chat subtle toast */}
      {quickChatToast && (
        <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-[9px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] px-3 py-2 text-[12.5px] shadow-lg ac-enter">
          <AgentIcon agentId="rune" size={14} />
          <span>Quick Chat with Rune opened</span>
        </div>
      )}

      {/* Command Search Modal (⌘K) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 pt-[14vh] backdrop-blur-[1px]"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-[520px] overflow-hidden rounded-[12px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] shadow-2xl ac-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-[var(--ac-border)] px-3.5 py-2.5">
              <Search className="h-4 w-4 text-[var(--ac-text-muted)]" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to a page, agent, or workspace tool…"
                className="flex-1 bg-transparent text-[14px] text-[var(--ac-text-primary)] outline-none placeholder:text-[var(--ac-text-muted)]"
              />
              <kbd className="rounded bg-[var(--ac-panel-bg)] px-1.5 py-0.5 text-[10px] text-[var(--ac-text-muted)]">
                ESC
              </kbd>
            </div>
            <div className="max-h-[320px] overflow-y-auto p-1.5">
              {filteredSearchItems.length === 0 ? (
                <div className="py-8 text-center text-[13px] text-[var(--ac-text-muted)]">
                  No matching pages found.
                </div>
              ) : (
                filteredSearchItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.to}
                      type="button"
                      onClick={() => {
                        navigate(item.to);
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left text-[13px] text-[var(--ac-text-primary)] transition-colors hover:bg-[var(--ac-panel-bg)]"
                    >
                      <Icon className="h-4 w-4 text-[var(--ac-text-muted)]" />
                      <span className="flex-1">{item.label}</span>
                      <GitBranch className="h-3 w-3 opacity-30" />
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
