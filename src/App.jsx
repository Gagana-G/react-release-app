import React, { useState } from "react";
import {
  LayoutDashboard,
  BarChart3,
  ShieldCheck,
  LayoutGrid,
  FolderKanban,
  PenSquare,
  Bot,
  PlayCircle,
  Bug,
  Wrench,
  MonitorSmartphone,
  BookOpen,
  Settings,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Bell,
  Sparkles,
  ArrowRight,
  CircleCheck,
  TriangleAlert,
  GitBranch,
  Info,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  DATA — everything the page shows lives here, so the markup below   */
/*  stays simple and easy for a new contributor to follow.             */
/* ------------------------------------------------------------------ */

const NAV_SECTIONS = [
  {
    label: "Main",
    items: [{ name: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Quality",
    items: [
      { name: "Quality analytics", icon: BarChart3 },
      { name: "Release readiness", icon: ShieldCheck, active: true },
      { name: "Custom dashboards", icon: LayoutGrid },
    ],
  },
  {
    label: "Workspace",
    items: [
      { name: "Projects", icon: FolderKanban },
      { name: "Test authoring", icon: PenSquare },
      { name: "Automation", icon: MonitorSmartphone },
      { name: "Agentic workflows", icon: Bot },
      { name: "Test runs", icon: PlayCircle },
      { name: "Bugs", icon: Bug },
      { name: "Test environment", icon: Wrench },
      { name: "Knowledge repo", icon: BookOpen },
    ],
  },
  {
    label: "Administration",
    items: [{ name: "Admin space", icon: Settings }],
  },
];

const READINESS_SCORE = 35;

const METRIC_TILES = [
  {
    title: "Story coverage",
    value: "70%",
    valueNote: "measured",
    tone: "info",
    summary: "7 of 10 stories have a linked test · 2 priority gaps",
    help: "How it's worked out: stories that have at least one reusable test case, divided by the total stories in scope. Right now that's 7 ÷ 10 stories.",
  },
  {
    title: "Latest pass rate",
    value: "0%",
    valueNote: "measured",
    tone: "danger",
    summary: "1% of tests have been run · 83 still not run · last checked Aug 25, 8:13 PM",
    help: "How it's worked out: passed tests divided by (passed + failed + blocked) tests. Tests that are still running or haven't started aren't counted yet.",
  },
  {
    title: "Blocking signals",
    value: "2",
    valueNote: "open for review",
    tone: "warn",
    summary: "0 critical bugs · 0 blocked tests · 2 coverage gaps",
    help: "These are the items most likely to hold up the release. Clear them first.",
  },
];

const GATES = [
  {
    name: "Priority story coverage",
    status: "2 uncovered",
    target: "No high-priority story should be uncovered",
    percent: 8,
    why: "Makes sure your most important stories aren't quietly missing tests.",
  },
  {
    name: "Execution completion",
    status: "1% complete",
    target: "At least 95% of tests run",
    percent: 1,
    why: "1 of 84 tests in scope has a final result so far.",
  },
  {
    name: "Latest pass rate",
    status: "0% passing",
    target: "At least 90% of run tests should pass",
    percent: 0,
    why: "Only 1 test has a final result, and it didn't pass.",
  },
  {
    name: "Defect containment",
    status: "0 critical bugs",
    target: "No open critical bugs",
    percent: 100,
    why: "No critical bugs are open right now — this gate is on track.",
  },
  {
    name: "Evidence freshness",
    status: "Checked Aug 25",
    target: "Evidence updated within 24 hours",
    percent: 60,
    why: "Older evidence is less trustworthy for a release decision.",
  },
  {
    name: "Scope confirmation",
    status: "Confirmed",
    target: "Release and sprint scope agreed by the team",
    percent: 100,
    why: "Everyone is looking at the same release and sprint.",
  },
];

const NEXT_ACTIONS = [
  { id: "Req_5", title: "Req_5 · Execution & Forms", note: "No linked test", score: 60, tone: "danger" },
  { id: "Req_1", title: "Req_1 · Technician Authentication", note: "No linked test", score: 60, tone: "danger" },
  { id: "Req_4", title: "Req_4 · Assignment & Sync", note: "Not executed · 1 open bug", score: 49, tone: "warn" },
];

const PRIORITY_STORIES = [
  { id: "Req_5", title: "Req_5 · Execution & Forms", note: "No linked test", score: 60, tone: "danger" },
  { id: "Req_1", title: "Req_1 · Technician Authentication", note: "No linked test", score: 60, tone: "danger" },
  { id: "Req_2", title: "Req_2 · Notification Management", note: "1 failed", score: 43, tone: "warn" },
  { id: "Req_7", title: "Req_7 · Sync & Conflict", note: "Not executed", score: 43, tone: "warn" },
  { id: "Req_3", title: "Req_3 · Work Order Processing", note: "Not executed", score: 43, tone: "warn" },
];

const FUNNEL = [
  { label: "Stories", note: "delivery scope", value: 10, tone: "info" },
  { label: "Covered", note: "70% mapped", value: 7, tone: "success" },
  { label: "Scoped tests", note: "linked cases", value: 84, tone: "info" },
  { label: "Executed", note: "1% complete", value: 1, tone: "warn" },
  { label: "Passing", note: "0% pass rate", value: 0, tone: "danger" },
  { label: "Open bugs", note: "0 critical", value: 3, tone: "warn" },
];

const TABS = [
  { key: "brief", title: "Decision brief", subtitle: "Gates and top risks" },
  { key: "trace", title: "Traceability", subtitle: "Story-to-test map" },
  { key: "exec", title: "Execution evidence", subtitle: "Runs and results" },
];

/* ------------------------------------------------------------------ */
/*  SMALL REUSABLE PIECES                                              */
/* ------------------------------------------------------------------ */

const toneClasses = {
  info: { bg: "bg-blue-50", text: "text-blue-600" },
  success: { bg: "bg-emerald-50", text: "text-emerald-600" },
  warn: { bg: "bg-amber-50", text: "text-amber-700" },
  danger: { bg: "bg-rose-50", text: "text-rose-600" },
};

function ScoreBadge({ score, tone }) {
  const t = toneClasses[tone] || toneClasses.warn;
  return (
    <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-xs font-bold ${t.bg} ${t.text}`}>
      {score}
    </div>
  );
}

/** The circular readiness gauge, drawn with plain SVG. */
function Gauge({ score }) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative h-32 w-32 flex-shrink-0">
      <svg width="132" height="132" viewBox="0 0 132 132" className="-rotate-90">
        <defs>
          <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>
        </defs>
        <circle cx="66" cy="66" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="10" />
        <circle
          cx="66"
          cy="66"
          r={radius}
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-extrabold tracking-tight text-slate-900">{score}</span>
        <span className="text-xs font-semibold text-slate-400">/ 100</span>
      </div>
    </div>
  );
}

function NavItem({ item }) {
  const Icon = item.icon;
  return (
    <a
      href="#"
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
        item.active
          ? "bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md shadow-blue-200"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
      }`}
    >
      <Icon size={17} strokeWidth={1.8} className="flex-shrink-0" />
      <span className="truncate">{item.name}</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  SIDEBAR                                                            */
/* ------------------------------------------------------------------ */

function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Backdrop, mobile only, closes the drawer on tap */}
      {open && (
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-900/40 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 flex-shrink-0 items-center justify-between border-b border-slate-200 px-5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white">
              H
            </div>
            <span className="text-base font-extrabold text-slate-900">HelloTest</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 md:hidden" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {NAV_SECTIONS.map((section) => (
            <div key={section.label}>
              <div className="px-2 pb-1.5 pt-4 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                {section.label}
              </div>
              {section.items.map((item) => (
                <NavItem key={item.name} item={item} />
              ))}
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-3">
          <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-slate-100">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-xs font-bold text-white">
              UX
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-bold text-slate-900">UX Designer</div>
              <div className="text-xs text-slate-400">Member</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  TOP BAR                                                             */
/* ------------------------------------------------------------------ */

function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 flex-shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 shadow-sm md:justify-end md:px-8">
      <button
        onClick={onMenuClick}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 md:hidden"
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>

      <div className="flex items-center gap-2">
        <button className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 sm:flex">
          <Bell size={16} strokeWidth={1.8} />
        </button>
        <button className="flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-md hover:-translate-y-px">
          <Sparkles size={14} />
          <span className="hidden sm:inline">Explain with AI</span>
        </button>
        <select className="max-w-[9rem] truncate rounded-full border border-slate-300 bg-white py-2 pl-3 pr-3 text-xs font-bold text-slate-900 sm:max-w-none">
          <option>SAP PM Mobile Automation</option>
          <option>TestRun01</option>
          <option>HelloTest Launchpad</option>
        </select>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  INTRO BANNER — a short plain-language orientation for first-time   */
/*  visitors, dismissible so it doesn't get in the way afterwards.     */
/* ------------------------------------------------------------------ */

function IntroBanner({ onDismiss }) {
  return (
    <div className="mb-5 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">
      <Info size={18} className="mt-0.5 flex-shrink-0 text-blue-500" />
      <div className="flex-1">
        <p className="font-semibold">New to this page?</p>
        <p className="mt-1 text-blue-800/90">
          The score below sums up whether this release is ready to ship, based on how much of it is
          tested, how those tests are going, and how many bugs are open. Tap any card to see exactly
          how a number was calculated.
        </p>
      </div>
      <button onClick={onDismiss} className="flex-shrink-0 text-blue-400 hover:text-blue-700" aria-label="Dismiss">
        <X size={16} />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO SCORE                                                         */
/* ------------------------------------------------------------------ */

function HeroScore() {
  return (
    <div className="relative mb-5 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60 sm:p-7">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500/60 to-purple-500/60" />
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <Gauge score={READINESS_SCORE} />
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="text-base font-bold text-slate-900">Overall readiness</span>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
              At risk · not final
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-500">
            The evidence so far shows real risk — failing tests, missing coverage, or both — that
            someone should look at before this ships.
          </p>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-sm font-bold text-blue-600 sm:justify-start">
            <ArrowRight size={14} />
            <span>Review failed tests, link bugs, and re-run affected coverage</span>
          </div>

          <div className="mt-4 flex justify-center gap-8 sm:justify-start">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-slate-400">Confidence</div>
              <div className="text-base font-extrabold text-slate-900">35%</div>
              <div className="text-xs text-slate-400">A person makes the final call</div>
            </div>
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-slate-400">Measured</div>
              <div className="text-base font-extrabold text-slate-900">35%</div>
              <div className="text-xs text-slate-400">Not final · at risk</div>
            </div>
          </div>

          <details className="group mt-4 border-t border-slate-200 pt-3">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900">
              <ChevronRight size={13} className="transition-transform group-open:rotate-90" />
              How is this score calculated?
            </summary>
            <div className="mt-2 max-w-xl text-xs leading-relaxed text-slate-500">
              <b className="text-slate-800">The formula:</b> story coverage (25%) + tests run (20%) +
              latest pass rate (35%) + how well bugs are contained (20%) — then capped lower if any
              evidence is missing, old, or incomplete.
              <br />
              <br />
              <b className="text-slate-800">Right now:</b> 70% story coverage, 1% of tests run, 0%
              latest pass rate, 0 open critical bugs.
              <br />
              <br />
              <span className="text-slate-400">
                The number itself can't be edited — only a person can decide the release is ready.
              </span>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  METRIC TILES                                                       */
/* ------------------------------------------------------------------ */

function MetricTile({ tile }) {
  const t = toneClasses[tile.tone];
  return (
    <details className="group rounded-2xl border border-slate-200 bg-white shadow-md shadow-slate-200/50">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4">
        <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${t.bg} ${t.text}`}>
          {tile.tone === "danger" ? <TriangleAlert size={17} /> : tile.tone === "warn" ? <TriangleAlert size={17} /> : <CircleCheck size={17} />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold text-slate-500">{tile.title}</div>
          <div className="mt-0.5 text-lg font-extrabold text-slate-900">
            {tile.value} <span className="text-xs font-semibold text-slate-400">{tile.valueNote}</span>
          </div>
        </div>
        <ChevronDown size={16} className="flex-shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-slate-100 px-4 py-3 pl-[4.25rem] text-xs leading-relaxed text-slate-500">
        {tile.summary}
        {tile.help && (
          <details className="mt-2 border-t border-slate-100 pt-2">
            <summary className="cursor-pointer list-none text-[11px] font-bold text-slate-400 hover:text-slate-700">
              How it's calculated
            </summary>
            <p className="mt-1.5 text-slate-500">{tile.help}</p>
          </details>
        )}
      </div>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/*  GATES ACCORDION (Decision brief tab)                               */
/* ------------------------------------------------------------------ */

function GateRow({ gate, index }) {
  const passing = gate.percent >= 90;
  return (
    <details className="group mb-2.5 rounded-2xl border border-slate-200 last:mb-0">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3 group-open:bg-slate-50">
        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-xs font-extrabold text-slate-500">
          {index + 1}
        </div>
        <div className="min-w-0 flex-1 text-sm font-bold text-slate-900">{gate.name}</div>
        <div className={`flex-shrink-0 text-xs font-bold ${passing ? "text-emerald-600" : "text-slate-500"}`}>
          {gate.status}
        </div>
        <ChevronDown size={16} className="flex-shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-slate-100 px-4 py-3.5 pl-[3.25rem] text-xs text-slate-500">
        <div className="font-semibold text-slate-700">{gate.target}</div>
        <div className="my-2 h-1.5 max-w-xs overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full ${passing ? "bg-emerald-500" : "bg-gradient-to-r from-blue-500 to-purple-500"}`}
            style={{ width: `${gate.percent}%` }}
          />
        </div>
        <p>{gate.why}</p>
        <button className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-900">
          <ArrowRight size={13} /> See the evidence
        </button>
      </div>
    </details>
  );
}

function EvidenceRow({ item }) {
  return (
    <div className="mb-2.5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 last:mb-0">
      <ScoreBadge score={item.score} tone={item.tone} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-bold text-slate-900">{item.title}</div>
        <div className="mt-0.5 text-xs text-slate-500">{item.note}</div>
      </div>
      <ArrowRight size={14} className="flex-shrink-0 text-slate-300" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  TAB PANELS                                                         */
/* ------------------------------------------------------------------ */

function BriefPanel() {
  return (
    <div>
      <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-blue-600">
        Decision analysis · not final
      </span>

      <div className="mb-3 mt-4 text-sm font-bold text-slate-500">Release controls · 0 of 6 gates passing</div>
      {GATES.map((gate, i) => (
        <GateRow key={gate.name} gate={gate} index={i} />
      ))}

      <div className="mt-5 rounded-2xl border border-l-4 border-blue-500 bg-blue-500/5 p-1">
        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <div>
            <div className="text-sm font-bold text-slate-900">Next review actions</div>
            <div className="text-xs text-slate-400">Queued for a human reviewer to check</div>
          </div>
          <button className="hidden items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-50 sm:flex">
            <Sparkles size={13} /> AI summary
          </button>
        </div>
        <div className="px-4 pb-4">
          {NEXT_ACTIONS.map((item) => (
            <EvidenceRow key={item.id} item={item} />
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Decision ownership — <b className="text-slate-600">a person owns this call, at 35% confidence.</b>{" "}
        The score guides attention; it doesn't decide for you.
      </p>
    </div>
  );
}

function TracePanel() {
  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm font-bold text-slate-500">
          Priority queue — ranked by coverage gaps, failures, and open bugs
        </div>
        <div className="inline-flex overflow-hidden rounded-xl border border-slate-300 self-start">
          <button className="bg-slate-100 px-4 py-1.5 text-xs font-bold text-slate-900">Stories</button>
          <button className="px-4 py-1.5 text-xs font-bold text-slate-500">Runs</button>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {FUNNEL.map((f) => {
          const t = toneClasses[f.tone];
          return (
            <div key={f.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
              <div className={`mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg ${t.bg} ${t.text}`}>
                <GitBranch size={15} />
              </div>
              <div className="text-xl font-extrabold text-slate-900">{f.value}</div>
              <div className="mt-0.5 text-xs font-semibold text-slate-600">{f.label}</div>
              <div className="text-[10.5px] text-slate-400">{f.note}</div>
            </div>
          );
        })}
      </div>

      <div className="mb-3 flex items-center justify-between">
        <div className="text-sm font-bold text-slate-900">Stories needing attention</div>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600">
          View full map <ArrowRight size={12} />
        </span>
      </div>
      {PRIORITY_STORIES.map((item) => (
        <EvidenceRow key={item.id} item={item} />
      ))}
    </div>
  );
}

function ExecPanel() {
  const cards = [
    { label: "Connected scope", value: "All releases · All sprints", detail: "1 of 10 stories done" },
    { label: "Latest run", value: "Not recorded", detail: "No build recorded yet" },
    { label: "Evidence snapshot", value: "Aug 25, 8:13 PM", detail: "0 of 6 gates passing · 84 tests not yet designed" },
  ];
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
      {cards.map((c) => (
        <div key={c.label} className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-slate-500">{c.label}</div>
          <div className="mt-1 text-sm font-bold text-slate-900">{c.value}</div>
          <div className="mt-2 border-t border-slate-100 pt-2 text-xs text-slate-500">{c.detail}</div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN APP                                                           */
/* ------------------------------------------------------------------ */

export default function ReleaseReadinessApp() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("brief");
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 pt-4 sm:px-6 lg:px-8">
          {showIntro && <IntroBanner onDismiss={() => setShowIntro(false)} />}

          {/* Page header */}
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-blue-600">
                <ShieldCheck size={13} /> Release decision room
              </span>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">Release readiness</h1>
              <p className="mt-1 text-sm text-slate-500">SAP PM Mobile Automation · filtered to the scope below</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <select className="rounded-full border border-slate-300 bg-white py-2 pl-3 pr-3 text-xs font-bold text-slate-900">
                <option>All releases</option>
                <option>2026.8.1</option>
              </select>
              <select className="rounded-full border border-slate-300 bg-white py-2 pl-3 pr-3 text-xs font-bold text-slate-900">
                <option>All sprints</option>
                <option>Sprint 3</option>
              </select>
            </div>
          </div>

          <HeroScore />

          {/* Metric tiles */}
          <div className="mb-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {METRIC_TILES.map((tile) => (
              <MetricTile key={tile.title} tile={tile} />
            ))}
          </div>

          {/* Control center heading */}
          <div className="mb-3">
            <div className="text-base font-extrabold text-slate-900">Release control center</div>
            <div className="text-xs text-slate-400">94 records loaded for this scope</div>
          </div>

          {/* Tabs */}
          <div className="overflow-hidden rounded-t-3xl bg-white p-1.5">
            <div className="flex flex-col gap-1 sm:flex-row">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 rounded-2xl px-4 py-2.5 text-left transition-colors ${
                    activeTab === tab.key ? "bg-slate-100" : "hover:bg-slate-50"
                  }`}
                >
                  <div className={`text-sm font-bold ${activeTab === tab.key ? "text-slate-900" : "text-slate-500"}`}>
                    {tab.title}
                  </div>
                  <div className="text-[11px] text-slate-400">{tab.subtitle}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-b-3xl border border-t-0 border-slate-200 bg-white p-4 shadow-lg shadow-slate-200/50 sm:p-6">
            {activeTab === "brief" && <BriefPanel />}
            {activeTab === "trace" && <TracePanel />}
            {activeTab === "exec" && <ExecPanel />}
          </div>

          {/* Footer summary */}
          <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/50 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                Provisional delivery evidence
              </div>
              <div className="mt-0.5 text-sm font-bold text-slate-900">
                10 stories · 84 tests · 10 runs · 3 open bugs
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600">
              Review scope, permissions & sources <ArrowRight size={12} />
            </span>
          </div>
        </main>
      </div>
    </div>
  );
}
