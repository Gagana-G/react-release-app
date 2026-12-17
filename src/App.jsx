import React, { useState } from "react";
import {
  ShieldCheck,
  Folder,
  FlaskConical,
  ClipboardCheck,
  Cpu,
  PlayCircle,
  Bug,
  Server,
  MessageSquare,
  Shield,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Bell,
  Sparkles,
  ArrowRight,
  CircleCheck,
  TriangleAlert, 
  Check,
  LayoutGrid,
  Layers,
  Link2,
  Info,
  Target,
  Activity,
  Lightbulb,
  Sun,
  Moon,
} from "lucide-react";


const NAV_SECTIONS = [
  {
      label: "Main",
      items: [
        {
          name: "Dashboard",
          icon: LayoutGrid,
          children: [
            { name: "Quality analytics", icon: Activity },
            { name: "Release readiness", icon: ShieldCheck, active: true },
            { name: "Custom dashboards", icon: LayoutGrid },
          ],
        },
      ],
    },
  {
    label: "Workspace",
    items: [
      { name: "Projects", icon: Folder },
      { name: "Product Management", icon: ClipboardCheck },
      { name: "Test authoring", icon: FlaskConical },
      { name: "Automation", icon: Cpu },
      { name: "Agentic workflows", icon: Sparkles },
      { name: "Test runs", icon: PlayCircle },
      { name: "Bugs", icon: Bug },
      { name: "TestOps", icon: Activity },
      { name: "Test environment", icon: Server },
      { name: "Knowledge repo", icon: MessageSquare },
    ],
  },
  {
    label: "Administration",
    items: [{ name: "Admin space", icon: Shield }],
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
  { label: "Stories", note: "delivery scope", value: 10, tone: "info", icon: Layers },
  { label: "Covered", note: "70% mapped", value: 7, tone: "success", icon: Link2 },
  { label: "Scoped tests", note: "linked cases", value: 84, tone: "info", icon: FlaskConical },
  { label: "Executed", note: "1% complete", value: 1, tone: "warn", icon: PlayCircle },
  { label: "Passing", note: "0% pass rate", value: 0, tone: "danger", icon: Check },
  { label: "Open bugs", note: "0 critical", value: 3, tone: "warn", icon: Bug },
];

const TABS = [
  { key: "brief", title: "Decision brief", subtitle: "Gates and top risks" },
  { key: "trace", title: "Traceability", subtitle: "Story-to-test map" },
  { key: "exec", title: "Execution evidence", subtitle: "Runs and results" },
];


const RISK_INSPECTOR = {
  id: "Req_5",
  title: "Req_5 · Execution & Forms",
  note: "No linked test",
  level: "High",
  stats: [
    { label: "Failed tests", value: 0 },
    { label: "Blocked tests", value: 0 },
    { label: "Open bugs", value: 0 },
  ],
};


const toneClasses = {
  info: { bg: "bg-blue-50 dark:bg-blue-950/40", text: "text-blue-600 dark:text-blue-400" },
  success: { bg: "bg-emerald-50", text: "text-emerald-600 dark:text-emerald-300" },
  warn: { bg: "bg-amber-50 dark:bg-amber-950/40", text: "text-amber-700 dark:text-amber-300" },
  danger: { bg: "bg-rose-50 dark:bg-rose-950/40", text: "text-rose-600 dark:text-rose-300" },
};

function ScoreBadge({ score, tone }) {
  const t = toneClasses[tone] || toneClasses.warn;
  return (
    <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-xs font-bold ${t.bg} ${t.text}`}>
      {score}
    </div>
  );
}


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
        <circle cx="66" cy="66" r={radius} fill="none" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="10" />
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
        <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 dark:text-slate-100">{score}</span>
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 dark:text-slate-500">/ 100</span>
      </div>
    </div>
  );
}

function NavItem({ item }) {
  const Icon = item.icon;
  return (
    <div>
      <a
        href="#"
        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
          item.active
            ? "bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md shadow-blue-200"
            : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
        }`}
      >
        <Icon size={17} strokeWidth={1.8} className="flex-shrink-0" />
        <span className="truncate">{item.name}</span>
      </a>

      {item.children && (
        <div className="ml-[1.15rem] mt-1 space-y-1 border-l border-slate-200 dark:border-slate-700 pl-3">
          {item.children.map((child) => (
            <NavItem key={child.name} item={child} />
          ))}
        </div>
      )}
    </div>
  );
}



function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-900/40 dark:bg-black/60 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[85vw] max-w-64 flex-col border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 transition-transform duration-200 md:static md:h-screen md:w-64 md:max-w-none md:flex-shrink-0 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 flex-shrink-0 items-center justify-between border-b border-slate-200 dark:border-slate-700 px-5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white">
              H
            </div>
            <span className="text-base font-extrabold text-slate-900 dark:text-slate-100">HelloTest</span>
          </div>
          <button onClick={onClose} className="text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 md:hidden" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {NAV_SECTIONS.map((section) => (
            <div key={section.label}>
              <div className="px-2 pb-1.5 pt-4 text-[10.5px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {section.label}
              </div>
              {section.items.map((item) => (
                <NavItem key={item.name} item={item} />
              ))}
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-200 dark:border-slate-700 p-3">
          <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-xs font-bold text-white">
              UX
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">UX Designer</div>
              <div className="text-xs text-slate-400 dark:text-slate-500">Member</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}


function Topbar({ onMenuClick, theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 flex-shrink-0 items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 shadow-sm sm:gap-3 sm:px-4 md:justify-end md:px-8 dark:border-slate-700 dark:bg-slate-900">
      <button
        onClick={onMenuClick}
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>

      <div className="flex min-w-0 flex-1 items-center justify-end gap-1.5 sm:flex-initial sm:gap-2">
        <button
          onClick={onToggleTheme}
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
        </button>
        <button className="hidden h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 sm:flex dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800">
          <Bell size={16} strokeWidth={1.8} />
        </button>
        <button className="flex flex-shrink-0 items-center gap-1.5 rounded-full bg-slate-900 px-3 py-2 text-xs font-bold text-white shadow-md hover:-translate-y-px sm:px-4 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white">
          <Sparkles size={14} />
          <span className="hidden sm:inline">Explain with AI</span>
        </button>
        <select className="min-w-0 max-w-[7.5rem] flex-shrink truncate rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 py-2 pl-3 pr-2 text-xs font-bold text-slate-900 dark:text-slate-100 sm:max-w-[11rem] sm:pr-3 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">
          <option>SAP PM Mobile Automation</option>
          <option>TestRun01</option>
          <option>HelloTest Launchpad</option>
        </select>
      </div>
    </header>
  );
}


function IntroBanner({ onDismiss }) {
  return (
    <div className="mb-5 flex items-start gap-3 rounded-2xl border border-blue-100 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 p-4 text-sm text-blue-900">
      <Info size={18} className="mt-0.5 flex-shrink-0 text-blue-500 dark:text-blue-400" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">New to this page?</p>
        <p className="mt-1 text-blue-800/90 dark:text-blue-200/80">
          The score below sums up whether this release is ready to ship, based on how much of it is
          tested, how those tests are going, and how many bugs are open. Tap any card to see exactly
          how a number was calculated.
        </p>
      </div>
      <button onClick={onDismiss} className="flex-shrink-0 text-blue-400 dark:text-blue-500 hover:text-blue-700 dark:hover:text-blue-300" aria-label="Dismiss">
        <X size={16} />
      </button>
    </div>
  );
}


function HeroScore() {
  return (
    <div className="relative mb-5 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-lg shadow-slate-200/60 dark:shadow-black/40 sm:p-7">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500/60 to-purple-500/60" />
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <Gauge score={READINESS_SCORE} />
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="text-base font-bold text-slate-900 dark:text-slate-100">Overall readiness</span>
            <span className="rounded-full border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
              At risk · Provisional
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            The evidence contains material failure, defect, or priority-coverage risk that needs review.
          </p>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-sm font-bold text-blue-600 dark:text-blue-400 sm:justify-start">
            <ArrowRight size={14} className="flex-shrink-0" />
            <span>Triage failed tests, link defects, and rerun affected coverage</span>
          </div>

          <div className="mt-4 flex justify-center gap-8 sm:justify-start">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">Evidence confidence</div>
              <div className="text-base font-extrabold text-slate-900 dark:text-slate-100">35%</div>
              <div className="text-xs text-slate-400 dark:text-slate-500">Human owned · scores guide attention</div>
            </div>
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">Measured</div>
              <div className="text-base font-extrabold text-slate-900 dark:text-slate-100">35%</div>
              <div className="text-xs text-slate-400 dark:text-slate-500">Provisional · at risk</div>
            </div>
          </div>

          <details className="group mt-4 border-t border-slate-200 dark:border-slate-700 pt-3">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">
              <ChevronRight size={13} className="flex-shrink-0 transition-transform group-open:rotate-90" />
              Release readiness methodology
            </summary>
            <div className="mt-2 max-w-xl text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              <b className="text-slate-800 dark:text-slate-200">The formula:</b> story coverage (25%) + tests run (20%) +
              latest pass rate (35%) + how well bugs are contained (20%) — then capped lower if any
              evidence is missing, old, or incomplete.
              <br />
              <br />
              <b className="text-slate-800 dark:text-slate-200">Right now:</b> 70% story coverage, 1% of tests run, 0%
              latest pass rate, 0 open critical bugs.
              <br />
              <br />
              <span className="text-slate-400 dark:text-slate-500">
                The number itself can't be edited — only a person can decide the release is ready.
              </span>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}


function MetricTile({ tile }) {
  const t = toneClasses[tile.tone];
  return (
    <details className="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-md shadow-slate-200/50 dark:shadow-black/30">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4">
        <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${t.bg} ${t.text}`}>
          {tile.tone === "danger" ? <Check size={17} /> : tile.tone === "warn" ? <TriangleAlert size={17} /> : <CircleCheck size={17} />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{tile.title}</div>
          <div className="mt-0.5 text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {tile.value} <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{tile.valueNote}</span>
          </div>
        </div>
        <ChevronDown size={16} className="flex-shrink-0 text-slate-400 dark:text-slate-500 transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-3 sm:pl-[4.25rem] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        {tile.summary}
        {tile.help && (
          <details className="mt-2 border-t border-slate-100 dark:border-slate-800 pt-2">
            <summary className="cursor-pointer list-none text-[11px] font-bold text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200">
              How it's calculated
            </summary>
            <p className="mt-1.5 text-slate-500 dark:text-slate-400">{tile.help}</p>
          </details>
        )}
      </div>
    </details>
  );
}


function GateRow({ gate, index }) {
  const passing = gate.percent >= 90;
  return (
    <details className="group mb-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 last:mb-0">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl px-4 py-3 group-open:bg-slate-50 dark:group-open:bg-slate-800/60">
        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-xs font-extrabold text-slate-500 dark:text-slate-400">
          {index + 1}
        </div>
        <div className="min-w-0 flex-1 basis-40 text-sm font-bold text-slate-900 dark:text-slate-100">{gate.name}</div>
        <div className={`ml-8 flex-shrink-0 text-xs font-bold sm:ml-0 ${passing ? "text-emerald-600 dark:text-emerald-300" : "text-slate-500 dark:text-slate-400"}`}>
          {gate.status}
        </div>
        <ChevronDown size={16} className="ml-auto flex-shrink-0 text-slate-400 dark:text-slate-500 transition-transform group-open:rotate-180 sm:ml-2" />
      </summary>
      <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-3.5 sm:pl-[3.25rem] text-xs text-slate-500 dark:text-slate-400">
        <div className="font-semibold text-slate-700 dark:text-slate-300">{gate.target}</div>
        <div className="my-2 h-1.5 max-w-xs overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={`h-full rounded-full ${passing ? "bg-emerald-500" : "bg-gradient-to-r from-blue-500 to-purple-500"}`}
            style={{ width: `${gate.percent}%` }}
          />
        </div>
        <p>{gate.why}</p>
        <button className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-600 px-3 py-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100">
          <ArrowRight size={13} /> See the evidence
        </button>
      </div>
    </details>
  );
}

function EvidenceRow({ item }) {
  return (
    <div className="mb-2.5 flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 last:mb-0">
      <ScoreBadge score={item.score} tone={item.tone} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">{item.title}</div>
        <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">{item.note}</div>
      </div>
      <ArrowRight size={14} className="flex-shrink-0 text-slate-300 dark:text-slate-600" />
    </div>
  );
}


function ExplainableAssist() {
  return (
    <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-blue-100 dark:border-blue-900 bg-blue-50/60 dark:bg-blue-950/20 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
          <Lightbulb size={16} />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Explainable assist</div>
          <p className="mt-0.5 text-xs leading-relaxed text-blue-900/80 dark:text-blue-200/70">
            Explains what release readiness relies on: hard-linked evidence and human-owned review.
          </p>
        </div>
      </div>
      <button className="inline-flex flex-shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 sm:self-auto">
        <ArrowRight size={13} /> Open standalone brief
      </button>
    </div>
  );
}


function RiskInspector() {
  const risk = RISK_INSPECTOR;
  return (
    <div className="mt-5">
      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Risk inspector</div>
      <div className="mb-3 text-xs text-slate-400 dark:text-slate-500">Story most affected by risk, ranked</div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-400 bg-white dark:bg-slate-900 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">{risk.title}</div>
            <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{risk.note}</div>
          </div>
          <span className="flex-shrink-0 rounded-full bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-rose-600 dark:text-rose-300">
            {risk.level}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 dark:border-slate-800 pt-3 sm:flex sm:gap-8">
          {risk.stats.map((s) => (
            <div key={s.label} className="min-w-0">
              <div className="text-base font-extrabold text-slate-900 dark:text-slate-100">{s.value}</div>
              <div className="truncate text-[10.5px] text-slate-400 dark:text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>

        <button className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-600 px-3 py-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100">
          <ArrowRight size={13} /> Open story evidence
        </button>
      </div>
    </div>
  );
}


function BriefPanel() {
  return (
    <div>
      <span className="inline-flex rounded-full border border-blue-100 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">
        Decision analysis · Provisional
      </span>

      <div className="mb-3 mt-4 text-sm font-bold text-slate-500 dark:text-slate-400">Release controls · 0 of 6 gates passing</div>
      {GATES.map((gate, i) => (
        <GateRow key={gate.name} gate={gate} index={i} />
      ))}

      <ExplainableAssist />

      <RiskInspector />

      <div className="mt-5 rounded-2xl border border-l-4 border-blue-500 dark:border-blue-400 bg-blue-500/5 dark:bg-blue-500/10 p-1">
        <div className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Next review actions</div>
            <div className="text-xs text-slate-400 dark:text-slate-500">Queued for a human reviewer to check</div>
          </div>
          <button className="inline-flex items-center gap-1.5 self-start rounded-full border border-slate-300 dark:border-slate-600 px-3 py-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 sm:self-auto">
            <Sparkles size={13} /> AI summary
          </button>
        </div>
        <div className="px-4 pb-4">
          {NEXT_ACTIONS.map((item) => (
            <EvidenceRow key={item.id} item={item} />
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
        Decision ownership — <b className="text-slate-600 dark:text-slate-300">a person owns this call, at 35% confidence.</b>{" "}
        The score guides attention; it doesn't decide for you.
      </p>
    </div>
  );
}

function TracePanel() {
  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm font-bold text-slate-500 dark:text-slate-400">
          Priority queue — ranked by coverage gaps, failures, and open bugs
        </div>
        <div className="inline-flex self-start overflow-hidden rounded-xl border border-slate-300 dark:border-slate-600">
          <button className="bg-slate-100 dark:bg-slate-800 px-4 py-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">Stories</button>
          <button className="px-4 py-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">Runs</button>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {FUNNEL.map((f) => {
          const t = toneClasses[f.tone];
          const Icon = f.icon;
          return (
            <div key={f.label} className="min-w-0 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3.5">
              <div className={`mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg ${t.bg} ${t.text}`}>
                <Icon size={15} />
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-slate-100">{f.value}</div>
              <div className="mt-0.5 truncate text-xs font-semibold text-slate-600 dark:text-slate-300">{f.label}</div>
              <div className="truncate text-[10.5px] text-slate-400 dark:text-slate-500">{f.note}</div>
            </div>
          );
        })}
      </div>

      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Stories needing attention</div>
        <span className="inline-flex flex-shrink-0 items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400">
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
        <div key={c.label} className="min-w-0 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{c.label}</div>
          <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">{c.value}</div>
          <div className="mt-2 border-t border-slate-100 dark:border-slate-800 pt-2 text-xs text-slate-500 dark:text-slate-400">{c.detail}</div>
        </div>
      ))}
    </div>
  );
}


export default function ReleaseReadinessApp() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("brief");
  const [showIntro, setShowIntro] = useState(true);
  const [theme, setTheme] = useState("light");
  const isDark = theme === "dark";

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="flex h-screen w-full overflow-hidden bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 dark:bg-slate-950 dark:text-slate-100">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden">
          <Topbar onMenuClick={() => setSidebarOpen(true)} theme={theme} onToggleTheme={() => setTheme(isDark ? "light" : "dark")} />

        <main className="mx-auto w-full min-w-0 max-w-5xl flex-1 px-3 pb-16 pt-4 sm:px-6 lg:px-8">
          {showIntro && <IntroBanner onDismiss={() => setShowIntro(false)} />}

          {/* Page header */}
          <div className="mb-5 flex flex-col gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                <ShieldCheck size={13} /> Release decision room
              </span>
              <h1 className="mt-2 text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">Release readiness</h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">SAP PM Mobile Automation · filtered to the scope below</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select className="min-w-0 flex-shrink-0 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 py-2 pl-3 pr-1 text-xs font-bold text-slate-900 dark:text-slate-100">
                <option>All releases</option>
                <option>2026.8.1</option>
              </select>
              <select className="min-w-0 flex-shrink-0 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 py-2 pl-3 pr-3 text-xs font-bold text-slate-900 dark:text-slate-100">
                <option>All sprints</option>
                <option>Sprint 3</option>
              </select>

              <button className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800">
                <Target size={14} strokeWidth={1.8} /> Review gaps
              </button>
              <button className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800">
                <Activity size={14} strokeWidth={1.8} /> Execution evidence
              </button>
              <button className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800">
                <Bug size={14} strokeWidth={1.8} /> Open Bugs
              </button>
            </div>
          </div>

          <HeroScore />

          <div className="mb-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {METRIC_TILES.map((tile) => (
              <MetricTile key={tile.title} tile={tile} />
            ))}
          </div>

          <div className="mb-3">
            <div className="text-base font-extrabold text-slate-900 dark:text-slate-100">Release control center</div>
            <div className="text-xs text-slate-400 dark:text-slate-500">94 records loaded for this scope</div>
          </div>

          <div className="overflow-hidden rounded-t-3xl bg-white dark:bg-slate-900 p-1.5">
            <div className="flex flex-col gap-1 sm:flex-row">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 rounded-2xl px-4 py-2.5 text-left transition-colors ${
                    activeTab === tab.key ? "bg-slate-100 dark:bg-slate-800" : "hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <div className={`text-sm font-bold ${activeTab === tab.key ? "text-slate-900 dark:text-slate-100" : "text-slate-500 dark:text-slate-400"}`}>
                    {tab.title}
                  </div>
                  <div className="text-[11px] text-slate-400 dark:text-slate-500">{tab.subtitle}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-b-3xl border border-t-0 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-lg shadow-slate-200/50 dark:shadow-black/30 sm:p-6">
            {activeTab === "brief" && <BriefPanel />}
            {activeTab === "trace" && <TracePanel />}
            {activeTab === "exec" && <ExecPanel />}
          </div>

          <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-lg shadow-slate-200/50 dark:shadow-black/30 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                Provisional delivery evidence
              </div>
              <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                10 stories · 84 tests · 10 runs · 3 open bugs
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400">
              Review scope, permissions & sources <ArrowRight size={12} />
            </span>
          </div>
        </main>
      </div>
    </div>
  </div>
  );
}