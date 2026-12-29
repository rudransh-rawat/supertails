interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-mint-50' : 'text-forest-900';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-2xl bg-tangerine-500/12">
        <svg
          width="28"
          height="28"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
        >
          {/* Playful curled wagging tail swoosh */}
          <path
            d="M27.5 19.5C31.5 16.5 33.5 11.5 30.8 7.8C29.4 5.9 26.8 6.4 26.6 8.3"
            stroke="#FF6B1A"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Paw pad */}
          <path
            d="M16.5 17.5C12.9 17.5 9.8 20.4 9.5 23.8C9.2 26.6 11.4 28.6 13.8 28.1C15 27.9 15.8 27.2 16.5 27.2C17.2 27.2 18 27.9 19.2 28.1C21.6 28.6 23.8 26.6 23.5 23.8C23.2 20.4 20.1 17.5 16.5 17.5Z"
            fill="#FF6B1A"
          />
          {/* Paw toes */}
          <ellipse cx="9" cy="15.8" rx="2.7" ry="3.4" transform="rotate(-22 9 15.8)" fill="#FF6B1A" />
          <ellipse cx="14.2" cy="12" rx="2.7" ry="3.6" transform="rotate(-7 14.2 12)" fill="#FF6B1A" />
          <ellipse cx="20" cy="12.2" rx="2.6" ry="3.5" transform="rotate(10 20 12.2)" fill="#FF6B1A" />
          <ellipse cx="24.5" cy="16.4" rx="2.5" ry="3.2" transform="rotate(26 24.5 16.4)" fill="#FF6B1A" />
        </svg>
      </span>
      <span className={`text-[1.35rem] font-extrabold tracking-[-0.03em] ${textColor}`}>
        Super<span className="text-tangerine-500">tails</span>
      </span>
    </span>
  );
}
