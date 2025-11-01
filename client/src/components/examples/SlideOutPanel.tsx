import { useState } from 'react';
import SlideOutPanel from '../SlideOutPanel';
import { Button } from '@/components/ui/button';

export default function SlideOutPanelExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setIsOpen(true)} data-testid="button-open-panel">
        Open Panel
      </Button>
      <SlideOutPanel
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Break Details"
        width="md"
        testId="example-panel"
      >
        <div className="p-6 space-y-4">
          <p>Panel content goes here...</p>
          <p className="text-sm text-muted-foreground">
            This is a slide-out panel that can contain any content like tabs, forms, or data displays.
          </p>
        </div>
      </SlideOutPanel>
    </div>
  );
}
