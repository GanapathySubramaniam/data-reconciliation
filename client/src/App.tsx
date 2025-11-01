import { useState } from 'react';
import { Switch, Route, useLocation, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Logo from "@/components/Logo";
import TriageUpload from "@/pages/TriageUpload";
import Dashboard from "@/pages/Dashboard";
import Kanban from "@/pages/Kanban";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

//todo: remove mock functionality - these are placeholder breaks for demonstration
type BreakStatus = 'todo' | 'in_progress' | 'done';

interface BreakItem {
  id: string;
  status: BreakStatus;
  effective_date: string;
  account: string;
  product: string;
  business_entity: string;
  customer_group: string;
  currency: string;
  sub_amount: number;
  gl_amount: number;
  diff: number;
  reason_code: string;
  reason_message: string;
  confidence: number;
  next_action: string;
  evidence: any;
}

const mockBreaks: BreakItem[] = [
  {
    id: '1',
    status: 'todo',
    effective_date: '2025-06-07',
    account: '1001',
    product: '20005',
    business_entity: 'BE001',
    customer_group: 'CG0001',
    currency: 'USD',
    sub_amount: 90.00,
    gl_amount: 90.00,
    diff: 0.00,
    reason_code: 'TIMING',
    reason_message: 'Subsystem posted 90.00 USD on 2025-06-07; matching 90.00 appears in GL on nearby date(s). Likely cut-off timing.',
    confidence: 0.95,
    next_action: 'Monitor or accrue per policy',
    evidence: { match_dates: ['2025-06-07'], window_days: 2 },
  },
  {
    id: '2',
    status: 'todo',
    effective_date: '2025-06-09',
    account: '1001',
    product: '20005',
    business_entity: 'BE001',
    customer_group: 'CG0001',
    currency: 'USD',
    sub_amount: 50.00,
    gl_amount: 40.00,
    diff: 10.00,
    reason_code: 'SHORT_GL',
    reason_message: 'GL short vs Sub: Sub 50.00 vs GL 40.00 (remainder 10.00).',
    confidence: 0.75,
    next_action: 'Investigate missing GL lines; post remainder if valid',
    evidence: { remainder: 10.00 },
  },
  {
    id: '3',
    status: 'in_progress',
    effective_date: '2025-06-10',
    account: '1001',
    product: '20005',
    business_entity: 'BE001',
    customer_group: 'CG0001',
    currency: 'USD',
    sub_amount: 40.00,
    gl_amount: 80.00,
    diff: -40.00,
    reason_code: 'DUP_GL',
    reason_message: 'GL 80.00 exceeds Sub 40.00 (~2×). Possible duplicate/over-post in GL.',
    confidence: 0.85,
    next_action: 'Investigate GL batch for duplicates; correct if confirmed',
    evidence: { ratio: 2.0, multiple: 2, excess: 40.00 },
  },
];

function Sidebar() {
  const [location] = useLocation();
  
  const navItems = [
    {
      path: '/',
      label: 'Upload',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      ),
    },
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      path: '/kanban',
      label: 'Kanban',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
        </svg>
      ),
    },
    {
      path: '/settings',
      label: 'Settings',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  return (
    <aside className="w-72 bg-sidebar border-r border-sidebar-border h-screen flex flex-col shadow-sm">
      <div className="h-20 flex items-center gap-3 px-6 border-b border-sidebar-border">
        <Logo className="w-12 h-12" />
        <div>
          <h1 className="text-xl font-bold text-sidebar-foreground">ReconOS</h1>
          <p className="text-xs text-muted-foreground">Enterprise Edition</p>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1.5">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-3">
          Navigation
        </div>
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <a
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                }`}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                <span className={isActive ? 'text-primary' : ''}>{item.icon}</span>
                {item.label}
              </a>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white font-semibold text-sm">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">John Doe</p>
            <p className="text-xs text-muted-foreground truncate">Reconciliation Analyst</p>
          </div>
        </div>
        <div className="text-xs text-muted-foreground">
          <p>© 2025 ReconOS Platform</p>
        </div>
      </div>
    </aside>
  );
}

function Router() {
  const [breaks, setBreaks] = useState(mockBreaks);
  const [apiKey, setApiKey] = useState('');

  return (
    <Switch>
      <Route path="/">
        <TriageUpload
          onRunReconciliation={(data) => {
            console.log('Reconciliation started:', data);
            // In real app, this would process the files and generate breaks
          }}
        />
      </Route>
      <Route path="/dashboard">
        <Dashboard
          breaks={breaks}
          totalKeys={13}
          netDiff={-30.00}
        />
      </Route>
      <Route path="/kanban">
        <Kanban
          breaks={breaks}
          onStatusChange={(id, status) => {
            setBreaks(breaks.map(b => b.id === id ? { ...b, status } : b));
          }}
        />
      </Route>
      <Route path="/settings">
        <Settings
          onApiKeySave={setApiKey}
          initialApiKey={apiKey}
        />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex h-screen bg-background overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
