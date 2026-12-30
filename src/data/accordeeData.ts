export interface AgentDef {
  id: string;
  name: string;
  role: string;
  tagline: string;
  fills: string[];
  modelSummary: string;
  accentHex: string;
}

export const AGENTS: AgentDef[] = [
  {
    id: 'rune',
    name: 'Rune',
    role: 'Executive Orchestrator',
    tagline: 'I’m Rune, where should we start today?',
    fills: ['#F43F5E', '#F97316', '#FACC15', '#22C55E', '#06B6D4', '#3B82F6', '#8B5CF6', '#EC4899'],
    modelSummary: 'Claude Opus, Claude Sonnet, GPT-6',
    accentHex: '#8B5CF6',
  },
  {
    id: 'aether',
    name: 'Aether',
    role: 'Revenue & Outreach',
    tagline: 'I’m Aether, ready to draft outreach and track deals.',
    fills: ['#F472B6', '#E879F9', '#FB7185', '#F9A8D4', '#EC4899', '#F0ABFC', '#FDA4AF', '#DB2777'],
    modelSummary: 'Claude Sonnet, GPT-6',
    accentHex: '#EC4899',
  },
  {
    id: 'syntax',
    name: 'Syntax',
    role: 'Docs & Contracts',
    tagline: 'I’m Syntax, let’s review specs, notes, and agreements.',
    fills: ['#5EEAD4', '#A5F3FC', '#86EFAC', '#99F6E4', '#67E8F9', '#BBF7D0', '#5EEAD4', '#A5F3FC'],
    modelSummary: 'Claude Opus, Gemini Pro',
    accentHex: '#14B8A6',
  },
  {
    id: 'theo',
    name: 'Theo',
    role: 'Finance & Ops',
    tagline: 'I’m Theo, keeping invoices, runway, and forecasts sharp.',
    fills: ['#38BDF8', '#2DD4BF', '#60A5FA', '#5EEAD4', '#0EA5E9', '#22D3EE', '#3B82F6', '#34D399'],
    modelSummary: 'Claude Opus, GPT-6',
    accentHex: '#0EA5E9',
  },
  {
    id: 'clara',
    name: 'Clara',
    role: 'Customer Success',
    tagline: 'I’m Clara, here to triage tickets and unblock accounts.',
    fills: ['#A78BFA', '#C084FC', '#8B5CF6', '#D8B4FE', '#A78BFA', '#C4B5FD', '#9333EA', '#DDD6FE'],
    modelSummary: 'Claude Sonnet, Haiku',
    accentHex: '#8B5CF6',
  },
];

export const AVAILABLE_MODELS = [
  { id: 'claude-opus', name: 'Claude Opus', provider: 'Anthropic', note: 'Deep reasoning & long docs' },
  { id: 'claude-sonnet', name: 'Claude Sonnet', provider: 'Anthropic', note: 'Fast balanced execution' },
  { id: 'gpt-6', name: 'GPT-6', provider: 'OpenAI', note: 'Cross-modal synthesis' },
  { id: 'gemini-pro', name: 'Gemini Pro', provider: 'Google', note: 'Wide context analysis' },
];

export const SKILLS = [
  { id: 'sales-report', name: 'Quarterly Sales Report', desc: 'Compile pipeline, ARR, and win-rate trends' },
  { id: 'contract-summary', name: 'Contract Summary', desc: 'Extract renewal dates, SLA terms, and risk flags' },
  { id: 'invoice-chase', name: 'Overdue Invoice Follow-up', desc: 'Draft polite reminders for past-due balances' },
  { id: 'feedback-digest', name: 'Feedback Digest', desc: 'Cluster themes from helpdesk and emails' },
  { id: 'lead-scoring', name: 'Lead Scoring', desc: 'Rank inbound leads by intent and firmographics' },
];

export const TEAM_MENTIONS = [
  { id: 'jane', name: 'Jane Moore', role: 'Founder & CEO', initials: 'JM', color: '#EC4899' },
  { id: 'marcus', name: 'Marcus Chen', role: 'Head of Sales', initials: 'MC', color: '#3B82F6' },
  { id: 'elena', name: 'Elena Novak', role: 'Product Lead', initials: 'EN', color: '#10B981' },
  { id: 'david', name: 'David Park', role: 'Finance Controller', initials: 'DP', color: '#F59E0B' },
];

export interface PreviousChatItem {
  id: string;
  agentId: string;
  title: string;
  timestamp: string;
  preview: string;
}

export const PREVIOUS_CHATS: PreviousChatItem[] = [
  {
    id: 'c1',
    agentId: 'rune',
    title: 'Generate a quarterly sales report for Acme Corp',
    timestamp: '2h ago',
    preview: 'Summarized Q2 bookings ($428k), renewal lift (+14%), and top 3 expansion triggers.',
  },
  {
    id: 'c2',
    agentId: 'theo',
    title: 'Analyze customer feedback trends for Q2',
    timestamp: '5h ago',
    preview: 'Clustered 184 support threads across onboarding speed, SSO setup, and billing exports.',
  },
  {
    id: 'c3',
    agentId: 'rune',
    title: 'Create follow up reminders for overdue invoices',
    timestamp: 'Yesterday',
    preview: 'Prepared 6 staged reminder drafts totaling $42,850 across Northbeam, Kestrel, and Vela.',
  },
  {
    id: 'c4',
    agentId: 'aether',
    title: 'Identify top 5 leads from last month’s campaign',
    timestamp: '2d ago',
    preview: 'Scored 112 MQLs and highlighted 5 enterprise accounts with active pricing-page visits.',
  },
  {
    id: 'c5',
    agentId: 'syntax',
    title: 'Compare MSA indemnity clauses for Solis Health',
    timestamp: '3d ago',
    preview: 'Flagged 2 deviations from our standard liability cap and suggested redline language.',
  },
  {
    id: 'c6',
    agentId: 'clara',
    title: 'Summarize open escalations before Monday standup',
    timestamp: '4d ago',
    preview: 'Compiled 4 P1 tickets with owner status, root cause notes, and customer ETA.',
  },
];

export interface SuggestedApp {
  id: string;
  name: string;
  badge?: string;
  description: string;
  color: string;
  category: string;
  connected?: boolean;
}

export const SUGGESTED_APPS: SuggestedApp[] = [
  {
    id: 'stripe',
    name: 'Stripe MCP',
    badge: 'Essential',
    description:
      'Manage your payments seamlessly with Stripe MCP. This platform allows you to handle transactions, track revenue, and analyze financial data all in one place.',
    color: '#635BFF',
    category: 'Finance',
    connected: true,
  },
  {
    id: 'slack',
    name: 'Slack',
    description:
      'Connect with your team effortlessly using Slack. This messaging app enables real time communication, file sharing, and collaboration across channels.',
    color: '#4A154B',
    category: 'Communication',
    connected: true,
  },
  {
    id: 'gcal',
    name: 'Google Calendar',
    description:
      'Organize your schedule efficiently with Google Calendar. Sync your events, set reminders, and share your calendar with others to stay on top of your commitments.',
    color: '#4285F4',
    category: 'Productivity',
    connected: false,
  },
  {
    id: 'excel',
    name: 'Microsoft Excel',
    badge: 'Essential',
    description:
      'Create and analyze spreadsheets with Microsoft Excel. Utilize powerful formulas, pivot tables, and data visualization tools to gain insights.',
    color: '#107C41',
    category: 'Analytics',
    connected: false,
  },
  {
    id: 'linear',
    name: 'Linear',
    description:
      'Link roadmap issues, triage bugs, and keep release milestones synced directly inside agent threads.',
    color: '#5E6AD2',
    category: 'Engineering',
    connected: false,
  },
  {
    id: 'notion',
    name: 'Notion',
    description:
      'Search workspace specs, sync meeting notes, and publish executive briefs back to your team wiki.',
    color: '#191919',
    category: 'Knowledge',
    connected: true,
  },
];

export interface RecordRow {
  id: string;
  primary: string;
  secondary: string;
  status: string;
  statusTone: 'neutral' | 'blue' | 'green' | 'amber' | 'rose';
  owner: string;
  metric: string;
  date: string;
}

export interface WorkspaceRouteData {
  title: string;
  section: string;
  subtitle: string;
  primaryAction: string;
  stats: { label: string; value: string; delta: string }[];
  columns: [string, string, string, string];
  rows: RecordRow[];
}

export const WORKSPACE_DATA: Record<string, WorkspaceRouteData> = {
  inbox: {
    title: 'Inbox',
    section: 'Workspace',
    subtitle: '39 items waiting across approvals, mentions, and customer updates.',
    primaryAction: 'Mark all read',
    stats: [
      { label: 'Unread', value: '39', delta: '+6 today' },
      { label: 'Approvals', value: '7', delta: '2 urgent' },
      { label: 'SLA at risk', value: '2', delta: 'Within 4h' },
      { label: 'Resolved today', value: '24', delta: '+18%' },
    ],
    columns: ['Item', 'Status', 'Owner', 'Received'],
    rows: [
      { id: 'i1', primary: 'Approve Q2 renewal discount for Acme Corp', secondary: 'Quote #Q-1042 · Requested by Marcus Chen', status: 'Approval', statusTone: 'amber', owner: 'Jane Moore', metric: '$84,000', date: '12m ago' },
      { id: 'i2', primary: 'Rune finished summarizing Solis Health MSA', secondary: '2 redline clauses flagged for legal review', status: 'Review', statusTone: 'blue', owner: 'Rune', metric: '2 flags', date: '28m ago' },
      { id: 'i3', primary: 'Invoice #INV-2084 past due by 9 days', secondary: 'Northbeam Logistics · Auto-reminder ready', status: 'Overdue', statusTone: 'rose', owner: 'Theo', metric: '$12,400', date: '1h ago' },
      { id: 'i4', primary: 'New enterprise lead booked discovery call', secondary: 'Kestrel Systems · 420 seats estimated', status: 'Lead', statusTone: 'green', owner: 'Aether', metric: '94 score', date: '2h ago' },
      { id: 'i5', primary: 'SSO metadata export requested by Vela Labs', secondary: 'Ticket #HD-491 · Enterprise tier', status: 'Open', statusTone: 'blue', owner: 'Clara', metric: 'P1', date: '3h ago' },
    ],
  },
  messages: {
    title: 'Messages',
    section: 'Workspace',
    subtitle: '17 unread team threads and agent handoffs.',
    primaryAction: 'New message',
    stats: [
      { label: 'Unread threads', value: '17', delta: '5 direct' },
      { label: 'Active channels', value: '12', delta: 'All live' },
      { label: 'Mentions', value: '4', delta: 'Today' },
      { label: 'Avg reply', value: '6m', delta: '-2m' },
    ],
    columns: ['Thread', 'Status', 'Participant', 'Activity'],
    rows: [
      { id: 'm1', primary: '#revenue-ops · Q2 forecast check-in', secondary: 'Marcus: “Updated Acme expansion stage to Commit.”', status: 'Unread', statusTone: 'blue', owner: 'Marcus Chen', metric: '8 msgs', date: '4m ago' },
      { id: 'm2', primary: 'Elena Novak', secondary: 'Can we ship the new Model Fusion toggle Friday?', status: 'Direct', statusTone: 'green', owner: 'Elena Novak', metric: '3 msgs', date: '19m ago' },
      { id: 'm3', primary: '#finance-close · May reconciliation', secondary: 'Theo attached 3 Stripe payout exceptions.', status: 'Action', statusTone: 'amber', owner: 'David Park', metric: '5 msgs', date: '46m ago' },
      { id: 'm4', primary: '#customer-wins · Vela Labs expansion', secondary: 'Signed +40 seats annual upgrade.', status: 'Win', statusTone: 'green', owner: 'Clara', metric: '12 msgs', date: '2h ago' },
    ],
  },
  emails: {
    title: 'Emails',
    section: 'Your Space',
    subtitle: '6 priority conversations synced from your connected mailboxes.',
    primaryAction: 'Compose',
    stats: [
      { label: 'Unread', value: '6', delta: '2 VIP' },
      { label: 'Drafts ready', value: '4', delta: 'By Rune' },
      { label: 'Awaiting reply', value: '11', delta: '3 overdue' },
      { label: 'Sent today', value: '19', delta: '+4' },
    ],
    columns: ['Subject', 'Status', 'From', 'Time'],
    rows: [
      { id: 'e1', primary: 'Re: Annual renewal & security questionnaire', secondary: 'Acme Corp · Asking for SOC 2 Type II PDF', status: 'Unread', statusTone: 'blue', owner: 'Hannah Abbott', metric: 'Attachment', date: '18m ago' },
      { id: 'e2', primary: 'Draft ready: Overdue balance reminder', secondary: 'Northbeam Logistics · Reviewed by Theo', status: 'Draft', statusTone: 'amber', owner: 'Theo', metric: '$12,400', date: '1h ago' },
      { id: 'e3', primary: 'Partnership intro: Accordee × Fieldwork', secondary: 'Warm intro from Maya Lin', status: 'Unread', statusTone: 'green', owner: 'Maya Lin', metric: 'VIP', date: '3h ago' },
      { id: 'e4', primary: 'Updated MSA redlines attached', secondary: 'Solis Health Legal · v3.2 clean & tracked', status: 'Review', statusTone: 'rose', owner: 'Legal Team', metric: '2 docs', date: 'Yesterday' },
    ],
  },
  meetings: {
    title: 'Meetings',
    section: 'Your Space',
    subtitle: 'Calendar schedule with automated prep briefs and action items.',
    primaryAction: 'Schedule meeting',
    stats: [
      { label: 'Today', value: '4', delta: '2h 30m total' },
      { label: 'Prep ready', value: '3', delta: 'Auto-drafted' },
      { label: 'Action items', value: '11', delta: 'From yesterday' },
      { label: 'Recordings', value: '28', delta: 'This month' },
    ],
    columns: ['Meeting', 'Status', 'Attendees', 'When'],
    rows: [
      { id: 'mt1', primary: 'Acme Corp QBR & Renewal Review', secondary: 'Prep brief generated with usage & NPS trends', status: 'Upcoming', statusTone: 'blue', owner: 'Jane, Marcus +3', metric: '45m', date: '10:30 AM' },
      { id: 'mt2', primary: 'Product & Agents Weekly Sync', secondary: 'Agenda: Model Fusion UX, Memory graph v2', status: 'Today', statusTone: 'green', owner: 'Elena, Jane +4', metric: '30m', date: '1:00 PM' },
      { id: 'mt3', primary: 'Solis Health Legal Walkthrough', secondary: 'Review indemnity cap redlines with counsel', status: 'Prep ready', statusTone: 'amber', owner: 'Syntax, Legal', metric: '45m', date: '3:15 PM' },
      { id: 'mt4', primary: 'Kestrel Systems Discovery Call', secondary: 'Enterprise pilot scoping · 420 seats', status: 'Tomorrow', statusTone: 'neutral', owner: 'Aether, Marcus', metric: '30m', date: '9:00 AM' },
    ],
  },
  tasks: {
    title: 'Tasks',
    section: 'Your Space',
    subtitle: '15 active tasks across your personal queue and agent assignments.',
    primaryAction: 'New task',
    stats: [
      { label: 'Open', value: '15', delta: '4 due today' },
      { label: 'In progress', value: '6', delta: '2 agent-led' },
      { label: 'Blocked', value: '1', delta: 'Legal review' },
      { label: 'Completed', value: '42', delta: 'This week' },
    ],
    columns: ['Task', 'Status', 'Assignee', 'Due'],
    rows: [
      { id: 't1', primary: 'Approve Q2 sales forecast before board deck', secondary: 'Finance · Linked to Acme renewal quote', status: 'In progress', statusTone: 'blue', owner: 'Jane Moore', metric: 'High', date: 'Today' },
      { id: 't2', primary: 'Send follow-up reminders for 6 overdue invoices', secondary: 'Drafts staged by Theo for approval', status: 'Review', statusTone: 'amber', owner: 'Theo', metric: 'High', date: 'Today' },
      { id: 't3', primary: 'Publish onboarding playbook for Enterprise SSO', secondary: 'Helpdesk & docs · 3 screenshots remaining', status: 'Open', statusTone: 'neutral', owner: 'Clara', metric: 'Medium', date: 'Tomorrow' },
      { id: 't4', primary: 'Finalize Solis Health MSA liability clause', secondary: 'Waiting on counsel confirmation', status: 'Blocked', statusTone: 'rose', owner: 'Syntax', metric: 'High', date: 'Fri' },
      { id: 't5', primary: 'Verify May Stripe payout reconciliation', secondary: '3 fee adjustments flagged automatically', status: 'Done', statusTone: 'green', owner: 'David Park', metric: 'Low', date: 'Done' },
    ],
  },
  notes: {
    title: 'Notes',
    section: 'Your Space',
    subtitle: 'Structured notes, meeting recaps, and living workspace memos.',
    primaryAction: 'New note',
    stats: [
      { label: 'Total notes', value: '34', delta: '4 updated today' },
      { label: 'Pinned', value: '5', delta: 'Quick access' },
      { label: 'Shared', value: '18', delta: 'Team-visible' },
      { label: 'AI summaries', value: '12', delta: 'This week' },
    ],
    columns: ['Note', 'Tag', 'Author', 'Updated'],
    rows: [
      { id: 'n1', primary: 'Q2 Board Narrative & Key Metrics', secondary: 'ARR growth, net dollar retention, hiring plan', status: 'Pinned', statusTone: 'blue', owner: 'Jane Moore', metric: '1.8k words', date: '24m ago' },
      { id: 'n2', primary: 'Acme Corp QBR Talking Points', secondary: 'Compiled by Rune from 14 emails and usage logs', status: 'Draft', statusTone: 'amber', owner: 'Rune', metric: '640 words', date: '2h ago' },
      { id: 'n3', primary: 'Model Fusion Evaluation Matrix', secondary: 'Latency, cost, and accuracy across 4 models', status: 'Shared', statusTone: 'green', owner: 'Elena Novak', metric: '920 words', date: 'Yesterday' },
      { id: 'n4', primary: 'Support Escalation Playbook', secondary: 'P1 response targets and customer comms templates', status: 'Shared', statusTone: 'neutral', owner: 'Clara', metric: '1.2k words', date: '3d ago' },
    ],
  },
  whiteboards: {
    title: 'Whiteboards',
    section: 'Your Space',
    subtitle: 'Infinite canvases for architecture maps, sprints, and sticky notes.',
    primaryAction: 'New board',
    stats: [
      { label: 'Boards', value: '9', delta: '3 active' },
      { label: 'Stickies', value: '142', delta: 'Synced' },
      { label: 'Collaborators', value: '8', delta: 'Online now' },
      { label: 'Snapshots', value: '21', delta: 'Saved' },
    ],
    columns: ['Board', 'Type', 'Owner', 'Edited'],
    rows: [
      { id: 'w1', primary: 'Q3 Go-To-Market Launch Map', secondary: '28 sticky notes · Campaigns, owners, and dates', status: 'Active', statusTone: 'green', owner: 'Aether', metric: '28 nodes', date: '15m ago' },
      { id: 'w2', primary: 'Agent Orchestration Flow', secondary: 'Rune routing diagram across tools & approvals', status: 'Shared', statusTone: 'blue', owner: 'Elena Novak', metric: '42 nodes', date: '3h ago' },
      { id: 'w3', primary: 'Customer Journey & Onboarding', secondary: 'From signup to first automated workflow', status: 'Review', statusTone: 'amber', owner: 'Clara', metric: '19 nodes', date: 'Yesterday' },
    ],
  },
  leads: {
    title: 'Leads',
    section: 'Company',
    subtitle: '8 qualified inbound leads ready for outreach or discovery.',
    primaryAction: 'Add lead',
    stats: [
      { label: 'Qualified', value: '8', delta: '+3 this week' },
      { label: 'Avg score', value: '86', delta: '+7 pts' },
      { label: 'Est. pipeline', value: '$312k', delta: 'Open' },
      { label: 'Reply rate', value: '41%', delta: '+6%' },
    ],
    columns: ['Account', 'Stage', 'Owner', 'Est. Value'],
    rows: [
      { id: 'l1', primary: 'Kestrel Systems', secondary: 'Enterprise · 420 seats · Pricing page 4×', status: 'Hot', statusTone: 'rose', owner: 'Aether', metric: '$96,000', date: '2h ago' },
      { id: 'l2', primary: 'Fieldwork Studio', secondary: 'Mid-market · Warm intro via Maya Lin', status: 'Qualified', statusTone: 'green', owner: 'Marcus Chen', metric: '$48,000', date: '6h ago' },
      { id: 'l3', primary: 'Monolith Health', secondary: 'Healthcare · Security review started', status: 'Discovery', statusTone: 'blue', owner: 'Aether', metric: '$72,000', date: '1d ago' },
      { id: 'l4', primary: 'Harbor Logistics', secondary: 'Operations · Requested ROI deck', status: 'Nurture', statusTone: 'amber', owner: 'Marcus Chen', metric: '$36,000', date: '2d ago' },
    ],
  },
  customers: {
    title: 'Customers',
    section: 'Company',
    subtitle: 'Active accounts, health scores, and renewal timelines.',
    primaryAction: 'Add customer',
    stats: [
      { label: 'Active accounts', value: '64', delta: '+5 MoM' },
      { label: 'Total ARR', value: '$1.84M', delta: '+18%' },
      { label: 'Net retention', value: '124%', delta: '+4%' },
      { label: 'Avg health', value: '91', delta: 'Strong' },
    ],
    columns: ['Customer', 'Health', 'Owner', 'ARR'],
    rows: [
      { id: 'cu1', primary: 'Acme Corp', secondary: 'Enterprise · Renews in 34 days · 180 seats', status: 'Healthy', statusTone: 'green', owner: 'Marcus Chen', metric: '$142,000', date: '34d left' },
      { id: 'cu2', primary: 'Vela Labs', secondary: 'Growth · Expanded +40 seats this week', status: 'Expanding', statusTone: 'blue', owner: 'Clara', metric: '$88,000', date: '112d left' },
      { id: 'cu3', primary: 'Northbeam Logistics', secondary: 'Mid-market · 1 overdue invoice flagged', status: 'Watch', statusTone: 'amber', owner: 'Theo', metric: '$54,000', date: '68d left' },
      { id: 'cu4', primary: 'Solis Health', secondary: 'Enterprise · MSA redlines in final review', status: 'Onboarding', statusTone: 'blue', owner: 'Syntax', metric: '$120,000', date: 'New' },
    ],
  },
  quotes: {
    title: 'Quotes',
    section: 'Company',
    subtitle: 'Draft, pending, and accepted pricing proposals.',
    primaryAction: 'Create quote',
    stats: [
      { label: 'Open quotes', value: '9', delta: '$284k total' },
      { label: 'Awaiting sign', value: '3', delta: '$148k' },
      { label: 'Win rate', value: '68%', delta: '+5%' },
      { label: 'Avg close', value: '11d', delta: '-3d' },
    ],
    columns: ['Quote', 'Status', 'Owner', 'Total'],
    rows: [
      { id: 'q1', primary: 'Q-1042 · Acme Corp Annual Renewal', secondary: '180 seats + Enterprise SSO · 10% loyalty discount', status: 'Pending', statusTone: 'amber', owner: 'Marcus Chen', metric: '$84,000', date: 'Today' },
      { id: 'q2', primary: 'Q-1041 · Kestrel Systems Pilot', secondary: '60-day evaluation with 120 seats', status: 'Sent', statusTone: 'blue', owner: 'Aether', metric: '$32,000', date: 'Yesterday' },
      { id: 'q3', primary: 'Q-1039 · Vela Labs Seat Expansion', secondary: '+40 seats prorated through Q4', status: 'Accepted', statusTone: 'green', owner: 'Clara', metric: '$21,600', date: '3d ago' },
    ],
  },
  contracts: {
    title: 'Contracts',
    section: 'Company',
    subtitle: 'Executed agreements, redlines, and automated renewal tracking.',
    primaryAction: 'Upload contract',
    stats: [
      { label: 'Active', value: '58', delta: 'Up to date' },
      { label: 'In review', value: '3', delta: 'Redlines' },
      { label: 'Renewing (60d)', value: '6', delta: '$310k ARR' },
      { label: 'Risk flags', value: '2', delta: 'Solis MSA' },
    ],
    columns: ['Agreement', 'Status', 'Reviewer', 'Value'],
    rows: [
      { id: 'ct1', primary: 'Solis Health · Master Services Agreement', secondary: 'v3.2 tracked changes · 2 indemnity clauses flagged', status: 'In review', statusTone: 'rose', owner: 'Syntax', metric: '$120,000', date: 'Due Fri' },
      { id: 'ct2', primary: 'Acme Corp · Enterprise Order Form', secondary: 'Auto-renewal opt-out window ends next month', status: 'Renewing', statusTone: 'amber', owner: 'Jane Moore', metric: '$142,000', date: '34d left' },
      { id: 'ct3', primary: 'Vela Labs · Expansion Addendum', secondary: 'Signed by both parties via DocuSign', status: 'Executed', statusTone: 'green', owner: 'Clara', metric: '$88,000', date: '3d ago' },
    ],
  },
  products: {
    title: 'Products',
    section: 'Company',
    subtitle: 'Plans, add-ons, and pricing tiers used across quotes and invoices.',
    primaryAction: 'New product',
    stats: [
      { label: 'Catalog items', value: '14', delta: 'Active' },
      { label: 'Core plans', value: '3', delta: 'Team/Pro/Ent' },
      { label: 'Add-ons', value: '7', delta: 'SSO, API, AI' },
      { label: 'Avg ACV', value: '$28.7k', delta: '+11%' },
    ],
    columns: ['Product', 'Tier', 'Billing', 'Price'],
    rows: [
      { id: 'p1', primary: 'Accordee Enterprise', secondary: 'Unlimited agents, SAML SSO, custom SLA', status: 'Active', statusTone: 'green', owner: 'Annual', metric: '$79/seat', date: '64 accounts' },
      { id: 'p2', primary: 'Model Fusion Add-on', secondary: 'Multi-model routing across Opus, Sonnet, GPT-6', status: 'Popular', statusTone: 'blue', owner: 'Monthly', metric: '$24/seat', date: '41 accounts' },
      { id: 'p3', primary: 'Dedicated Onboarding', secondary: 'White-glove migration & workflow setup', status: 'Service', statusTone: 'amber', owner: 'One-time', metric: '$4,500', date: '18 orders' },
    ],
  },
  network: {
    title: 'Network',
    section: 'Company',
    subtitle: 'Partners, vendors, and external stakeholders connected to your team.',
    primaryAction: 'Add contact',
    stats: [
      { label: 'Contacts', value: '128', delta: '+14 MoM' },
      { label: 'Partners', value: '11', delta: 'Active' },
      { label: 'Vendors', value: '23', delta: 'Verified' },
      { label: 'Intros', value: '6', delta: 'This quarter' },
    ],
    columns: ['Contact', 'Type', 'Company', 'Last touch'],
    rows: [
      { id: 'nw1', primary: 'Maya Lin', secondary: 'Managing Partner · 3 warm intros sent', status: 'Partner', statusTone: 'green', owner: 'Fieldwork', metric: 'VIP', date: '3h ago' },
      { id: 'nw2', primary: 'Hannah Abbott', secondary: 'VP Procurement · Acme renewal lead', status: 'Customer', statusTone: 'blue', owner: 'Acme Corp', metric: 'Exec', date: '18m ago' },
      { id: 'nw3', primary: 'Owen Brooks', secondary: 'Outside Counsel · Contract reviews', status: 'Vendor', statusTone: 'neutral', owner: 'Brooks Legal', metric: 'Active', date: 'Yesterday' },
    ],
  },
  helpdesk: {
    title: 'Helpdesk',
    section: 'Company',
    subtitle: 'Customer support queue with AI triage and draft responses.',
    primaryAction: 'New ticket',
    stats: [
      { label: 'Open tickets', value: '12', delta: '2 P1' },
      { label: 'First response', value: '14m', delta: '-6m' },
      { label: 'CSAT', value: '98%', delta: '+1.2%' },
      { label: 'Auto-triaged', value: '84%', delta: 'By Clara' },
    ],
    columns: ['Ticket', 'Priority', 'Owner', 'Updated'],
    rows: [
      { id: 'hd1', primary: '#HD-491 · SSO metadata export request', secondary: 'Vela Labs · Waiting on XML download link', status: 'P1', statusTone: 'rose', owner: 'Clara', metric: 'Open', date: '16m ago' },
      { id: 'hd2', primary: '#HD-488 · CSV invoice export timezone', secondary: 'Northbeam · Patch queued for Friday release', status: 'P2', statusTone: 'amber', owner: 'Elena Novak', metric: 'In progress', date: '1h ago' },
      { id: 'hd3', primary: '#HD-482 · Adding second Slack workspace', secondary: 'Acme Corp · Draft answer approved', status: 'Resolved', statusTone: 'green', owner: 'Clara', metric: 'Closed', date: '4h ago' },
    ],
  },
  documents: {
    title: 'Documents',
    section: 'Company',
    subtitle: 'Central library for policies, board decks, and signed PDFs.',
    primaryAction: 'Upload file',
    stats: [
      { label: 'Files', value: '184', delta: '2.4 GB' },
      { label: 'Indexed', value: '100%', delta: 'Searchable' },
      { label: 'Shared links', value: '12', delta: 'Active' },
      { label: 'Updated', value: '7', delta: 'This week' },
    ],
    columns: ['Document', 'Folder', 'Owner', 'Modified'],
    rows: [
      { id: 'd1', primary: 'SOC 2 Type II Report (2026).pdf', secondary: 'Security & Compliance · Ready for customer sharing', status: 'Verified', statusTone: 'green', owner: 'Jane Moore', metric: '4.2 MB', date: '2d ago' },
      { id: 'd2', primary: 'Q2 Board Deck Draft.key', secondary: 'Executive · Updated with May ARR figures', status: 'Draft', statusTone: 'amber', owner: 'Jane Moore', metric: '18.6 MB', date: '1h ago' },
      { id: 'd3', primary: 'Solis Health MSA v3.2.docx', secondary: 'Legal · Redlined by Syntax', status: 'Review', statusTone: 'blue', owner: 'Syntax', metric: '640 KB', date: 'Yesterday' },
    ],
  },
  workflows: {
    title: 'Workflows',
    section: 'Automation',
    subtitle: 'Automated pipelines connecting agents, approvals, and apps.',
    primaryAction: 'New workflow',
    stats: [
      { label: 'Active', value: '11', delta: 'Healthy' },
      { label: 'Runs (7d)', value: '482', delta: '+22%' },
      { label: 'Success rate', value: '99.4%', delta: '3 retries' },
      { label: 'Hours saved', value: '38h', delta: 'This week' },
    ],
    columns: ['Workflow', 'Status', 'Agent', 'Runs'],
    rows: [
      { id: 'wf1', primary: 'Overdue Invoice Follow-up', secondary: 'Stripe → Theo draft → Jane approval → Email', status: 'Active', statusTone: 'green', owner: 'Theo', metric: '42 runs', date: '1h ago' },
      { id: 'wf2', primary: 'Inbound Lead Enrichment', secondary: 'Form → Score → Slack alert → Aether brief', status: 'Active', statusTone: 'green', owner: 'Aether', metric: '198 runs', date: '12m ago' },
      { id: 'wf3', primary: 'Contract Redline Check', secondary: 'Upload → Syntax clause diff → Legal review', status: 'Paused', statusTone: 'amber', owner: 'Syntax', metric: '19 runs', date: 'Yesterday' },
    ],
  },
  invoices: {
    title: 'Invoices',
    section: 'Finance',
    subtitle: '17 open invoices tracked alongside automated reminders.',
    primaryAction: 'New invoice',
    stats: [
      { label: 'Open', value: '17', delta: '$142,800' },
      { label: 'Overdue', value: '6', delta: '$42,850' },
      { label: 'Paid (30d)', value: '$286k', delta: '+14%' },
      { label: 'Avg days', value: '19d', delta: '-4d' },
    ],
    columns: ['Invoice', 'Status', 'Customer', 'Amount'],
    rows: [
      { id: 'inv1', primary: '#INV-2084 · May Platform Fee', secondary: 'Due 9 days ago · Reminder draft ready', status: 'Overdue', statusTone: 'rose', owner: 'Northbeam', metric: '$12,400', date: '9d late' },
      { id: 'inv2', primary: '#INV-2091 · Annual Seat Renewal', secondary: 'Sent automatically via Stripe MCP', status: 'Open', statusTone: 'blue', owner: 'Acme Corp', metric: '$84,000', date: 'Due in 14d' },
      { id: 'inv3', primary: '#INV-2089 · +40 Seats Expansion', secondary: 'Paid via ACH transfer', status: 'Paid', statusTone: 'green', owner: 'Vela Labs', metric: '$21,600', date: '3d ago' },
      { id: 'inv4', primary: '#INV-2087 · Onboarding Retainer', secondary: 'Scheduled reminder set for Friday', status: 'Open', statusTone: 'amber', owner: 'Kestrel', metric: '$14,500', date: 'Due in 4d' },
    ],
  },
  balances: {
    title: 'Balances',
    section: 'Finance',
    subtitle: 'Live operating accounts, treasury reserves, and runway metrics.',
    primaryAction: 'Transfer funds',
    stats: [
      { label: 'Total cash', value: '$2.48M', delta: '+$82k MoM' },
      { label: 'Operating', value: '$640k', delta: 'Mercury Checking' },
      { label: 'Treasury', value: '$1.84M', delta: '4.6% APY' },
      { label: 'Runway', value: '28 mo', delta: 'At current burn' },
    ],
    columns: ['Account', 'Status', 'Institution', 'Balance'],
    rows: [
      { id: 'b1', primary: 'Operating Checking (••4021)', secondary: 'Primary payroll, AP, and vendor disbursements', status: 'Active', statusTone: 'green', owner: 'Mercury', metric: '$640,210', date: 'Live' },
      { id: 'b2', primary: 'Treasury Reserve (••8814)', secondary: 'US T-Bill ladder yielding 4.6% APY', status: 'Yielding', statusTone: 'blue', owner: 'Mercury', metric: '$1,842,500', date: 'Live' },
      { id: 'b3', primary: 'Stripe Clearing Balance', secondary: 'Next payout scheduled tomorrow morning', status: 'Pending', statusTone: 'amber', owner: 'Stripe MCP', metric: '$48,920', date: 'Tomorrow' },
    ],
  },
  transactions: {
    title: 'Transactions',
    section: 'Finance',
    subtitle: 'Real-time ledger across Stripe payouts, cards, and wires.',
    primaryAction: 'Export CSV',
    stats: [
      { label: 'Inflows (30d)', value: '$286k', delta: '+14%' },
      { label: 'Outflows (30d)', value: '$174k', delta: '-3%' },
      { label: 'Unreconciled', value: '3', delta: 'Flagged by Theo' },
      { label: 'Net cashflow', value: '+$112k', delta: 'Positive' },
    ],
    columns: ['Description', 'Category', 'Account', 'Amount'],
    rows: [
      { id: 'tr1', primary: 'Vela Labs · Expansion Payment', secondary: 'ACH settlement · Invoice #INV-2089', status: 'Revenue', statusTone: 'green', owner: 'Stripe', metric: '+$21,600', date: 'Today' },
      { id: 'tr2', primary: 'Anthropic API · Usage Billing', secondary: 'Model Fusion inference costs', status: 'Infra', statusTone: 'blue', owner: 'Corp Card', metric: '-$3,420', date: 'Yesterday' },
      { id: 'tr3', primary: 'AWS Cloud Services', secondary: 'Production cluster & storage', status: 'Infra', statusTone: 'neutral', owner: 'Checking', metric: '-$6,180', date: '2d ago' },
      { id: 'tr4', primary: 'Stripe Processing Fee Adjustment', secondary: 'Flagged for quick reconciliation check', status: 'Review', statusTone: 'amber', owner: 'Stripe', metric: '-$412', date: '3d ago' },
    ],
  },
  memory: {
    title: 'Memory',
    section: 'Agents',
    subtitle: 'Shared facts, preferences, and context your agents remember.',
    primaryAction: 'Add memory',
    stats: [
      { label: 'Saved facts', value: '68', delta: '+9 this week' },
      { label: 'Pinned rules', value: '12', delta: 'Always active' },
      { label: 'Sources', value: '5', delta: 'Docs, Chats, CRM' },
      { label: 'Recall accuracy', value: '96%', delta: 'Evaluated' },
    ],
    columns: ['Memory', 'Scope', 'Source', 'Updated'],
    rows: [
      { id: 'mem1', primary: 'Standard payment terms are Net 30 for Enterprise', secondary: 'Applied automatically by Theo in quotes and reminders', status: 'Pinned', statusTone: 'blue', owner: 'Settings', metric: 'Global', date: '2d ago' },
      { id: 'mem2', primary: 'Acme Corp prefers executive summaries under 5 bullets', secondary: 'Learned from Jane’s edits on Q1 QBR deck', status: 'Active', statusTone: 'green', owner: 'Ask Rune', metric: 'Account', date: 'Yesterday' },
      { id: 'mem3', primary: 'Liability cap floor is 12 months of fees', secondary: 'Referenced by Syntax during redline checks', status: 'Pinned', statusTone: 'amber', owner: 'Contracts', metric: 'Legal', date: '4d ago' },
    ],
  },
};
