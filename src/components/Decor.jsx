// Shared decorative SVGs: hexagon, honey drip, bee, honey jar, honey dipper, bee logo.
import { useId } from 'react'

export function Hex({ size = 120, fill = 'none', stroke = '#B8650A', sw = 2, className = '', style, ...rest }) {
  return (
    <svg className={className} style={style} width={size} height={size * 1.155} viewBox="0 0 100 115.5" aria-hidden="true" {...rest}>
      <path d="M50 2 96 28.9v57.7L50 113.5 4 86.6V28.9z" fill={fill} stroke={stroke} strokeWidth={sw} />
    </svg>
  )
}

/** Honeycomb cluster for hero corners. */
export function Comb({ className = '', style, ...rest }) {
  const cells = [[0, 0], [1, 0], [0.5, 0.75], [1.5, 0.75], [0, 1.5], [1, 1.5], [2, 1.5]]
  return (
    <svg className={className} style={style} viewBox="0 0 260 240" aria-hidden="true" {...rest}>
      {cells.map(([x, y], i) => (
        <path key={i} transform={`translate(${x * 86 + 10} ${y * 100 + 10})`}
          d="M40 0 80 23v46L40 92 0 69V23z" fill={i % 3 === 0 ? 'rgba(255,248,231,.55)' : 'none'}
          stroke="rgba(184,101,10,.55)" strokeWidth="3" />
      ))}
    </svg>
  )
}

/** Honey drip edge. `fill` is the colour of the drip itself. */
export function Drip({ fill = '#F5B301', className = '', ...rest }) {
  return (
    <svg className={`drip ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" {...rest}>
      <path fill={fill} d="M0 0h1440v40c-30 0-40 8-46 30-6 22-30 22-34 0-5-25-20-30-60-30-50 0-50 60-80 60s-26-60-70-60c-36 0-38 18-44 34-6 18-28 18-30-2-3-26-26-32-70-32H860c-34 0-40 10-44 40-5 40-40 40-44 2-3-30-14-42-60-42-40 0-48 22-54 50-7 34-40 34-44-4-3-30-14-46-56-46H460c-40 0-50 20-54 44-5 28-36 28-40 0-4-28-16-44-58-44-46 0-52 30-58 62-7 38-42 38-46 0-4-40-18-62-64-62H0z" />
    </svg>
  )
}

/** Stylised flying bee. Wings flap via CSS (.wing). */
export function Bee({ className = '', style, title }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={`bee-svg ${className}`} style={style} viewBox="0 0 120 100" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'}>
      {title && <title>{title}</title>}
      <defs>
        <radialGradient id={`b${id}`} cx="40%" cy="35%"><stop offset="0" stopColor="#FFE38A" /><stop offset="1" stopColor="#E09200" /></radialGradient>
        <linearGradient id={`w${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#d9eefc" stopOpacity=".55" /></linearGradient>
      </defs>
      <ellipse className="wing wing--l" cx="50" cy="28" rx="16" ry="24" fill={`url(#w${id})`} stroke="#2B1A0E" strokeOpacity=".25" transform="rotate(-25 50 28)" />
      <ellipse className="wing wing--r" cx="68" cy="26" rx="14" ry="22" fill={`url(#w${id})`} stroke="#2B1A0E" strokeOpacity=".25" transform="rotate(20 68 26)" />
      <ellipse cx="60" cy="60" rx="34" ry="22" fill={`url(#b${id})`} />
      <path d="M48 40c-4 12-4 28 0 40M62 38c-4 14-4 30 0 44M76 42c-3 12-3 24 0 36" stroke="#2B1A0E" strokeWidth="7" fill="none" strokeLinecap="round" />
      <circle cx="96" cy="56" r="13" fill="#2B1A0E" />
      <circle cx="101" cy="52" r="3" fill="#FFFDF7" />
      <path d="M100 44c4-10 10-14 14-14M94 44c0-10 4-16 8-18" stroke="#2B1A0E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M26 60l-10 3 10 3z" fill="#2B1A0E" />
    </svg>
  )
}

/** Glass honey jar (colours are configurable per product). */
export function Jar({ honey = '#F5B301', lid = '#2B1A0E', label = 'HONEY LAB', className = '', style }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} style={style} viewBox="0 0 200 250" aria-hidden="true">
      <defs>
        <linearGradient id={`h${id}`} x1="0" x2="1"><stop offset="0" stopColor={honey} stopOpacity=".85" /><stop offset=".45" stopColor={honey} /><stop offset="1" stopColor="#8a4b06" stopOpacity=".9" /></linearGradient>
        <linearGradient id={`g${id}`} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".2" stopColor="#fff" stopOpacity=".05" /><stop offset=".85" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".3" /></linearGradient>
        <linearGradient id={`l${id}`} x1="0" x2="1"><stop offset="0" stopColor={lid} /><stop offset=".4" stopColor="#fff" stopOpacity=".25" /><stop offset=".55" stopColor={lid} /><stop offset="1" stopColor={lid} /></linearGradient>
      </defs>
      <ellipse cx="100" cy="240" rx="72" ry="8" fill="#2B1A0E" opacity=".18" />
      <path d="M38 70c0-10 8-16 18-16h88c10 0 18 6 18 16v148c0 12-10 22-22 22H60c-12 0-22-10-22-22z" fill={`url(#h${id})`} />
      <path d="M38 70c0-10 8-16 18-16h88c10 0 18 6 18 16v148c0 12-10 22-22 22H60c-12 0-22-10-22-22z" fill={`url(#g${id})`} stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
      <rect x="44" y="118" width="112" height="62" rx="10" fill="#FFFDF7" opacity=".93" />
      <path d="M100 126l9 5v10l-9 5-9-5v-10z" fill="none" stroke="#B8650A" strokeWidth="2" />
      <text x="100" y="162" textAnchor="middle" fontFamily="Playfair Display, serif" fontWeight="800" fontSize="15" fill="#2B1A0E" letterSpacing="1.5">{label}</text>
      <text x="100" y="174" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="7" fill="#B8650A" letterSpacing="2">RAW · PURE · GOLDEN</text>
      <rect x="48" y="22" width="104" height="36" rx="8" fill={`url(#l${id})`} />
      <path d="M48 52h104" stroke="#000" strokeOpacity=".2" strokeWidth="3" />
      <path d="M56 28v24M68 28v24M80 28v24M92 28v24M104 28v24M116 28v24M128 28v24M140 28v24" stroke="#fff" strokeOpacity=".12" strokeWidth="3" />
      <path d="M54 82c-4 30-4 90 2 128" stroke="#fff" strokeOpacity=".6" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** Wooden honey dipper with an animated honey drip. */
export function Dipper({ className = '', style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 300" aria-hidden="true">
      <defs>
        <linearGradient id="wood" x1="0" x2="1"><stop offset="0" stopColor="#8a5523" /><stop offset=".5" stopColor="#c88a4a" /><stop offset="1" stopColor="#7a4518" /></linearGradient>
        <linearGradient id="hon" x1="0" x2="1"><stop offset="0" stopColor="#E09200" /><stop offset=".5" stopColor="#FFC93C" /><stop offset="1" stopColor="#B8650A" /></linearGradient>
      </defs>
      <rect x="54" y="0" width="12" height="170" rx="6" fill="url(#wood)" />
      <circle cx="60" cy="8" r="9" fill="url(#wood)" />
      {[0, 1, 2, 3].map((i) => (<rect key={i} x={30 + (i % 2) * 2} y={170 + i * 22} width={60 - (i % 2) * 4} height="18" rx="9" fill="url(#wood)" />))}
      <path d="M28 196c0-8 64-8 64 0v54c0 10-14 12-20 14-4 2-6 8-6 14v6h-12v-6c0-6-2-12-6-14-6-2-20-4-20-14z" fill="url(#hon)" opacity=".92" />
      <path className="dipper-drop" d="M60 284c-6 8-8 12-8 15a8 8 0 0016 0c0-3-2-7-8-15z" fill="#E09200">
        <animateTransform attributeName="transform" type="translate" values="0 -6;0 4;0 -6" dur="2.4s" repeatCount="indefinite" />
      </path>
    </svg>
  )
}

export function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 64 70" aria-hidden="true">
      <path d="M32 2l28 16v34L32 68 4 52V18z" fill="#F5B301" stroke="#2B1A0E" strokeWidth="3.5" />
      <ellipse cx="32" cy="38" rx="9" ry="12" fill="#2B1A0E" /><path d="M23 35h18M23 41h18" stroke="#F5B301" strokeWidth="3" />
      <ellipse cx="22" cy="25" rx="8" ry="5" fill="#FFFDF7" transform="rotate(-30 22 25)" /><ellipse cx="42" cy="25" rx="8" ry="5" fill="#FFFDF7" transform="rotate(30 42 25)" />
    </svg>
  )
}
