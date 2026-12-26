const PATHS = {
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
  arrowUp: 'M12 19V5M6 11l6-6 6 6',
  plus: 'M5 12h14M12 5v14',
  download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  mail: 'M3 5h18v14H3zM3 7l9 6 9-6',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
};

type Props = { name: keyof typeof PATHS; className?: string };

export function Icon({ name, className = 'size-5' }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
