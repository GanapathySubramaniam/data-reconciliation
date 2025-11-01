import { Card } from "@/components/ui/card";

interface KanbanCardProps {
  id: string;
  title: string;
  subtitle: string;
  metadata: Array<{ label: string; value: string }>;
  badge?: string;
  onClick?: () => void;
  onDragStart?: (e: React.DragEvent) => void;
  onDragEnd?: (e: React.DragEvent) => void;
  testId?: string;
}

export default function KanbanCard({
  id,
  title,
  subtitle,
  metadata,
  badge,
  onClick,
  onDragStart,
  onDragEnd,
  testId
}: KanbanCardProps) {
  return (
    <Card
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onClick}
      className="p-4 cursor-pointer hover:shadow-md transition-all active:opacity-50"
      data-testid={testId}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h4 className="text-sm font-semibold mb-1" data-testid={`${testId}-title`}>{title}</h4>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
        {badge && (
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {metadata.map((item, idx) => (
          <div key={idx} className="text-xs">
            <span className="text-muted-foreground">{item.label}: </span>
            <span className="font-mono font-medium">{item.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
