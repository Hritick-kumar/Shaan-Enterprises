export default function ApplianceLogo({ id, className = 'w-10 h-10' }) {
  switch (id) {
    case 'ac':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="10" width="40" height="18" rx="3" fill="#EBF0F7" stroke="#183153" strokeWidth="2" />
          <line x1="9" y1="22" x2="39" y2="22" stroke="#183153" strokeWidth="2" strokeLinecap="round" />
          <circle cx="37" cy="15" r="2" fill="#C2512D" />
          <path d="M14 33C14 36 12 37 12 40" stroke="#183153" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 33C24 36 22 37 22 40" stroke="#C2512D" strokeWidth="2" strokeLinecap="round" />
          <path d="M34 33C34 36 32 37 32 40" stroke="#183153" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'refrigerator':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="5" width="24" height="38" rx="3" fill="#EBF0F7" stroke="#183153" strokeWidth="2" />
          <line x1="12" y1="19" x2="36" y2="19" stroke="#183153" strokeWidth="2" />
          <line x1="17" y1="10" x2="17" y2="15" stroke="#C2512D" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="17" y1="24" x2="17" y2="33" stroke="#C2512D" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="16" y1="43" x2="16" y2="45" stroke="#183153" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="43" x2="32" y2="45" stroke="#183153" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'washing-machine':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="6" width="32" height="36" rx="3" fill="#EBF0F7" stroke="#183153" strokeWidth="2" />
          <line x1="8" y1="14" x2="40" y2="14" stroke="#183153" strokeWidth="2" />
          <circle cx="14" cy="10" r="1.5" fill="#C2512D" />
          <circle cx="19" cy="10" r="1.5" fill="#183153" />
          <rect x="29" y="9" width="6" height="2" rx="1" fill="#183153" />
          <circle cx="24" cy="28" r="9" fill="#FFFFFF" stroke="#183153" strokeWidth="2" />
          <path d="M19 28C21 25 23 31 29 27" stroke="#C2512D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'microwave':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="11" width="38" height="26" rx="3" fill="#EBF0F7" stroke="#183153" strokeWidth="2" />
          <rect x="9" y="16" width="22" height="16" rx="1.5" fill="#FFFFFF" stroke="#183153" strokeWidth="1.8" />
          <path d="M16 21C16 23 18 24 18 26" stroke="#C2512D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M22 21C22 23 24 24 24 26" stroke="#C2512D" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="37" cy="19" r="2" fill="#C2512D" />
          <line x1="35" y1="25" x2="39" y2="25" stroke="#183153" strokeWidth="2" strokeLinecap="round" />
          <line x1="35" y1="29" x2="39" y2="29" stroke="#183153" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'led-tv':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="9" width="38" height="24" rx="2.5" fill="#183153" stroke="#183153" strokeWidth="2" />
          <rect x="8" y="12" width="32" height="18" rx="1" fill="#EBF0F7" />
          <line x1="13" y1="25" x2="21" y2="17" stroke="#C2512D" strokeWidth="2" strokeLinecap="round" />
          <line x1="19" y1="25" x2="25" y2="19" stroke="#183153" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="24" y1="33" x2="24" y2="39" stroke="#183153" strokeWidth="2.5" />
          <line x1="15" y1="39" x2="33" y2="39" stroke="#183153" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'water-purifier':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="11" y="6" width="26" height="30" rx="3" fill="#EBF0F7" stroke="#183153" strokeWidth="2" />
          <rect x="15" y="10" width="18" height="12" rx="1.5" fill="#FFFFFF" stroke="#183153" strokeWidth="1.5" />
          <path d="M24 13C24 13 21 17 21 18.8C21 20.5 22.3 21.5 24 21.5C25.7 21.5 27 20.5 27 18.8C27 17 24 13 24 13Z" fill="#C2512D" />
          <path d="M24 36V40H28" stroke="#183153" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="14" y1="42" x2="34" y2="42" stroke="#183153" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'geyser':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="13" y="6" width="22" height="30" rx="6" fill="#EBF0F7" stroke="#183153" strokeWidth="2" />
          <circle cx="24" cy="22" r="4.5" fill="#FFFFFF" stroke="#183153" strokeWidth="1.8" />
          <line x1="24" y1="22" x2="26.5" y2="20" stroke="#C2512D" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="12" r="1.5" fill="#C2512D" />
          <line x1="19" y1="36" x2="19" y2="43" stroke="#183153" strokeWidth="2" strokeLinecap="round" />
          <line x1="29" y1="36" x2="29" y2="43" stroke="#C2512D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'air-cooler':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="7" width="28" height="34" rx="3" fill="#EBF0F7" stroke="#183153" strokeWidth="2" />
          <circle cx="24" cy="20" r="8" fill="#FFFFFF" stroke="#183153" strokeWidth="1.8" />
          <circle cx="24" cy="20" r="2" fill="#C2512D" />
          <path d="M24 12V18M24 22V28M16 20H22M26 20H32" stroke="#183153" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="15" y1="34" x2="33" y2="34" stroke="#C2512D" strokeWidth="2" strokeLinecap="round" />
          <line x1="15" y1="37" x2="33" y2="37" stroke="#183153" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'electric-chimney':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="6" width="12" height="14" fill="#EBF0F7" stroke="#183153" strokeWidth="2" />
          <path d="M18 20L6 32H42L30 20H18Z" fill="#EBF0F7" stroke="#183153" strokeWidth="2" strokeLinejoin="round" />
          <line x1="11" y1="35" x2="37" y2="35" stroke="#C2512D" strokeWidth="2" strokeLinecap="round" />
          <path d="M17 42C17 40 19 39 19 38" stroke="#183153" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M24 42C24 40 26 39 26 38" stroke="#C2512D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M31 42C31 40 33 39 33 38" stroke="#183153" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="4" fill="#EBF0F7" stroke="#183153" strokeWidth="2" />
          <path d="M26 14L19 25H25L22 34L30 22H24L26 14Z" fill="#C2512D" stroke="#C2512D" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
  }
}
