import MetricCard from '../MetricCard';

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-3 gap-4 p-8 bg-background">
      <MetricCard
        label="Total Keys"
        value="1,247"
        testId="metric-total"
      />
      <MetricCard
        label="Breaks"
        value="127"
        trend={{ value: 12.5, isPositive: false }}
        testId="metric-breaks"
      />
      <MetricCard
        label="Net Difference"
        value="$42,350.50"
        testId="metric-diff"
      />
    </div>
  );
}
