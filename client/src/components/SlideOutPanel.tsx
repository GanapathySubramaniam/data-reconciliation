import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface SlideOutPanelProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  width?: 'sm' | 'md' | 'lg';
  testId?: string;
}

export default function SlideOutPanel({
  isOpen,
  onClose,
  title,
  children,
  width = 'md',
  testId = "slide-panel"
}: SlideOutPanelProps) {
  const widthClasses = {
    sm: 'w-96',
    md: 'w-[32rem]',
    lg: 'w-[48rem]',
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
        data-testid={`${testId}-overlay`}
      />
      <div
        className={`fixed right-0 top-0 bottom-0 ${widthClasses[width]} bg-background border-l shadow-2xl z-50 flex flex-col transform transition-transform`}
        data-testid={testId}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b">
          <h2 className="text-xl font-semibold" data-testid={`${testId}-title`}>{title}</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid={`${testId}-close`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </>
  );
}
