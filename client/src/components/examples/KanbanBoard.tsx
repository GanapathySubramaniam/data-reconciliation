import { useState } from 'react';
import KanbanBoard from '../KanbanBoard';

//todo: remove mock functionality
const mockItems = [
  { id: '1', status: 'todo' as const, date: '2025-06-07', account: '1001', diff: 0, reason: 'TIMING' },
  { id: '2', status: 'todo' as const, date: '2025-06-09', account: '1001', diff: 10, reason: 'SHORT_GL' },
  { id: '3', status: 'in_progress' as const, date: '2025-06-10', account: '1001', diff: -40, reason: 'DUP_GL' },
  { id: '4', status: 'done' as const, date: '2025-06-11', account: '1001', diff: 0, reason: 'FX_ROUND' },
];

export default function KanbanBoardExample() {
  const [items, setItems] = useState(mockItems);

  return (
    <div className="p-8 bg-background">
      <KanbanBoard
        items={items}
        onStatusChange={(id, newStatus) => {
          setItems(items.map(item =>
            item.id === id ? { ...item, status: newStatus } : item
          ));
          console.log('Status changed:', id, newStatus);
        }}
        onItemClick={(item) => console.log('Item clicked:', item)}
        renderCard={(item) => ({
          title: item.date,
          subtitle: `Account ${item.account}`,
          metadata: [
            { label: 'Diff', value: `$${item.diff.toFixed(2)}` },
          ],
          badge: item.reason,
        })}
        testId="example-kanban"
      />
    </div>
  );
}
