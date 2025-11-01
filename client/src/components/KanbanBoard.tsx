import { useState } from 'react';
import { Card } from "@/components/ui/card";
import KanbanCard from './KanbanCard';

interface KanbanItem {
  id: string;
  status: 'todo' | 'in_progress' | 'done';
  [key: string]: any;
}

interface KanbanBoardProps<T extends KanbanItem> {
  items: T[];
  onStatusChange: (id: string, newStatus: T['status']) => void;
  onItemClick: (item: T) => void;
  renderCard: (item: T) => {
    title: string;
    subtitle: string;
    metadata: Array<{ label: string; value: string }>;
    badge?: string;
  };
  testId?: string;
}

export default function KanbanBoard<T extends KanbanItem>({
  items,
  onStatusChange,
  onItemClick,
  renderCard,
  testId = "kanban-board"
}: KanbanBoardProps<T>) {
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const columns = [
    { id: 'todo' as const, title: 'To Do', color: 'bg-blue-500' },
    { id: 'in_progress' as const, title: 'In Progress', color: 'bg-yellow-500' },
    { id: 'done' as const, title: 'Done', color: 'bg-green-500' },
  ];

  const getItemsByStatus = (status: T['status']) =>
    items.filter((item) => item.status === status);

  return (
    <div className="grid grid-cols-3 gap-6" data-testid={testId}>
      {columns.map((column) => {
        const columnItems = getItemsByStatus(column.id);
        return (
          <div key={column.id} className="flex flex-col min-h-[500px]">
            <div className="flex items-center gap-2 mb-4">
              <div className={`w-3 h-3 rounded-full ${column.color}`} />
              <h3 className="text-sm font-semibold uppercase tracking-wide">
                {column.title}
              </h3>
              <span className="ml-auto text-sm text-muted-foreground">
                {columnItems.length}
              </span>
            </div>
            <div
              className={`flex-1 rounded-lg border-2 border-dashed p-3 space-y-3 transition-colors ${
                draggedId && column.id !== items.find(i => i.id === draggedId)?.status
                  ? 'border-primary bg-primary/5'
                  : 'border-border'
              }`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (draggedId) {
                  onStatusChange(draggedId, column.id);
                  setDraggedId(null);
                }
              }}
              data-testid={`${testId}-column-${column.id}`}
            >
              {columnItems.length === 0 ? (
                <div className="flex items-center justify-center h-32 text-sm text-muted-foreground">
                  No items
                </div>
              ) : (
                columnItems.map((item) => {
                  const cardProps = renderCard(item);
                  return (
                    <KanbanCard
                      key={item.id}
                      id={item.id}
                      {...cardProps}
                      onClick={() => onItemClick(item)}
                      onDragStart={() => setDraggedId(item.id)}
                      onDragEnd={() => setDraggedId(null)}
                      testId={`${testId}-card-${item.id}`}
                    />
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
