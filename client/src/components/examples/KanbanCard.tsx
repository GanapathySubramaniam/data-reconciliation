import KanbanCard from '../KanbanCard';

export default function KanbanCardExample() {
  return (
    <div className="p-8 bg-background space-y-4 max-w-sm">
      <KanbanCard
        id="1"
        title="2025-06-07"
        subtitle="Account 1001 · Product 20005"
        metadata={[
          { label: 'Diff', value: '$90.00' },
          { label: 'Currency', value: 'USD' },
        ]}
        badge="TIMING"
        onClick={() => console.log('Card clicked')}
        testId="kanban-card-1"
      />
      <KanbanCard
        id="2"
        title="2025-06-09"
        subtitle="Account 1001 · Product 20005"
        metadata={[
          { label: 'Diff', value: '+$10.00' },
          { label: 'Currency', value: 'USD' },
        ]}
        badge="SHORT_GL"
        onClick={() => console.log('Card clicked')}
        testId="kanban-card-2"
      />
    </div>
  );
}
