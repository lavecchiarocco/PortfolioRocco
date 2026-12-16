/** Avatar cabezón fijo en la esquina: al tocarlo salta como un Jedi (lo anima engine.ts). */
export function Pal() {
  return (
    <button id="pal" type="button" aria-label="Hacer saltar al avatar">
      <svg viewBox="0 0 170 220">
        <ellipse cx="82" cy="213" rx="54" ry="6" fill="#4fd8ff" opacity=".22" />
        <path
          d="M40 118Q22 128 30 146Q48 158 83 156Q118 158 136 146Q144 128 126 118Z"
          fill="#7d5434"
          stroke="#4a2f1f"
          strokeWidth="3"
        />
        <g className="saber" transform="translate(139 146) rotate(14)">
          <rect x="-18" y="-138" width="36" height="132" rx="18" fill="#8b5cf6" opacity=".28" />
          <rect x="-14" y="-134" width="28" height="124" rx="14" fill="#a78bfa" opacity=".4" />
          <rect x="-8" y="-130" width="16" height="118" rx="8" fill="#a78bfa" opacity=".85" />
          <rect x="-3.5" y="-126" width="7" height="112" rx="3.5" fill="#f5f0ff" />
          <rect x="-8" y="-14" width="16" height="48" rx="3" fill="#aab2cc" />
          <path d="M-8 18H8M-8 26H8" stroke="#10152a" strokeWidth="3" />
        </g>
        <rect x="56" y="186" width="24" height="26" rx="7" fill="#2a1a10" />
        <rect x="87" y="186" width="24" height="26" rx="7" fill="#2a1a10" />
        <path d="M52 130H115L128 196Q84 206 39 196Z" fill="#6b4529" />
        <path d="M66 132H101L106 197Q84 200 62 197Z" fill="#d9c39a" />
        <rect x="70" y="122" width="27" height="18" fill="#c98f72" />
        <path d="M66 132L92 168M101 132L70 170" stroke="#a88f66" strokeWidth="5" fill="none" />
        <path d="M71 133Q83.5 160 96 133" stroke="#e8d9a8" strokeWidth="1.3" fill="none" />
        <rect x="58" y="167" width="52" height="11" rx="3" fill="#3b2415" />
        <rect x="76" y="166" width="15" height="13" rx="2" fill="#a78bfa" />
        <path
          d="M52 136Q28 152 34 176L52 178Q50 158 62 148Z"
          fill="#6b4529"
          stroke="#4a2f1f"
          strokeWidth="2"
        />
        <circle cx="43" cy="181" r="9" fill="#d9a083" />
        <path
          d="M110 136Q116 168 138 152L132 138Q122 148 116 134Z"
          fill="#6b4529"
          stroke="#4a2f1f"
          strokeWidth="2"
        />
        <circle cx="139" cy="146" r="10" fill="#d9a083" />
        <ellipse cx="31" cy="90" rx="9" ry="13" fill="#d9a083" />
        <ellipse cx="135" cy="90" rx="9" ry="13" fill="#d9a083" />
        <path
          d="M30 84Q26 91 32 97M136 84Q140 91 134 97"
          stroke="#b47a60"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M33 66C33 38 52 30 83 30S133 38 133 66V94C133 122 111 134 83 134S33 122 33 94Z"
          fill="#d9a083"
        />
        <path
          d="M34 96C36 122 56 134 83 134S130 122 132 96C128 106 122 112 112 114C106 106 96 104 83 105C70 104 60 106 54 114C44 112 38 106 34 96Z"
          fill="#4a3024"
          opacity=".34"
        />
        <path
          d="M67 112Q75 106 83 109Q91 106 99 112Q91 111 83 112.5Q75 111 67 112Z"
          fill="#4a2f22"
          opacity=".8"
        />
        <path d="M74 118Q83 115.5 92 118Q83 123 74 118Z" fill="#b66f62" />
        <ellipse cx="83" cy="124.5" rx="6" ry="3" fill="#4a3024" opacity=".3" />
        <path
          d="M32 84C27 52 30 30 52 21C60 8 82 5 97 9C112 3 126 12 125 20C137 29 140 54 134 84L127 78C128 63 126 54 120 48C108 44 100 48 88 46C72 49 56 44 46 51C40 57 39 66 39 79Z"
          fill="#33221a"
        />
        <path
          d="M54 38C60 20 80 14 96 18C104 11 116 13 121 19C110 18 102 24 100 30C88 25 70 28 54 38Z"
          fill="#5b3f2c"
        />
        <path
          d="M64 41Q82 25 104 31M80 44Q96 34 116 38"
          stroke="#6d4c35"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M44 74Q57 64 72 71L71 75Q58 71 45 78ZM122 74Q109 64 94 71L95 75Q108 71 121 78Z"
          fill="#33221a"
        />
        <circle cx="59" cy="89" r="10" fill="#6f7748" />
        <circle cx="107" cy="89" r="10" fill="#6f7748" />
        <circle cx="59" cy="89" r="7" fill="#17110d" />
        <circle cx="107" cy="89" r="7" fill="#17110d" />
        <circle cx="62.5" cy="85.5" r="3" fill="#fff" />
        <circle cx="110.5" cy="85.5" r="3" fill="#fff" />
        <path
          d="M79 100Q83 104 87 100"
          stroke="#a96c54"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M54 134Q56 146 70 148L50 146ZM112 134Q110 146 96 148L116 146Z" fill="#6b4529" />
      </svg>
    </button>
  );
}
