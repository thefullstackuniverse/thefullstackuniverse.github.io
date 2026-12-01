interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 32, className }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="12" fill="#111114" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="10.5" stroke="#24242B" strokeWidth="3" />
      <path d="M17 18H47V25H25.5V30.5H41V37.5H25.5V46H17V18Z" fill="#F4F4F6" />
      <rect x="39" y="38" width="9" height="8" fill="#FF5C00" />
    </svg>
  );
}
