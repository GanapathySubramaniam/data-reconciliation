import { useState } from 'react';
import DataTable from '../DataTable';

//todo: remove mock functionality
const mockBreaks = [
  { date: '2025-06-07', account: '1001', product: '20005', currency: 'USD', sub: 90.00, gl: 90.00, diff: 0.00, reason: 'TIMING' },
  { date: '2025-06-09', account: '1001', product: '20005', currency: 'USD', sub: 50.00, gl: 40.00, diff: 10.00, reason: 'SHORT_GL' },
  { date: '2025-06-10', account: '1001', product: '20005', currency: 'USD', sub: 40.00, gl: 80.00, diff: -40.00, reason: 'DUP_GL' },
];

export default function DataTableExample() {
  const [selected, setSelected] = useState<number>();

  const columns = [
    { key: 'date', header: 'Date' },
    { key: 'account', header: 'Account' },
    { key: 'product', header: 'Product' },
    { key: 'currency', header: 'Currency', align: 'center' as const },
    { key: 'sub', header: 'Sub Amount', align: 'right' as const, render: (row: any) => row.sub.toFixed(2) },
    { key: 'gl', header: 'GL Amount', align: 'right' as const, render: (row: any) => row.gl.toFixed(2) },
    { key: 'diff', header: 'Difference', align: 'right' as const, render: (row: any) => (
      <span className={row.diff > 0 ? 'text-green-600' : row.diff < 0 ? 'text-red-600' : ''}>
        {row.diff > 0 ? '+' : ''}{row.diff.toFixed(2)}
      </span>
    )},
    { key: 'reason', header: 'Reason Code', render: (row: any) => (
      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary">
        {row.reason}
      </span>
    )},
  ];

  return (
    <div className="p-8 bg-background">
      <DataTable
        columns={columns}
        data={mockBreaks}
        onRowClick={(row, idx) => {
          console.log('Row clicked:', row);
          setSelected(idx);
        }}
        selectedIndex={selected}
        testId="breaks-table"
      />
    </div>
  );
}
