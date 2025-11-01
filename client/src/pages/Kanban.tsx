import { useState } from 'react';
import KanbanBoard from '@/components/KanbanBoard';
import SlideOutPanel from '@/components/SlideOutPanel';
import TabsPanel from '@/components/TabsPanel';
import { Input } from '@/components/ui/input';

interface Break {
  id: string;
  status: 'todo' | 'in_progress' | 'done';
  effective_date: string;
  account: string;
  product: string;
  currency: string;
  diff: number;
  reason_code: string;
  reason_message?: string;
  evidence?: any;
  [key: string]: any;
}

interface KanbanProps {
  //todo: remove mock functionality
  breaks?: Break[];
  onStatusChange?: (id: string, newStatus: Break['status']) => void;
}

export default function Kanban({ breaks = [], onStatusChange }: KanbanProps) {
  const [items, setItems] = useState<Break[]>(breaks);
  const [selectedBreak, setSelectedBreak] = useState<Break | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleStatusChange = (id: string, newStatus: Break['status']) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, status: newStatus } : item
    ));
    onStatusChange?.(id, newStatus);
    console.log('Status changed:', id, newStatus);
  };

  const filteredItems = items.filter(item =>
    searchQuery === '' ||
    item.account.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.reason_code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs = [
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
              if (key === 'evidence' || key === 'status') return null;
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
    {
      id: 'evidence',
      label: 'Evidence',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      content: (
        <div className="px-6 py-6">
          <pre className="text-xs bg-muted p-4 rounded-lg overflow-auto border font-mono leading-relaxed">
            {JSON.stringify(selectedBreak?.evidence, null, 2)}
          </pre>
        </div>
      ),
    },
  ];

  const statusCounts = {
    todo: filteredItems.filter(i => i.status === 'todo').length,
    in_progress: filteredItems.filter(i => i.status === 'in_progress').length,
    done: filteredItems.filter(i => i.status === 'done').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Workflow Management
          </h1>
          <p className="text-muted-foreground text-lg">
            Organize and track break resolution with drag-and-drop workflow
          </p>
        </div>

        {/* Search and Stats */}
        <div className="mb-6 flex items-center gap-4">
          <div className="flex-1 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <Input
              placeholder="Search breaks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-kanban"
            />
          </div>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-muted-foreground">To Do: {statusCounts.todo}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-muted-foreground">In Progress: {statusCounts.in_progress}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-muted-foreground">Done: {statusCounts.done}</span>
            </div>
          </div>
        </div>

        <KanbanBoard
          items={filteredItems}
          onStatusChange={handleStatusChange}
          onItemClick={setSelectedBreak}
          renderCard={(item) => ({
            title: item.effective_date,
            subtitle: `Account ${item.account} · Product ${item.product}`,
            metadata: [
              { label: 'Variance', value: `${item.diff > 0 ? '+' : ''}$${item.diff.toFixed(2)}` },
              { label: 'Currency', value: item.currency },
            ],
            badge: item.reason_code,
          })}
          testId="kanban-board"
        />

        <SlideOutPanel
          isOpen={!!selectedBreak}
          onClose={() => setSelectedBreak(null)}
          title="Break Information"
          width="md"
          testId="kanban-details-panel"
        >
          {selectedBreak && (
            <div>
              <div className="px-6 py-5 border-b bg-gradient-to-r from-muted/30 to-muted/10">
                <h3 className="text-lg font-semibold mb-1">
                  {selectedBreak.effective_date}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Account {selectedBreak.account} · Product {selectedBreak.product} · {selectedBreak.currency}
                </p>
              </div>
              <TabsPanel tabs={tabs} testId="kanban-break-tabs" />
            </div>
          )}
        </SlideOutPanel>
      </div>
    </div>
  );
}
