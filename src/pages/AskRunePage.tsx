import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Check,
  Code2,
  Expand,
  FilePlus2,
  Mail,
  Maximize2,
  MessageSquare,
  Mic,
  Minimize2,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  Square,
  Wand2,
} from 'lucide-react';
import {
  AGENTS,
  AVAILABLE_MODELS,
  PREVIOUS_CHATS,
  SKILLS,
  SUGGESTED_APPS,
  TEAM_MENTIONS,
} from '../data/accordeeData';
import { AgentIcon, FusionOrb } from '../components/AgentIcon';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  agentId: string;
  models?: string[];
}

type OpenMenu = null | 'add' | 'mention' | 'skills' | 'fusion';

const QUICK_ACTIONS = [
  { id: 'msg', label: 'Message someone', icon: MessageSquare, prompt: 'Draft a quick message to Marcus about the Acme Corp renewal.' },
  { id: 'contract', label: 'Summarise contract', icon: Wand2, prompt: 'Summarise the Solis Health MSA and flag any unusual indemnity clauses.' },
  { id: 'email', label: 'Email customer', icon: Mail, prompt: 'Write a polite follow-up email for invoice #INV-2084 to Northbeam Logistics.' },
  { id: 'note', label: 'Add note', icon: FilePlus2, prompt: 'Create a meeting prep note for tomorrow’s Q2 Board narrative.' },
];

export const AskRunePage: React.FC = () => {
  const [activeAgentId, setActiveAgentId] = useState('rune');
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [selectedModels, setSelectedModels] = useState<string[]>([
    'claude-opus',
    'claude-sonnet',
    'gpt-6',
  ]);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [dictating, setDictating] = useState(false);
  const [chatsExpanded, setChatsExpanded] = useState(false);
  const [appsExpanded, setAppsExpanded] = useState(false);
  const [appSearchOpen, setAppSearchOpen] = useState(false);
  const [appSearch, setAppSearch] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const activeAgent = AGENTS.find((a) => a.id === activeAgentId) ?? AGENTS[0];

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [prompt]);

  const handleSend = (overridePrompt?: string) => {
    const text = (overridePrompt ?? prompt).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
      agentId: activeAgentId,
    };
    setMessages((prev) => [...prev, userMsg]);
    setPrompt('');
    setOpenMenu(null);
    setDictating(false);
    setIsTyping(true);

    const modelLabels = AVAILABLE_MODELS.filter((m) => selectedModels.includes(m.id)).map(
      (m) => m.name
    );

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          agentId: activeAgentId,
          models: modelLabels,
          text: `Got it. Using ${modelLabels.join(', ') || 'default routing'}, I pulled the latest sample workspace records for "${text}". Three items stand out: Acme Corp renewal is due in 34 days ($142,000 ARR), 6 overdue invoices total $42,850, and Solis Health MSA v3.2 has 2 clauses flagged for review. Want me to stage the follow-up drafts?`,
        },
      ]);
      setIsTyping(false);
    }, 650);
  };

  const resetChat = () => {
    setMessages([]);
    setPrompt('');
    setSelectedSkill(null);
    setOpenMenu(null);
    setDictating(false);
  };

  const toggleModel = (id: string) => {
    setSelectedModels((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const visibleChats = chatsExpanded ? PREVIOUS_CHATS : PREVIOUS_CHATS.slice(0, 4);
  const filteredApps = SUGGESTED_APPS.filter(
    (a) =>
      a.name.toLowerCase().includes(appSearch.toLowerCase()) ||
      a.description.toLowerCase().includes(appSearch.toLowerCase())
  );
  const visibleApps = appsExpanded ? filteredApps : filteredApps.slice(0, 4);

  return (
    <div className="flex min-h-full flex-col">
      {/* Agent Sub-header Tab Bar */}
      <div className="sticky top-0 z-20 flex h-[44px] shrink-0 items-center justify-between gap-2 border-b border-[var(--ac-border)] bg-[var(--ac-app-bg)]/95 px-3 backdrop-blur-sm">
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto" role="tablist">
          {AGENTS.map((agent) => {
            const active = agent.id === activeAgentId;
            return (
              <button
                key={agent.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveAgentId(agent.id)}
                className={`flex h-7 shrink-0 items-center gap-1.5 rounded-[7px] px-2.5 text-[13px] transition-all duration-150 ${
                  active
                    ? 'border border-[var(--ac-border)] bg-[var(--ac-card-bg)] font-medium text-[var(--ac-text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                    : 'border border-transparent font-normal text-[var(--ac-text-secondary)] hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]'
                }`}
              >
                <AgentIcon agentId={agent.id} size={15} />
                <span>{agent.name}</span>
              </button>
            );
          })}
          <span className="mx-1.5 h-4 w-px shrink-0 bg-[var(--ac-border)]" />
          <button
            type="button"
            className="flex h-7 shrink-0 items-center gap-1 rounded-[7px] px-2 text-[12.5px] text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Agent</span>
          </button>
        </div>

        <div className="hidden shrink-0 items-center gap-1 md:flex">
          <button
            type="button"
            onClick={resetChat}
            className="flex h-7 items-center gap-1.5 rounded-[7px] px-2 text-[12.5px] text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Start from scratch
          </button>
          <button
            type="button"
            className="flex h-7 items-center gap-1.5 rounded-[7px] px-2 text-[12.5px] text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
          >
            <Settings className="h-3.5 w-3.5" />
            Settings
          </button>
          <button
            type="button"
            className="flex h-7 w-7 items-center justify-center rounded-[7px] text-[var(--ac-text-muted)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
            aria-label="More options"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Center Workspace Stage */}
      <div className="mx-auto flex w-full max-w-[1040px] flex-1 flex-col px-5 pb-12 pt-10 sm:px-8">
        {/* Hero or Active Thread */}
        {messages.length === 0 ? (
          <div className="flex flex-col items-center pt-4 text-center ac-enter">
            <div className="mb-4 flex h-12 w-12 items-center justify-center">
              <AgentIcon agentId={activeAgent.id} size={42} />
            </div>
            <h1
              className="font-serif text-[30px] font-normal leading-[1.2] tracking-normal text-[var(--ac-text-primary)]"
            >
              Good morning, Jane
            </h1>
            <p className="mt-1.5 text-[13.5px] text-[var(--ac-text-muted)]">
              {activeAgent.tagline}
            </p>
          </div>
        ) : (
          <div className="mx-auto mb-6 w-full max-w-[700px] space-y-4 pt-2 ac-enter">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--ac-border)] bg-[var(--ac-card-bg)]">
                    <AgentIcon agentId={msg.agentId} size={15} />
                  </div>
                )}
                <div
                  className={`max-w-[82%] rounded-[12px] px-3.5 py-2.5 text-[13.5px] leading-[1.55] ${
                    msg.role === 'user'
                      ? 'bg-[var(--ac-brand)] text-[var(--ac-brand-fg)]'
                      : 'border border-[var(--ac-border)] bg-[var(--ac-card-bg)] text-[var(--ac-text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
                  }`}
                >
                  {msg.text}
                  {msg.models && msg.models.length > 0 && (
                    <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[var(--ac-text-muted)]">
                      <FusionOrb size="sm" />
                      <span>Routed via {msg.models.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-3 text-[13px] text-[var(--ac-text-muted)]">
                <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--ac-border)]">
                  <AgentIcon agentId={activeAgent.id} size={14} className="animate-spin" />
                </div>
                <span>{activeAgent.name} is thinking…</span>
              </div>
            )}
          </div>
        )}

        {/* Composer */}
        <div ref={menuRef} className="relative mx-auto mt-7 w-full max-w-[660px]">
          <div className="ac-composer-frame">
            <div className="rounded-[13px] bg-[var(--ac-card-bg)] px-3.5 pb-2.5 pt-3">
              {selectedSkill && (
                <div className="mb-2 flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[var(--ac-panel-bg)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--ac-text-primary)]">
                    <Code2 className="h-3 w-3" />
                    {selectedSkill}
                    <button
                      type="button"
                      onClick={() => setSelectedSkill(null)}
                      className="ml-1 text-[var(--ac-text-muted)] hover:text-[var(--ac-text-primary)]"
                    >
                      ×
                    </button>
                  </span>
                </div>
              )}

              {dictating ? (
                <div className="flex h-[56px] items-center justify-between gap-1 px-1">
                  <div className="flex flex-1 items-center gap-[3px] overflow-hidden">
                    {Array.from({ length: 42 }).map((_, i) => (
                      <span
                        key={i}
                        className="ac-bar-pulse w-[2.5px] rounded-full bg-[var(--ac-brand)]"
                        style={{
                          height: `${10 + ((i * 17) % 24)}px`,
                          animationDelay: `${(i % 10) * 70}ms`,
                        }}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-[12px] font-medium text-[var(--ac-text-muted)]">
                    Listening…
                  </span>
                </div>
              ) : (
                <textarea
                  ref={textareaRef}
                  rows={2}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder=""
                  aria-label="Message"
                  className="min-h-[54px] w-full resize-none bg-transparent text-[14px] leading-[1.5] text-[var(--ac-text-primary)] outline-none placeholder:text-[var(--ac-text-muted)]"
                />
              )}

              {/* Composer Toolbar */}
              <div className="mt-1 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setOpenMenu(openMenu === 'add' ? null : 'add')}
                    title="Add"
                    className="flex h-7 w-7 items-center justify-center rounded-[7px] text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenMenu(openMenu === 'mention' ? null : 'mention')}
                    title="Mention"
                    className="flex h-7 w-7 items-center justify-center rounded-[7px] text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
                  >
                    <AtSign className="h-[15px] w-[15px]" />
                  </button>

                  <span className="mx-1 h-4 w-px bg-[var(--ac-border)]" />

                  <button
                    type="button"
                    onClick={() => setOpenMenu(openMenu === 'skills' ? null : 'skills')}
                    className="flex h-7 items-center gap-1.5 rounded-[7px] px-2 text-[12.5px] font-medium text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>Skills</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpenMenu(openMenu === 'fusion' ? null : 'fusion')}
                    className="flex h-7 items-center gap-1.5 rounded-[7px] px-2 text-[12.5px] font-medium text-[var(--ac-text-secondary)] transition-colors hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
                  >
                    <FusionOrb size="md" />
                    <span className="hidden sm:inline">Model Fusion</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDictating((v) => !v)}
                    title={dictating ? 'Stop dictation' : 'Dictate'}
                    className={`flex h-7 w-7 items-center justify-center rounded-[7px] transition-colors ${
                      dictating
                        ? 'bg-rose-500/10 text-rose-500'
                        : 'text-[var(--ac-text-muted)] hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]'
                    }`}
                  >
                    {dictating ? (
                      <Square className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <Mic className="h-4 w-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSend()}
                    title="Send"
                    aria-label="Send message"
                    className="ac-send-mesh flex h-8 w-8 items-center justify-center rounded-[9px] text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                  >
                    <Send className="h-[15px] w-[15px] -translate-x-[0.5px] translate-y-[0.5px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Popovers */}
          {openMenu === 'add' && (
            <div className="absolute left-0 top-full z-30 mt-2 w-[210px] rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-1.5 shadow-xl ac-enter">
              {['Upload file', 'Connect Google Drive', 'Import from Notion', 'Attach invoice'].map(
                (label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setPrompt((p) => (p ? `${p} [${label}]` : `Analyze ${label.toLowerCase()}...`));
                      setOpenMenu(null);
                    }}
                    className="flex w-full items-center gap-2 rounded-[7px] px-2.5 py-1.5 text-left text-[13px] text-[var(--ac-text-primary)] hover:bg-[var(--ac-panel-bg)]"
                  >
                    <Plus className="h-3.5 w-3.5 text-[var(--ac-text-muted)]" />
                    {label}
                  </button>
                )
              )}
            </div>
          )}

          {openMenu === 'mention' && (
            <div className="absolute left-6 top-full z-30 mt-2 w-[240px] rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-1.5 shadow-xl ac-enter">
              {TEAM_MENTIONS.map((person) => (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => {
                    setPrompt((p) => `${p}@${person.name.split(' ')[0]} `);
                    setOpenMenu(null);
                    textareaRef.current?.focus();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-[7px] px-2 py-1.5 text-left hover:bg-[var(--ac-panel-bg)]"
                >
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold text-white"
                    style={{ background: person.color }}
                  >
                    {person.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-[var(--ac-text-primary)]">
                      {person.name}
                    </div>
                    <div className="truncate text-[11px] text-[var(--ac-text-muted)]">
                      {person.role}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {openMenu === 'skills' && (
            <div className="absolute left-16 top-full z-30 mt-2 w-[280px] rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-1.5 shadow-xl ac-enter">
              {SKILLS.map((skill) => (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => {
                    setSelectedSkill(skill.name);
                    setOpenMenu(null);
                    textareaRef.current?.focus();
                  }}
                  className="flex w-full flex-col rounded-[7px] px-2.5 py-2 text-left hover:bg-[var(--ac-panel-bg)]"
                >
                  <span className="text-[13px] font-medium text-[var(--ac-text-primary)]">
                    {skill.name}
                  </span>
                  <span className="text-[11.5px] text-[var(--ac-text-muted)]">{skill.desc}</span>
                </button>
              ))}
            </div>
          )}

          {openMenu === 'fusion' && (
            <div className="absolute left-32 top-full z-30 mt-2 w-[270px] rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-2 shadow-xl ac-enter">
              <div className="mb-1.5 flex items-center justify-between px-1.5">
                <span className="text-[12px] font-semibold text-[var(--ac-text-primary)]">
                  Model Fusion ({selectedModels.length})
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedModels(['claude-opus', 'claude-sonnet', 'gpt-6'])}
                  className="text-[11px] text-[var(--ac-text-muted)] hover:text-[var(--ac-text-primary)]"
                >
                  Reset
                </button>
              </div>
              {AVAILABLE_MODELS.map((model) => {
                const checked = selectedModels.includes(model.id);
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => toggleModel(model.id)}
                    className="flex w-full items-center gap-2.5 rounded-[7px] px-2 py-1.5 text-left hover:bg-[var(--ac-panel-bg)]"
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        checked
                          ? 'border-[var(--ac-brand)] bg-[var(--ac-brand)] text-[var(--ac-brand-fg)]'
                          : 'border-[var(--ac-border)]'
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[12.5px] font-medium text-[var(--ac-text-primary)]">
                        {model.name}
                      </div>
                      <div className="text-[11px] text-[var(--ac-text-muted)]">{model.note}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 4 Quick Action Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {QUICK_ACTIONS.map(({ id, label, icon: Icon, prompt: actionPrompt }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSend(actionPrompt)}
              className="flex h-8 items-center gap-1.5 rounded-[8px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] px-3 text-[12.5px] font-medium text-[var(--ac-text-secondary)] shadow-[0_1px_1px_rgba(0,0,0,0.03)] transition-all duration-150 hover:border-[var(--ac-text-muted)]/40 hover:bg-[var(--ac-panel-bg)]/50 hover:text-[var(--ac-text-primary)]"
            >
              <Icon className="h-3.5 w-3.5 opacity-75" />
              {label}
            </button>
          ))}
        </div>

        {/* Previous Chats */}
        <section className="mt-14">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[13.5px] font-medium text-[var(--ac-text-primary)]">
              Previous chats
            </h2>
            <div className="flex items-center gap-1 text-[12.5px] text-[var(--ac-text-secondary)]">
              <button
                type="button"
                className="flex h-7 items-center gap-1.5 rounded-[6px] px-2 hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </button>
              <span className="h-3.5 w-px bg-[var(--ac-border)]" />
              <button
                type="button"
                onClick={() => setChatsExpanded((v) => !v)}
                className="flex h-7 items-center gap-1.5 rounded-[6px] px-2 hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
              >
                {chatsExpanded ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
                {chatsExpanded ? 'Collapse' : 'Expand'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleChats.map((chat) => (
              <button
                key={chat.id}
                type="button"
                onClick={() => handleSend(chat.title)}
                className="group flex flex-col items-start rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-3.5 text-left transition-all duration-150 hover:border-[var(--ac-text-muted)]/35 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
              >
                <div className="mb-2.5 flex w-full items-center justify-between">
                  <AgentIcon agentId={chat.agentId} size={16} />
                  <span className="text-[11px] text-[var(--ac-text-muted)]">{chat.timestamp}</span>
                </div>
                <p className="line-clamp-2 text-[13px] font-medium leading-[1.4] text-[var(--ac-text-primary)]">
                  {chat.title}
                </p>
                <p className="mt-1.5 line-clamp-2 text-[12px] leading-[1.45] text-[var(--ac-text-muted)]">
                  {chat.preview}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Suggested Applications */}
        <section className="mt-10">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[13.5px] font-medium text-[var(--ac-text-primary)]">
              Suggested applications
            </h2>
            <div className="flex items-center gap-1 text-[12.5px] text-[var(--ac-text-secondary)]">
              {appSearchOpen ? (
                <div className="flex h-7 items-center gap-1.5 rounded-[7px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] px-2">
                  <Search className="h-3.5 w-3.5 text-[var(--ac-text-muted)]" />
                  <input
                    autoFocus
                    value={appSearch}
                    onChange={(e) => setAppSearch(e.target.value)}
                    placeholder="Filter apps…"
                    className="w-[120px] bg-transparent text-[12px] outline-none"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAppSearchOpen(true)}
                  className="flex h-7 items-center gap-1.5 rounded-[6px] px-2 hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
                >
                  <Search className="h-3.5 w-3.5" />
                  Search
                </button>
              )}
              <span className="h-3.5 w-px bg-[var(--ac-border)]" />
              <button
                type="button"
                onClick={() => setAppsExpanded((v) => !v)}
                className="flex h-7 items-center gap-1.5 rounded-[6px] px-2 hover:bg-[var(--ac-panel-bg)] hover:text-[var(--ac-text-primary)]"
              >
                {appsExpanded ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Expand className="h-3.5 w-3.5" />
                )}
                {appsExpanded ? 'Collapse' : 'Expand'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleApps.map((app) => (
              <div
                key={app.id}
                className="group flex flex-col justify-between rounded-[10px] border border-[var(--ac-border)] bg-[var(--ac-card-bg)] p-3.5 transition-all duration-150 hover:border-[var(--ac-text-muted)]/35 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
              >
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-[7px] text-[12px] font-semibold text-white"
                        style={{ background: app.color }}
                      >
                        {app.name[0]}
                      </span>
                      <span className="text-[13px] font-medium text-[var(--ac-text-primary)]">
                        {app.name}
                      </span>
                    </div>
                    {app.badge && (
                      <span className="rounded-full bg-[var(--ac-panel-bg)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--ac-text-muted)]">
                        {app.badge}
                      </span>
                    )}
                  </div>
                  <p className="line-clamp-3 text-[12px] leading-[1.45] text-[var(--ac-text-muted)]">
                    {app.description}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between text-[12px]">
                  <span className="text-[var(--ac-text-muted)]">{app.category}</span>
                  <span className="inline-flex items-center gap-0.5 font-medium text-[var(--ac-text-primary)] group-hover:underline">
                    {app.connected ? 'Connected' : 'Connect'}
                    {app.connected ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <ArrowUpRight className="h-3 w-3" />
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
