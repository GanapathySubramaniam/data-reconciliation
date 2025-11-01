export default function Logo({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      data-testid="logo-svg"
    >
      <rect width="64" height="64" rx="12" fill="hsl(var(--primary))" />
      <path
        d="M18 20h16c4.4 0 8 3.6 8 8 0 2.8-1.4 5.2-3.6 6.6L45 44h-7.2l-5.6-8H25v8h-7V20zm7 6v8h9c1.7 0 3-1.3 3-3s-1.3-3-3-3h-9z"
        fill="white"
      />
      <path
        d="M20 48h4v4h-4v-4zm8 0h4v4h-4v-4zm8 0h4v4h-4v-4z"
        fill="hsl(var(--primary-foreground))"
        opacity="0.6"
      />
    </svg>
  );
}
