import { useState } from 'react';
import MetricCard from '@/components/MetricCard';
import DataTable from '@/components/DataTable';
import SlideOutPanel from '@/components/SlideOutPanel';
import TabsPanel from '@/components/TabsPanel';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { Button } from '@/components/ui/button';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Input } from '@/components/ui/input';

interface Break {
  id: string;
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

interface DashboardProps {
  //todo: remove mock functionality
  breaks?: Break[];
  totalKeys?: number;
  netDiff?: number;
  onBreakSelect?: (breakItem: Break) => void;
}

export default function Dashboard({ breaks = [], totalKeys = 0, netDiff = 0, onBreakSelect }: DashboardProps) {
  const [selectedBreak, setSelectedBreak] = useState<Break | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    //todo: remove mock functionality - simulate AI analysis with markdown
    setTimeout(() => {
      const analysis = `# Financial Reconciliation Analysis

## Break Summary
**Reason Code:** ${selectedBreak?.reason_code}  
**Confidence Level:** ${((selectedBreak?.confidence || 0) * 100).toFixed(0)}%

---

## Root Cause Analysis

${selectedBreak?.reason_message}

### Key Findings

- **Effective Date:** ${selectedBreak?.effective_date}
- **Account/Product:** ${selectedBreak?.account} / ${selectedBreak?.product}
- **Currency:** ${selectedBreak?.currency}
- **Sub-ledger Amount:** $${(selectedBreak?.sub_amount ?? 0).toFixed(2)}
- **General Ledger Amount:** $${(selectedBreak?.gl_amount ?? 0).toFixed(2)}
- **Variance:** ${(selectedBreak?.diff ?? 0) > 0 ? '+' : ''}$${(selectedBreak?.diff ?? 0).toFixed(2)}

### Evidence Details

\`\`\`json
${JSON.stringify(selectedBreak?.evidence, null, 2)}
\`\`\`

---

## Recommended Actions

> **Next Steps:** ${selectedBreak?.next_action}

### Implementation Plan

1. **Immediate Review**
   - Verify source documentation for the transaction
   - Cross-reference with upstream systems
   
2. **Resolution**
   - ${selectedBreak?.reason_code === 'TIMING' ? 'Monitor for auto-resolution in next cycle' : 'Prepare correcting journal entry'}
   - Document findings in audit trail
   
3. **Prevention**
   - Update reconciliation controls if systemic
   - Schedule follow-up review in 5 business days

---

## Risk Assessment

| Factor | Level | Notes |
|--------|-------|-------|
| Financial Impact | ${Math.abs(selectedBreak?.diff || 0) > 100 ? '**High**' : 'Low'} | Based on variance amount |
| Recurrence Risk | ${(selectedBreak?.confidence ?? 0) > 0.8 ? 'Low' : 'Medium'} | Pattern analysis confidence |
| Urgency | ${selectedBreak?.reason_code === 'UNEXPLAINED' ? '**High**' : 'Standard'} | Categorization-based |

---

**Analysis Generated:** ${new Date().toLocaleString()}  
**AI Model:** Gemini 2.5 Flash Preview`;
      
      setAiAnalysis(analysis);
      setIsAnalyzing(false);
    }, 2000);
  };

  const filteredBreaks = breaks.filter(b =>
    searchQuery === '' ||
    b.account.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.reason_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.effective_date.includes(searchQuery)
  );

  const columns = [
    { key: 'effective_date', header: 'Date', width: '120px' },
    { key: 'account', header: 'Account', width: '100px' },
    { key: 'product', header: 'Product', width: '100px' },
    { 
      key: 'currency', 
      header: 'Currency', 
      align: 'center' as const,
      width: '80px',
      render: (row: Break) => (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted">
          {row.currency}
        </span>
      )
    },
    { 
      key: 'sub_amount', 
      header: 'Sub Amount', 
      align: 'right' as const,
      width: '120px',
      render: (row: Break) => (
        <span className="text-muted-foreground">${row.sub_amount.toFixed(2)}</span>
      )
    },
    { 
      key: 'gl_amount', 
      header: 'GL Amount', 
      align: 'right' as const,
      width: '120px',
      render: (row: Break) => (
        <span className="text-muted-foreground">${row.gl_amount.toFixed(2)}</span>
      )
    },
    {
      key: 'diff',
      header: 'Variance',
      align: 'right' as const,
      width: '120px',
      render: (row: Break) => (
        <span className={`font-semibold ${row.diff > 0 ? 'text-emerald-600 dark:text-emerald-400' : row.diff < 0 ? 'text-red-600 dark:text-red-400' : 'text-muted-foreground'}`}>
          {row.diff > 0 ? '+' : ''}{row.diff === 0 ? '—' : `$${row.diff.toFixed(2)}`}
        </span>
      ),
    },
    {
      key: 'reason_code',
      header: 'Classification',
      width: '140px',
      render: (row: Break) => {
        const colors: Record<string, string> = {
          TIMING: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
          SHORT_GL: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
          DUP_GL: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
          FX_ROUND: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
          MAPPING: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
          MISSING_GL: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
          UNEXPLAINED: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300',
        };
        return (
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${colors[row.reason_code] || 'bg-primary/10 text-primary'}`}>
            {row.reason_code}
          </span>
        );
      },
    },
  ];

  const tabs = [
    {
      id: 'ai',
      label: 'AI Analysis',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      content: (
        <div className="px-6 py-6 space-y-6">
          {!aiAnalysis ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">AI-Powered Analysis</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-md">
                Get intelligent insights about this reconciliation break with root cause analysis and recommended actions
              </p>
              <Button onClick={handleAnalyze} disabled={isAnalyzing} size="lg" data-testid="button-get-analysis">
                {isAnalyzing ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Generate Analysis
                  </>
                )}
              </Button>
            </div>
          ) : isAnalyzing ? (
            <LoadingSpinner size="lg" text="Analyzing break with AI..." />
          ) : (
            <div>
              <MarkdownRenderer content={aiAnalysis} />
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'data',
      label: 'Evidence',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      content: (
        <div className="px-6 py-6 space-y-4">
          <div>
            <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">Supporting Evidence</h4>
            <pre className="text-xs bg-muted p-4 rounded-lg overflow-auto border font-mono leading-relaxed">
              {JSON.stringify(selectedBreak?.evidence, null, 2)}
            </pre>
          </div>
        </div>
      ),
    },
    {
      id: 'details',
      label: 'Details',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      content: (
        <div className="px-6 py-6">
          <div className="space-y-3">
            {selectedBreak && Object.entries(selectedBreak).map(([key, value]) => {
              if (key === 'evidence') return null;
              return (
                <div key={key} className="flex justify-between items-start py-3 border-b border-border last:border-0">
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide w-1/3">
                    {key.replace(/_/g, ' ')}
                  </span>
                  <span className="font-mono text-sm text-right flex-1">
                    {typeof value === 'number' ? value.toFixed(2) : String(value)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Reconciliation Dashboard
          </h1>
          <p className="text-muted-foreground">
            Real-time overview of breaks and reconciliation status
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <MetricCard
            label="Total Reconciliation Keys"
            value={totalKeys.toLocaleString()}
            subtitle="Period grain level"
            icon={
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            }
            testId="metric-total-keys"
          />
          <MetricCard
            label="Outstanding Breaks"
            value={breaks.length.toLocaleString()}
            subtitle="Requiring attention"
            icon={
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            }
            testId="metric-breaks"
          />
          <MetricCard
            label="Net Position (Sub−GL)"
            value={`$${Math.abs(netDiff).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            subtitle={netDiff > 0 ? 'Sub exceeds GL' : netDiff < 0 ? 'GL exceeds Sub' : 'Balanced'}
            icon={
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            testId="metric-net-diff"
          />
        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex items-center gap-4">
          <div className="flex-1 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <Input
              placeholder="Search by account, product, date, or reason code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-breaks"
            />
          </div>
          <div className="text-sm text-muted-foreground">
            {filteredBreaks.length} of {breaks.length} breaks
          </div>
        </div>

        {/* Breaks Table */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Break Details</h2>
          </div>
          <DataTable
            columns={columns}
            data={filteredBreaks}
            onRowClick={(row) => {
              setSelectedBreak(row);
              setAiAnalysis('');
              onBreakSelect?.(row);
            }}
            selectedIndex={filteredBreaks.findIndex(b => b.id === selectedBreak?.id)}
            testId="breaks-table"
          />
        </div>

        {/* Slide-out Panel */}
        <SlideOutPanel
          isOpen={!!selectedBreak}
          onClose={() => {
            setSelectedBreak(null);
            setAiAnalysis('');
          }}
          title="Break Analysis"
          width="lg"
          testId="break-details-panel"
        >
          {selectedBreak && (
            <div>
              <div className="px-6 py-5 border-b bg-gradient-to-r from-muted/30 to-muted/10">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold">
                      {selectedBreak.effective_date}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Account {selectedBreak.account} · Product {selectedBreak.product} · {selectedBreak.currency}
                    </p>
                  </div>
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${
                    selectedBreak.reason_code === 'TIMING' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' :
                    selectedBreak.reason_code === 'SHORT_GL' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300' :
                    selectedBreak.reason_code === 'DUP_GL' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' :
                    'bg-primary/10 text-primary'
                  }`}>
                    {selectedBreak.reason_code}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-3 border-t border-border/50">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Sub Amount</p>
                    <p className="text-lg font-mono font-semibold">${selectedBreak.sub_amount.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">GL Amount</p>
                    <p className="text-lg font-mono font-semibold">${selectedBreak.gl_amount.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Variance</p>
                    <p className={`text-lg font-mono font-semibold ${selectedBreak.diff > 0 ? 'text-emerald-600 dark:text-emerald-400' : selectedBreak.diff < 0 ? 'text-red-600 dark:text-red-400' : ''}`}>
                      {selectedBreak.diff > 0 ? '+' : ''}${selectedBreak.diff.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
              <TabsPanel tabs={tabs} testId="break-tabs" />
            </div>
          )}
        </SlideOutPanel>
      </div>
    </div>
  );
}
