import FileUploader from '../FileUploader';

export default function FileUploaderExample() {
  return (
    <div className="grid grid-cols-2 gap-6 p-8 bg-background max-w-4xl">
      <FileUploader
        label="GL CSV"
        onFileSelect={(file) => console.log('GL file:', file)}
        testId="upload-gl"
      />
      <FileUploader
        label="Sub-system CSV"
        onFileSelect={(file) => console.log('Sub file:', file)}
        testId="upload-sub"
      />
    </div>
  );
}
