import ApiKeyInput from '../ApiKeyInput';

export default function ApiKeyInputExample() {
  return (
    <div className="p-8 bg-background max-w-2xl">
      <ApiKeyInput
        onSave={(key) => console.log('API key saved:', key)}
      />
    </div>
  );
}
