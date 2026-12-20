/* The guide robot, drawn in SVG. `pose` is the id of the section it is reacting to;
   all movement of limbs, eyes and flames is in flight.css. */
export default function Robot({ pose }) {
  return (
    <svg className={`bot pose-${pose}`} viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="botShell" cx=".35" cy=".28" r=".85">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".55" stopColor="#d9dde6" />
          <stop offset="1" stopColor="#7d8496" />
        </radialGradient>
        <linearGradient id="botMetal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5b6172" />
          <stop offset=".35" stopColor="#c8cdd8" />
          <stop offset="1" stopColor="#4a5060" />
        </linearGradient>
        <linearGradient id="botGlass" x1="0" y1="0" x2=".6" y2="1">
          <stop offset="0" stopColor="#1c2440" />
          <stop offset="1" stopColor="#03050c" />
        </linearGradient>
        <linearGradient id="botFire" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".35" stopColor="#ff9a2e" />
          <stop offset="1" stopColor="#ff4d1f" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Jetpack, behind the body */}
      {[27, 93].map((x) => (
        <g key={x}>
          <g className="flame" style={{ transformOrigin: `${x}px 112px` }}>
            <path d={`M${x - 8} 111 Q${x - 9} 128 ${x} 148 Q${x + 9} 128 ${x + 8} 111Z`} fill="url(#botFire)" />
            <path d={`M${x - 3.5} 111 Q${x - 4} 121 ${x} 130 Q${x + 4} 121 ${x + 3.5} 111Z`} fill="#fff6d8" />
          </g>
          <rect x={x - 11} y="72" width="22" height="34" rx="9" fill="url(#botMetal)" />
          <rect x={x - 11} y="84" width="22" height="4" fill="#ff4d1f" />
          <path d={`M${x - 8} 105h16l2 7h-20z`} fill="#2b2f3a" />
        </g>
      ))}

      {/* Arms */}
      <g className="arm arm-l">
        <path d="M38 85 Q24 89 23 102" stroke="url(#botMetal)" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="23" cy="104" r="6.5" fill="url(#botShell)" />
      </g>
      <g className="arm arm-r">
        <path d="M82 85 Q96 89 97 102" stroke="url(#botMetal)" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="97" cy="104" r="6.5" fill="url(#botShell)" />
      </g>

      {/* Legs */}
      {[['l', 49], ['r', 71]].map(([side, x]) => (
        <g key={side} className={`leg leg-${side}`}>
          <rect x={x - 5} y="110" width="10" height="23" rx="5" fill="url(#botMetal)" />
          <rect x={x - 6} y="120" width="12" height="3.5" rx="1.5" fill="#ff4d1f" />
          <path d={`M${x - 9} 140a9 10 0 0 1 18 0 3 3 0 0 1-3 3h-12a3 3 0 0 1-3-3Z`} fill="url(#botShell)" />
          <rect x={x - 8} y="141" width="16" height="3" rx="1.5" fill="#ff4d1f" />
        </g>
      ))}

      {/* Body */}
      <path d="M37 80 Q60 73 83 80 Q86 109 60 119 Q34 109 37 80Z" fill="url(#botShell)" />
      <circle cx="60" cy="96" r="8" fill="#151a26" />
      <circle className="core" cx="60" cy="96" r="4.5" fill="#ff4d1f" />

      {/* Head */}
      <path d="M60 17V9" stroke="#c8cdd8" strokeWidth="3" />
      <circle className="core" cx="60" cy="8" r="4" fill="#ff4d1f" />
      <rect x="20" y="16" width="80" height="62" rx="29" fill="url(#botShell)" />
      <rect x="14" y="37" width="9" height="20" rx="4.5" fill="#ff4d1f" />
      <rect x="97" y="37" width="9" height="20" rx="4.5" fill="#ff4d1f" />
      <rect x="28" y="28" width="64" height="40" rx="19" fill="url(#botGlass)" />
      <path d="M36 35q10-6 26-4" stroke="#fff" strokeOpacity=".28" strokeWidth="3" fill="none" strokeLinecap="round" />

      <g className="eyes">
        <g className="eyes-open">
          <ellipse cx="47" cy="49" rx="6" ry="8" />
          <ellipse cx="73" cy="49" rx="6" ry="8" />
        </g>
        <g className="eyes-happy">
          <path d="M40 52q7-10 14 0" />
          <path d="M66 52q7-10 14 0" />
        </g>
      </g>

      {/* Extra faces: startled, dizzy, and a mouth to match each mood */}
      <g className="face eyes-wide">
        {[47, 73].map((x) => (
          <g key={x}>
            <circle cx={x} cy="47" r="9.5" fill="#59f0ff" />
            <circle cx={x} cy="47" r="3.5" fill="#05070f" />
          </g>
        ))}
      </g>
      <g className="face eyes-dizzy">
        {[47, 73].map((x) => (
          <path key={x} className="swirl" style={{ transformOrigin: `${x}px 48px` }} d={`M${x} 48a2 2 0 0 1 4 0a4 4 0 0 1-8 0a6 6 0 0 1 12 0a8 8 0 0 1-16 0`} />
        ))}
      </g>
      <path className="face mouth mouth-smile" d="M51 60q9 7 18 0" />
      <path className="face mouth mouth-grin" d="M50 59q10 12 20 0Z" />
      <ellipse className="face mouth mouth-oh" cx="60" cy="62" rx="4" ry="4.5" />
      <path className="face mouth mouth-flat" d="M53 62h14" />
      <path className="face mouth mouth-wavy" d="M49 62q3-5 6 0t6 0t6 0t5 0" />

      {/* Section reactions */}
      {/* Thinking: a hand on the chin and a little cube turning over in its head */}
      <g className="react react-think">
        <path d="M39 92 Q27 90 45 77" stroke="url(#botMetal)" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="47" cy="75" r="6.5" fill="url(#botShell)" />
      </g>
      <g className="react react-think react-solved">
        <rect x="90" y="-2" width="31" height="31" rx="4" fill="#0b0b10" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <rect key={i} className="tile" style={{ '--delay': `${-((i * 5) % 9) * 0.13}s` }} x={92.5 + (i % 3) * 9} y={0.5 + Math.floor(i / 3) * 9} width="8" height="8" rx="1.5" />
        ))}
      </g>
      <g className="react react-ai">
        <path d="M103 1 119 17 103 33 87 17Z" fill="#1d2fd0" stroke="#59f0ff" strokeWidth="1.5" />
        <text x="103" y="22" textAnchor="middle" className="holo-text">AI</text>
      </g>
      <g className="react react-skills">
        <g className="sweep">
          <rect x="24" y="48" width="72" height="2.5" fill="#59f0ff" />
          <rect x="24" y="50" width="72" height="9" fill="#59f0ff" opacity=".18" />
        </g>
      </g>
      <g className="react react-credentials">
        {[[12, 20], [108, 14], [7, 66], [113, 62], [34, 5]].map(([x, y], i) => (
          <path key={i} className="spark" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${i * 0.17}s` }} d={`M${x} ${y - 7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z`} fill={i % 2 ? '#59f0ff' : '#ff4d1f'} />
        ))}
      </g>
      <g className="react react-journey">
        <path d="M103 2a11 11 0 0 1 11 11c0 8-11 19-11 19s-11-11-11-19a11 11 0 0 1 11-11Z" fill="#ff4d1f" />
        <circle cx="103" cy="13" r="4" fill="#000" />
      </g>
    </svg>
  );
}
