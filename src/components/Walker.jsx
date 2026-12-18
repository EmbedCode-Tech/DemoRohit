// Lightweight inline SVG character. Replace this component with a GLB/GLTF model when available.
export default function Walker() {
  return <div className="walker" aria-hidden="true">
    <svg viewBox="0 0 180 310" role="img">
      <ellipse cx="91" cy="294" rx="45" ry="8" fill="#000" opacity=".35"/>
      <g className="walker-body">
        <circle cx="91" cy="40" r="25" fill="#c98f70"/>
        <path d="M67 39 Q62 3 97 12 Q120 18 114 53 Q106 36 90 32 Q78 45 67 39" fill="#171518"/>
        <path d="M69 72 L112 72 L132 174 L52 174 Z" fill="#171719"/>
        <path d="M68 77 L90 95 L112 77 L123 170 L57 170 Z" fill="#252429"/>
        <path d="M69 80 L89 103 L111 80 L102 173 L79 173 Z" fill="#f0eee9"/>
        <path d="M59 89 L42 165 L55 172 L78 112" fill="#171719"/>
        <path d="M117 89 L138 162 L125 171 L103 112" fill="#171719"/>
        <path d="M76 171 L105 171 L110 246 L91 246 L84 201 L73 246 L55 246 Z" fill="#171719"/>
        <path d="M57 242 L87 242 L83 258 L47 258 Q42 252 57 242" fill="#eeeae6"/>
        <path d="M91 242 L111 242 L131 257 Q133 264 119 262 L91 257 Z" fill="#eeeae6"/>
      </g>
      <g className="walker-leg leg-a"><path d="M76 171 L91 173 L77 245 L57 245 Z" fill="#171719"/><path d="M59 240 L80 241 L69 257 L42 257 Q39 251 59 240" fill="#eeeae6"/></g>
      <g className="walker-leg leg-b"><path d="M94 171 L109 173 L117 245 L97 245 Z" fill="#171719"/><path d="M98 240 L119 240 L137 257 Q136 264 121 261 L96 256 Z" fill="#eeeae6"/></g>
      <g className="walker-arm"><path d="M58 88 L42 160 L55 169 L77 111 Z" fill="#171719"/><circle cx="49" cy="170" r="8" fill="#c98f70"/></g>
    </svg>
  </div>
}