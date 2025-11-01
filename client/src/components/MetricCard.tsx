import { Card } from "@/components/ui/card";

interface MetricCardProps {
  label: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  testId?: string;
  subtitle?: string;
}

export default function MetricCard({ label, value, trend, icon, testId, subtitle }: MetricCardProps) {
  return (
    <Card className="p-6 border shadow-sm hover:shadow-md transition-shadow" data-testid={testId}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {label}
            </span>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
            )}
          </div>
          {icon && <div className="text-muted-foreground opacity-40">{icon}</div>}
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold font-mono tracking-tight" data-testid={`${testId}-value`}>
            {value}
          </span>
          {trend && (
            <div className="flex items-center gap-1">
              <span
                className={`text-xs font-semibold ${
                  trend.isPositive ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                }`}
              >
                {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
              </span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
