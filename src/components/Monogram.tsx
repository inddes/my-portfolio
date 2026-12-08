interface MonogramProps {
  className?: string;
  size?: number;
}

export function Monogram({ className = '', size = 32 }: MonogramProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="1" y="1" width="38" height="38" rx="11" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
      <text x="20" y="26" textAnchor="middle" fill="currentColor" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="700" letterSpacing="-0.8">ID</text>
      <circle cx="33" cy="7" r="2.5" className="fill-blue-600 dark:fill-blue-400" />
    </svg>
  );
}
