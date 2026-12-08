export default function BrandLogo({ className = 'w-10 h-10', variant = 'navy' }) {
  const outerFill = variant === 'copper' ? '#B94722' : '#162B49';
  const innerAccent = variant === 'copper' ? '#162B49' : '#C8522B';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="Shaan Enterprises Logo"
    >
      {/* Precision Octagonal Crest */}
      <path
        d="M20 4H44L60 20V44L44 60H20L4 44V20L20 4Z"
        fill={outerFill}
      />
      {/* Crisp Inner Hairline Border */}
      <path
        d="M21.5 7.5H42.5L56.5 21.5V42.5L42.5 56.5H21.5L7.5 42.5V21.5L21.5 7.5Z"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1.4"
      />

      {/* Stylized Home Roof Arch */}
      <path
        d="M17 29.5L32 16.5L47 29.5"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Precision Wrench & 'S' Craft Mark */}
      <path
        d="M23 33.5C23 29.5 26.5 27.5 32 27.5C36.8 27.5 39.5 29.5 39.5 32.5C39.5 35.5 36.2 36.8 32 37.5C27.5 38.2 24.5 39.5 24.5 42.8C24.5 46 27.8 48 32.5 48C37.2 48 40.5 46 41 42.5"
        stroke="#FFFFFF"
        strokeWidth="3.4"
        strokeLinecap="round"
      />

      {/* Copper Precision Dial / Indicator */}
      <circle cx="32" cy="16.5" r="3.6" fill={innerAccent} stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="44.5" cy="44" r="2.6" fill={innerAccent} />
    </svg>
  );
}
