import EmptyState from '../EmptyState';

export default function EmptyStateExample() {
  return (
    <div className="p-8 bg-background">
      <EmptyState
        icon={
          <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
        title="No breaks found"
        description="All accounts are reconciled! Upload new files to start a new reconciliation process."
        actionLabel="Upload Files"
        onAction={() => console.log('Upload clicked')}
        testId="empty-breaks"
      />
    </div>
  );
}
