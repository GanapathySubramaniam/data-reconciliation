import Logo from '../Logo';

export default function LogoExample() {
  return (
    <div className="flex gap-8 items-center p-8 bg-background">
      <Logo className="w-16 h-16" />
      <Logo className="w-12 h-12" />
      <Logo className="w-8 h-8" />
    </div>
  );
}
