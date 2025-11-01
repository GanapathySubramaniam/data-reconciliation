import ApiKeyInput from '@/components/ApiKeyInput';

interface SettingsProps {
  onApiKeySave?: (apiKey: string) => void;
  initialApiKey?: string;
}

export default function Settings({ onApiKeySave, initialApiKey }: SettingsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="p-8 max-w-4xl">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Settings & Configuration
          </h1>
          <p className="text-muted-foreground text-lg">
            Configure your ReconOS application and integrations
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-4">AI Integration</h2>
            <ApiKeyInput
              onSave={(key) => {
                onApiKeySave?.(key);
                console.log('API key saved');
              }}
              initialValue={initialApiKey}
            />
          </div>

          <div className="p-6 border rounded-lg bg-card shadow-sm">
            <h3 className="font-semibold mb-2">About ReconOS</h3>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>
                <strong>Version:</strong> 1.0.0 Enterprise Edition
              </p>
              <p>
                <strong>AI Model:</strong> Google Gemini 2.5 Flash Preview
              </p>
              <p>
                <strong>Platform:</strong> Cloud-based reconciliation engine
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
