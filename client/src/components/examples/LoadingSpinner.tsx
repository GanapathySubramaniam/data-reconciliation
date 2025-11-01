import LoadingSpinner from '../LoadingSpinner';

export default function LoadingSpinnerExample() {
  return (
    <div className="flex gap-12 items-center p-8 bg-background">
      <LoadingSpinner size="sm" />
      <LoadingSpinner size="md" text="Loading data..." />
      <LoadingSpinner size="lg" text="Processing reconciliation..." />
    </div>
  );
}
