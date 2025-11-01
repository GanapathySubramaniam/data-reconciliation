import { useState } from 'react';
import FileUploader from '@/components/FileUploader';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';

interface TriageUploadProps {
  onRunReconciliation?: (data: {
    glFile: File;
    subFile: File;
    timingDays: number;
    amountTolerance: number;
    selectedKeys: string[];
  }) => void;
}

export default function TriageUpload({ onRunReconciliation }: TriageUploadProps) {
  const [glFile, setGlFile] = useState<File | null>(null);
  const [subFile, setSubFile] = useState<File | null>(null);
  const [timingDays, setTimingDays] = useState(2);
  const [amountTolerance, setAmountTolerance] = useState(0.01);
  
  //todo: remove mock functionality
  const availableKeys = ['effective_date', 'account', 'product', 'business_entity', 'customer_group', 'currency'];
  const [selectedKeys, setSelectedKeys] = useState(availableKeys);

  const handleRun = () => {
    if (glFile && subFile) {
      onRunReconciliation?.({
        glFile,
        subFile,
        timingDays,
        amountTolerance,
        selectedKeys,
      });
      console.log('Running reconciliation with:', { glFile, subFile, timingDays, amountTolerance, selectedKeys });
    }
  };

  const canRun = glFile && subFile && selectedKeys.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-5xl mx-auto py-12 px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Upload & Configure
          </h1>
          <p className="text-muted-foreground text-lg">
            Upload your GL and Sub-system CSV files and configure reconciliation parameters
          </p>
        </div>

        <div className="space-y-8">
          {/* File Uploads */}
          <Card className="p-8 border shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold text-lg">1</span>
              </div>
              <div>
                <h2 className="text-xl font-semibold">Upload CSV Files</h2>
                <p className="text-sm text-muted-foreground">Select your GL and Sub-ledger data files</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <FileUploader
                label="General Ledger (GL)"
                onFileSelect={setGlFile}
                testId="upload-gl"
              />
              <FileUploader
                label="Sub-ledger System"
                onFileSelect={setSubFile}
                testId="upload-sub"
              />
            </div>
          </Card>

          {/* Parameters */}
          <Card className="p-8 border shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold text-lg">2</span>
              </div>
              <div>
                <h2 className="text-xl font-semibold">Reconciliation Parameters</h2>
                <p className="text-sm text-muted-foreground">Fine-tune matching tolerance and criteria</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold mb-3 block">Timing Window: ±{timingDays} days</label>
                  <Slider
                    value={[timingDays]}
                    onValueChange={([val]) => setTimingDays(val)}
                    min={0}
                    max={7}
                    step={1}
                    className="mb-2"
                    data-testid="slider-timing-days"
                  />
                  <p className="text-xs text-muted-foreground">
                    Search for timing matches within this date range
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold mb-2 block">Amount Tolerance</label>
                  <Input
                    type="number"
                    value={amountTolerance}
                    onChange={(e) => setAmountTolerance(Number(e.target.value))}
                    step={0.001}
                    min={0}
                    max={1}
                    className="font-mono"
                    data-testid="input-amount-tolerance"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    FX/rounding differences below this threshold are ignored
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Reconciliation Keys */}
          <Card className="p-8 border shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold text-lg">3</span>
              </div>
              <div>
                <h2 className="text-xl font-semibold">Reconciliation Keys</h2>
                <p className="text-sm text-muted-foreground">
                  Select dimensions to group transactions for matching
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {availableKeys.map((key) => (
                <div
                  key={key}
                  className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/30 transition-colors"
                >
                  <Checkbox
                    id={`key-${key}`}
                    checked={selectedKeys.includes(key)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedKeys([...selectedKeys, key]);
                      } else {
                        setSelectedKeys(selectedKeys.filter(k => k !== key));
                      }
                    }}
                    data-testid={`checkbox-key-${key}`}
                  />
                  <label
                    htmlFor={`key-${key}`}
                    className="text-sm font-medium leading-none cursor-pointer flex-1"
                  >
                    {key.replace(/_/g, ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </label>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-muted/30 rounded-lg border border-border/50">
              <p className="text-xs text-muted-foreground">
                <strong>{selectedKeys.length} keys selected.</strong> These dimensions will be used to aggregate and match GL and Sub-ledger transactions.
              </p>
            </div>
          </Card>

          {/* Run Button */}
          <div className="flex items-center justify-between p-6 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg border border-primary/20">
            <div>
              <h3 className="font-semibold mb-1">Ready to reconcile?</h3>
              <p className="text-sm text-muted-foreground">
                {canRun 
                  ? 'All requirements met. Click to start the reconciliation process.' 
                  : 'Please upload both CSV files and select at least one key to continue.'}
              </p>
            </div>
            <Button
              onClick={handleRun}
              disabled={!canRun}
              size="lg"
              className="px-8"
              data-testid="button-run-reconciliation"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              Run Reconciliation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
