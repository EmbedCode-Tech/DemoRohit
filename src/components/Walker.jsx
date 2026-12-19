// Lightweight illustrated walker. Replace with a GLB/GLTF or Spline scene if desired.
export default function Walker() {
  return (
    <div className="walker" aria-hidden="true">
      <svg viewBox="0 0 180 310" focusable="false">
        <ellipse cx="87" cy="285" rx="47" ry="7" fill="#000" opacity=".55" />
        <g className="walker-leg leg-b">
          <path d="M94 169 L112 169 L118 258 L99 258 Z" fill="#24232a" stroke="#5b5666" strokeWidth="1.5" />
          <path d="M99 253 L118 253 L118 269 L91 269 Q85 267 99 253" fill="#19191d" stroke="#6b6575" />
        </g>
        <g className="walker-leg leg-a">
          <path d="M76 169 L95 169 L87 258 L68 258 Z" fill="#19191d" stroke="#5b5666" strokeWidth="1.5" />
          <path d="M70 253 L89 253 L87 269 L58 269 Q51 266 70 253" fill="#19191d" stroke="#6b6575" />
        </g>
        <g className="walker-body">
          <path d="M65 42 Q63 5 99 9 Q127 11 121 65 L112 103 L76 94 Z" fill="#171518" stroke="#625b71" strokeWidth="2"/>
          <ellipse cx="84" cy="44" rx="21" ry="27" fill="#c98f70"/>
          <path d="M63 40 Q62 12 94 13 Q113 14 117 44 Q99 29 86 31 Q75 41 63 40Z" fill="#171518"/>
          <path d="M66 48 L60 55 L67 57" fill="#c98f70" />
          <circle cx="74" cy="46" r="1.6" fill="#242127"/>
          <path d="M79 66 L99 66 L103 84 L76 84 Z" fill="#c98f70"/>
          <path d="M68 76 L106 76 L126 172 Q93 182 55 172 Z" fill="#19191d" stroke="#5b5666" strokeWidth="1.7"/>
          <path d="M72 79 L102 79 L96 150 L84 150 Z" fill="#eeeae6"/>
          <path d="M70 77 L87 107 L78 150 L64 93 Z M104 77 L91 107 L99 150 L115 93 Z" fill="#303039"/>
          <circle cx="93" cy="153" r="2" fill="#b6a0ff"/>
          <g className="walker-arm">
            <path d="M64 87 L48 124 L38 163 L53 168 L69 132 L79 103 Z" fill="#19191d" stroke="#5b5666" strokeWidth="1.5"/>
            <circle cx="45" cy="169" r="7" fill="#c98f70"/>
          </g>
          <g className="walker-arm arm-b">
            <path d="M111 86 L125 127 L134 162 L120 167 L108 134 L99 106 Z" fill="#252429" stroke="#5b5666" strokeWidth="1.5"/>
            <circle cx="126" cy="168" r="7" fill="#c98f70"/>
          </g>
        </g>
      </svg>
    </div>
  )
}
