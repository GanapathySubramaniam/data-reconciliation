import TabsPanel from '../TabsPanel';

export default function TabsPanelExample() {
  const tabs = [
    {
      id: 'ai',
      label: 'AI Analysis',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      content: <div className="text-sm">AI analysis content would go here...</div>,
    },
    {
      id: 'data',
      label: 'Raw Data',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      content: <div className="text-sm">Raw data tables would go here...</div>,
    },
    {
      id: 'details',
      label: 'Details',
      content: <div className="text-sm">Break details would go here...</div>,
    },
  ];

  return (
    <div className="p-8 bg-background max-w-2xl">
      <TabsPanel tabs={tabs} testId="example-tabs" />
    </div>
  );
}
