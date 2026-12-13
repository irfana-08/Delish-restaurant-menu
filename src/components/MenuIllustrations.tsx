import React from 'react';

/**
 * Hand-crafted ink rule divider matching the delicate editorial separators
 * used above each category heading on printed patisserie menus.
 */
export const OrnamentalDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-3.5 text-[#3B241A] ${className}`}
    aria-hidden="true"
  >
    <line x1="2" y1="7" x2="358" y2="7" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
    <path d="M12 7 C18 4, 24 4, 28 7 C24 10, 18 10, 12 7 Z" fill="currentColor" fillOpacity="0.65" />
    <path d="M348 7 C342 4, 336 4, 332 7 C336 10, 342 10, 348 7 Z" fill="currentColor" fillOpacity="0.65" />
    <circle cx="6" cy="7" r="1.4" fill="currentColor" fillOpacity="0.7" />
    <circle cx="354" cy="7" r="1.4" fill="currentColor" fillOpacity="0.7" />
  </svg>
);

/**
 * Artisanal gouache-inspired illustration of a Strawberry Cheesecake slice
 * resting on a warm stoneware plate with hand-inked stars.
 */
export const CheesecakeIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 340 255"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Hand-illustrated strawberry cheesecake slice on a ceramic plate"
  >
    <defs>
      <radialGradient id="plateRim" cx="48%" cy="46%" r="55%">
        <stop offset="0%" stopColor="#EADCCB" />
        <stop offset="70%" stopColor="#D7BE9D" />
        <stop offset="100%" stopColor="#B89872" />
      </radialGradient>
      <linearGradient id="cakeCream" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FBF6EC" />
        <stop offset="65%" stopColor="#EFE2CB" />
        <stop offset="100%" stopColor="#DEC8A4" />
      </linearGradient>
      <linearGradient id="cakeSide" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#E6D2B2" />
        <stop offset="100%" stopColor="#CEB086" />
      </linearGradient>
      <linearGradient id="crustGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#C98A4E" />
        <stop offset="100%" stopColor="#9E6230" />
      </linearGradient>
      <radialGradient id="berryGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#DC4C3E" />
        <stop offset="65%" stopColor="#A82822" />
        <stop offset="100%" stopColor="#721614" />
      </radialGradient>
    </defs>

    {/* Hand-inked editorial doodles (stars & flower) */}
    <path
      d="M53 38 C50 32, 56 26, 61 32 C66 26, 71 32, 66 37 C72 41, 66 48, 61 43 C56 49, 49 43, 53 38 Z"
      stroke="#8D2B25"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="61" cy="38" r="1.4" fill="#8D2B25" />
    <path
      d="M36 62 L39 70 L48 70 L41 75 L44 83 L36 78 L29 83 L32 75 L25 70 L33 70 Z"
      stroke="#8D2B25"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M78 65 C81 63, 83 68, 79 70 C76 71, 75 66, 78 65 Z"
      stroke="#8D2B25"
      strokeWidth="1.2"
    />

    {/* Plate soft shadow on linen */}
    <ellipse cx="176" cy="156" rx="134" ry="72" fill="#5A3A28" fillOpacity="0.16" />

    {/* Ceramic stoneware plate */}
    <ellipse cx="170" cy="148" rx="132" ry="69" fill="url(#plateRim)" stroke="#5A3C2A" strokeWidth="1.4" />
    <ellipse cx="170" cy="148" rx="108" ry="52" fill="#C9AD88" fillOpacity="0.35" stroke="#8F7150" strokeWidth="0.9" strokeOpacity="0.55" />

    {/* Cake shadow on plate */}
    <path
      d="M84 156 L192 204 L268 150 L256 140 L100 132 Z"
      fill="#593B26"
      fillOpacity="0.28"
    />

    {/* Graham biscuit crust */}
    <path
      d="M86 138 L190 183 L254 134 L250 147 L190 198 L88 153 Z"
      fill="url(#crustGrad)"
      stroke="#5C3A22"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    {/* Crumb texture dots */}
    <circle cx="115" cy="156" r="1.6" fill="#6E3E1D" fillOpacity="0.55" />
    <circle cx="148" cy="171" r="1.8" fill="#6E3E1D" fillOpacity="0.45" />
    <circle cx="174" cy="182" r="1.5" fill="#6E3E1D" fillOpacity="0.5" />
    <circle cx="215" cy="164" r="1.6" fill="#6E3E1D" fillOpacity="0.5" />

    {/* Cheesecake front creamy wedge */}
    <path
      d="M86 98 L190 140 L190 183 L86 138 Z"
      fill="url(#cakeCream)"
      stroke="#6C4E37"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    {/* Cheesecake right cut face */}
    <path
      d="M190 140 L254 96 L254 134 L190 183 Z"
      fill="url(#cakeSide)"
      stroke="#6C4E37"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    {/* Cheesecake top face */}
    <path
      d="M86 98 L158 64 L254 96 L190 140 Z"
      fill="#FAF4E8"
      stroke="#6C4E37"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    {/* Subtle baked edge highlight */}
    <path
      d="M93 99 L157 69 L246 97"
      stroke="#E4C89B"
      strokeWidth="3"
      strokeLinecap="round"
      strokeOpacity="0.45"
    />

    {/* Mint leaves under strawberry */}
    <path
      d="M168 103 C152 100, 144 109, 134 114 C147 115, 160 112, 171 106 Z"
      fill="#5D8039"
      stroke="#364D1E"
      strokeWidth="1"
    />
    <path
      d="M180 107 C192 114, 198 123, 206 125 C195 126, 182 120, 175 110 Z"
      fill="#6C9144"
      stroke="#364D1E"
      strokeWidth="1"
    />

    {/* Ripe Strawberry */}
    <path
      d="M150 76 C144 60, 162 43, 181 46 C198 49, 207 68, 197 85 C189 98, 174 104, 163 99 C153 94, 152 84, 150 76 Z"
      fill="url(#berryGrad)"
      stroke="#5C1614"
      strokeWidth="1.2"
    />
    {/* Strawberry seeds & highlight */}
    <ellipse cx="164" cy="63" rx="6" ry="3.5" transform="rotate(-28 164 63)" fill="#F7978A" fillOpacity="0.55" />
    <circle cx="176" cy="60" r="1" fill="#FDE0B6" fillOpacity="0.85" />
    <circle cx="185" cy="72" r="1" fill="#FDE0B6" fillOpacity="0.85" />
    <circle cx="172" cy="79" r="1" fill="#FDE0B6" fillOpacity="0.85" />
    <circle cx="162" cy="84" r="1" fill="#FDE0B6" fillOpacity="0.85" />
    <circle cx="184" cy="85" r="1" fill="#FDE0B6" fillOpacity="0.85" />

    {/* Rich dark chocolate/berry glaze drizzle */}
    <path
      d="M188 53 C196 42, 209 46, 215 41 C209 50, 202 56, 212 63 C220 68, 224 67, 232 67 C221 72, 212 73, 204 70 C206 81, 211 91, 214 96 C203 91, 196 81, 191 75 C187 86, 185 98, 177 104 C180 92, 181 80, 179 71 C170 76, 164 81, 154 78 C164 71, 174 63, 188 53 Z"
      fill="#4D2216"
      fillOpacity="0.88"
    />

    {/* Trailing hand-drawn ink flourish star */}
    <path
      d="M180 227 C210 231, 236 226, 256 214"
      stroke="#9E332B"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M265 204 L268 211 L276 210 L270 215 L273 222 L266 218 L260 223 L262 215 L256 211 L263 211 Z"
      stroke="#9E332B"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Artisanal illustration of a layered Tiramisu slice and two jam-filled
 * brioche pastries with painterly terracotta brush accents.
 */
export const PastriesTiramisuIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 270"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Hand-illustrated tiramisu cake and jam-filled brioche pastries"
  >
    <defs>
      <linearGradient id="cocoaTop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9C5736" />
        <stop offset="100%" stopColor="#66321B" />
      </linearGradient>
      <linearGradient id="mascarpone" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFF8EE" />
        <stop offset="100%" stopColor="#F0DEC2" />
      </linearGradient>
      <linearGradient id="brioche" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FADCB1" />
        <stop offset="65%" stopColor="#E6AA68" />
        <stop offset="100%" stopColor="#C47D3E" />
      </linearGradient>
    </defs>

    {/* Painterly gouache brush mark above */}
    <path
      d="M52 72 C56 54, 70 54, 72 68 C74 80, 88 78, 92 60 C96 44, 110 46, 112 61"
      stroke="#C9736D"
      strokeWidth="7"
      strokeLinecap="round"
      strokeOpacity="0.65"
    />

    {/* Tiramisu soft shadow */}
    <ellipse cx="235" cy="174" rx="100" ry="30" fill="#5A3A28" fillOpacity="0.18" />

    {/* Tiramisu bottom & middle savoiardi biscuit layers */}
    <path
      d="M142 126 Q142 152 178 164 Q224 178 265 162 Q314 146 318 118 L314 102 L145 104 Z"
      fill="#EAD0A8"
      stroke="#8A5734"
      strokeWidth="1.1"
    />
    {/* Mascarpone cream wave layers */}
    <path
      d="M138 112 Q155 128 182 132 Q212 146 244 139 Q280 144 304 126 Q326 116 322 98 Q265 122 138 112 Z"
      fill="url(#mascarpone)"
      stroke="#B9966D"
      strokeWidth="0.9"
    />
    <path
      d="M142 92 Q165 110 198 112 Q232 125 268 115 Q306 112 318 89 Q252 106 142 92 Z"
      fill="#E9CCA2"
      stroke="#96633D"
      strokeWidth="0.9"
    />

    {/* Cocoa dusted top surface */}
    <path
      d="M144 82 C164 62, 198 40, 224 38 C252 36, 294 56, 314 76 C318 86, 282 108, 250 112 C214 116, 152 100, 144 82 Z"
      fill="url(#cocoaTop)"
      stroke="#4D2413"
      strokeWidth="1.2"
    />
    {/* Fine cocoa texture flecks */}
    <circle cx="182" cy="74" r="1.5" fill="#421C0D" fillOpacity="0.45" />
    <circle cx="204" cy="60" r="1.8" fill="#421C0D" fillOpacity="0.45" />
    <circle cx="268" cy="70" r="1.6" fill="#421C0D" fillOpacity="0.4" />
    <circle cx="256" cy="92" r="1.4" fill="#421C0D" fillOpacity="0.4" />

    {/* Mint leaf & raspberries on Tiramisu */}
    <path
      d="M225 77 C210 74, 196 76, 187 84 C198 90, 214 89, 227 81 Z"
      fill="#65913A"
      stroke="#36531A"
      strokeWidth="1"
    />
    <circle cx="238" cy="70" r="11" fill="#D5576F" stroke="#7E253A" strokeWidth="1" />
    <circle cx="254" cy="74" r="9.5" fill="#C4425B" stroke="#7E253A" strokeWidth="1" />
    <circle cx="246" cy="61" r="8.5" fill="#DF6980" stroke="#7E253A" strokeWidth="1" />
    <circle cx="236" cy="67" r="2.2" fill="#F9BAC5" />
    <circle cx="245" cy="58" r="2" fill="#F9BAC5" />

    {/* Second jam brioche bun (lower front right) */}
    <ellipse cx="176" cy="240" rx="68" ry="20" fill="#5A3A28" fillOpacity="0.16" />
    <ellipse cx="172" cy="224" rx="64" ry="30" fill="url(#brioche)" stroke="#8F5528" strokeWidth="1.1" />
    <ellipse cx="172" cy="216" rx="52" ry="21" fill="#FCE7C7" fillOpacity="0.65" />
    {/* Jam center */}
    <ellipse cx="174" cy="213" rx="14" ry="8" fill="#D12D28" stroke="#7E1614" strokeWidth="0.9" />
    <ellipse cx="171" cy="211" rx="5" ry="2.5" fill="#FF9B93" fillOpacity="0.7" />

    {/* First jam brioche bun (resting slightly atop left) */}
    <ellipse cx="122" cy="204" rx="66" ry="20" fill="#5A3A28" fillOpacity="0.18" />
    <ellipse cx="118" cy="186" rx="64" ry="30" fill="url(#brioche)" stroke="#8F5528" strokeWidth="1.1" />
    <ellipse cx="118" cy="178" rx="52" ry="21" fill="#FCE7C7" fillOpacity="0.7" />
    {/* Jam center */}
    <ellipse cx="116" cy="175" rx="13" ry="7.5" fill="#D12D28" stroke="#7E1614" strokeWidth="0.9" />
    <ellipse cx="113" cy="173" rx="4.5" ry="2.2" fill="#FF9B93" fillOpacity="0.7" />

    {/* Painterly heart mark */}
    <path
      d="M276 226 C268 214, 254 222, 265 236 C272 245, 282 248, 285 248 C288 248, 297 242, 303 233 C312 219, 296 211, 287 224"
      stroke="#C9736D"
      strokeWidth="6.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeOpacity="0.65"
    />
  </svg>
);

/**
 * Artisanal illustration of Leche Flan w/ Cherry in a vintage stemmed dessert dish
 * with whipped chantilly cream, amber caramel, and brass tasting spoon.
 */
export const LecheFlanIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Hand-illustrated leche flan with whipped cream and cherry in a vintage stemmed cup"
  >
    <defs>
      <linearGradient id="flanBody" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#E69E45" />
        <stop offset="45%" stopColor="#F5BC62" />
        <stop offset="100%" stopColor="#C87526" />
      </linearGradient>
      <linearGradient id="caramelTop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#A64617" />
        <stop offset="100%" stopColor="#6D2709" />
      </linearGradient>
      <linearGradient id="dishMetal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F3DFC1" />
        <stop offset="50%" stopColor="#CFA16A" />
        <stop offset="100%" stopColor="#8E562E" />
      </linearGradient>
    </defs>

    {/* Cast shadow beneath pedestal foot */}
    <ellipse cx="145" cy="252" rx="64" ry="15" fill="#5A3A28" fillOpacity="0.22" />

    {/* Vintage tasting spoon handle & bowl behind dish */}
    <path
      d="M52 104 C44 90, 48 64, 65 61 C81 59, 92 80, 91 99 C90 112, 82 120, 74 123 L104 166 L94 171 L62 124 C56 118, 54 110, 52 104 Z"
      fill="url(#dishMetal)"
      stroke="#5C3218"
      strokeWidth="1.4"
    />
    <ellipse cx="69" cy="90" rx="13" ry="20" transform="rotate(-14 69 90)" fill="#7A4426" fillOpacity="0.65" />

    {/* Pedestal foot & stem */}
    <path
      d="M84 238 C84 226, 114 218, 122 212 L124 190 L162 190 L164 212 C172 218, 202 226, 202 238 C202 246, 176 251, 143 251 C110 251, 84 246, 84 238 Z"
      fill="url(#dishMetal)"
      stroke="#5C3218"
      strokeWidth="1.3"
    />

    {/* Scalloped shallow dish bowl */}
    <path
      d="M52 150 C48 164, 72 194, 143 196 C214 198, 238 168, 236 152 C234 134, 198 122, 144 122 C90 122, 56 136, 52 150 Z"
      fill="url(#dishMetal)"
      stroke="#5C3218"
      strokeWidth="1.3"
    />
    <ellipse cx="144" cy="148" rx="84" ry="25" fill="#FAF0DE" stroke="#B68452" strokeWidth="1" />
    {/* Pooled caramel sauce in dish */}
    <ellipse cx="144" cy="150" rx="68" ry="18" fill="#BD6122" fillOpacity="0.72" />

    {/* Golden Leche Flan cylinder */}
    <path
      d="M86 114 L80 144 C80 158, 108 167, 144 167 C180 167, 208 158, 208 144 L202 114 Z"
      fill="url(#flanBody)"
      stroke="#743A15"
      strokeWidth="1.2"
    />
    {/* Dark amber caramel cap */}
    <ellipse cx="144" cy="114" rx="58" ry="17" fill="url(#caramelTop)" stroke="#5C2007" strokeWidth="1.1" />
    {/* Caramel drip */}
    <path
      d="M114 126 C115 135, 118 144, 121 139 C124 135, 123 128, 127 128"
      fill="#7B2D0C"
    />

    {/* Whipped chantilly cream swirl */}
    <path
      d="M108 111 C106 96, 122 86, 134 89 C139 78, 158 76, 166 88 C179 88, 186 101, 179 112 C170 120, 122 122, 108 111 Z"
      fill="#FFFDF8"
      stroke="#C9B396"
      strokeWidth="1"
    />
    <path d="M122 104 Q144 112 168 103" stroke="#E8D8C0" strokeWidth="1.4" strokeLinecap="round" />

    {/* Maraschino Cherry & Stem */}
    <path d="M154 74 C160 61, 173 53, 184 57" stroke="#532B19" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="151" cy="80" r="11" fill="#C9241E" stroke="#6E100C" strokeWidth="1.1" />
    <ellipse cx="147" cy="76" rx="3.5" ry="2" transform="rotate(-25 147 76)" fill="#FF9E96" fillOpacity="0.85" />

    {/* Subtle painterly accent ticks */}
    <path
      d="M225 110 L236 96 L232 108 L244 103 L230 121"
      stroke="#DC8D83"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeOpacity="0.7"
    />
  </svg>
);

/**
 * Artisanal illustration of a crisp golden Masala Dosa on a fresh banana leaf,
 * flanked by coconut chutney, tomato chutney, spiced sambar, and brass filter kaapi.
 */
export const SouthIndianDosaIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 275"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Hand-illustrated South Indian masala dosa on a banana leaf with chutneys, sambar, and filter coffee"
  >
    <defs>
      <linearGradient id="bananaLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#779F4D" />
        <stop offset="55%" stopColor="#5D8439" />
        <stop offset="100%" stopColor="#436326" />
      </linearGradient>
      <linearGradient id="dosaCrust" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F0BC6B" />
        <stop offset="55%" stopColor="#D78E3D" />
        <stop offset="100%" stopColor="#A95F1F" />
      </linearGradient>
      <linearGradient id="brassCup" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#C98F3B" />
        <stop offset="50%" stopColor="#F0C778" />
        <stop offset="100%" stopColor="#9B6620" />
      </linearGradient>
    </defs>

    {/* Subtle warm leaf shadow on linen */}
    <ellipse cx="175" cy="176" rx="146" ry="74" fill="#5A3A28" fillOpacity="0.14" />

    {/* Banana leaf mat */}
    <path
      d="M36 162 C38 118, 98 92, 184 94 C268 96, 326 122, 322 158 C318 202, 260 236, 174 234 C94 232, 34 202, 36 162 Z"
      fill="url(#bananaLeaf)"
      stroke="#364E1E"
      strokeWidth="1.4"
    />
    {/* Banana leaf central rib and subtle veins */}
    <path d="M40 162 Q180 148 318 156" stroke="#A4C47B" strokeWidth="2.2" strokeOpacity="0.7" />
    <path d="M100 156 Q116 124 134 102" stroke="#8EB363" strokeWidth="1" strokeOpacity="0.45" />
    <path d="M168 152 Q184 120 202 98" stroke="#8EB363" strokeWidth="1" strokeOpacity="0.45" />
    <path d="M235 153 Q252 124 270 106" stroke="#8EB363" strokeWidth="1" strokeOpacity="0.45" />
    <path d="M110 160 Q124 198 142 224" stroke="#364E1E" strokeWidth="1" strokeOpacity="0.35" />
    <path d="M182 156 Q196 198 212 226" stroke="#364E1E" strokeWidth="1" strokeOpacity="0.35" />

    {/* Sambar bowl (top left) */}
    <circle cx="96" cy="126" r="24" fill="#E8D8C2" stroke="#6E4F3A" strokeWidth="1.2" />
    <circle cx="96" cy="126" r="19.5" fill="#B84A1C" />
    <circle cx="90" cy="121" r="2.2" fill="#E89A38" />
    <circle cx="102" cy="130" r="2" fill="#4C7329" />
    <path d="M88 131 Q96 135 103 128" stroke="#D96B27" strokeWidth="1.4" strokeLinecap="round" />

    {/* Coconut chutney bowl (middle top) */}
    <circle cx="155" cy="116" r="22" fill="#E8D8C2" stroke="#6E4F3A" strokeWidth="1.2" />
    <circle cx="155" cy="116" r="17.5" fill="#FAF6EC" />
    {/* Mustard seed & curry leaf tempering */}
    <circle cx="152" cy="114" r="1.4" fill="#3B241A" />
    <circle cx="159" cy="119" r="1.3" fill="#3B241A" />
    <path d="M153 117 C157 112, 163 114, 160 118 Z" fill="#4D782C" />

    {/* Tomato-garlic red chutney bowl (top right) */}
    <circle cx="212" cy="122" r="20" fill="#E8D8C2" stroke="#6E4F3A" strokeWidth="1.2" />
    <circle cx="212" cy="122" r="16" fill="#C93D2B" />
    <circle cx="209" cy="118" r="1.5" fill="#F0A586" fillOpacity="0.7" />

    {/* Crispy Golden Masala Dosa Cylinder */}
    <path
      d="M78 188 L272 142 C288 139, 304 156, 300 176 C297 194, 282 204, 266 206 L82 214 C68 214, 64 192, 78 188 Z"
      fill="url(#dosaCrust)"
      stroke="#6C3B17"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Dosa roasted lacy texture lines */}
    <path d="M108 190 Q158 182 210 170" stroke="#9B521A" strokeWidth="1.2" strokeOpacity="0.45" strokeLinecap="round" />
    <path d="M126 201 Q184 194 246 184" stroke="#9B521A" strokeWidth="1.1" strokeOpacity="0.4" strokeLinecap="round" />
    <circle cx="144" cy="186" r="1.4" fill="#7D3E11" fillOpacity="0.4" />
    <circle cx="192" cy="178" r="1.6" fill="#7D3E11" fillOpacity="0.35" />
    <circle cx="236" cy="168" r="1.3" fill="#7D3E11" fillOpacity="0.4" />
    {/* Dosa open end showing spiced potato masala */}
    <ellipse cx="283" cy="173" rx="14" ry="27" transform="rotate(-12 283 173)" fill="#F3C767" stroke="#8A4B1B" strokeWidth="1.2" />
    <circle cx="281" cy="168" r="4" fill="#D4882A" fillOpacity="0.65" />
    <path d="M285 178 C288 175, 291 178, 287 181 Z" fill="#4E782B" />

    {/* Brass Davara-Tumbler with frothy Madras Filter Coffee (upper right) */}
    <ellipse cx="298" cy="108" rx="28" ry="8" fill="#5A3A28" fillOpacity="0.18" />
    {/* Davara saucer */}
    <path
      d="M270 90 C272 104, 284 110, 298 110 C312 110, 324 104, 326 90 Z"
      fill="url(#brassCup)"
      stroke="#6B4214"
      strokeWidth="1.2"
    />
    <ellipse cx="298" cy="90" rx="28" ry="8" fill="#E8C27A" stroke="#6B4214" strokeWidth="1.2" />
    {/* Tumbler cup */}
    <path
      d="M278 48 L282 91 C283 96, 313 96, 314 91 L318 48 Z"
      fill="url(#brassCup)"
      stroke="#6B4214"
      strokeWidth="1.2"
    />
    {/* Frothy coffee top */}
    <ellipse cx="298" cy="48" rx="20" ry="6.5" fill="#7D4927" stroke="#542C13" strokeWidth="1" />
    <ellipse cx="297" cy="47.5" rx="16" ry="4.5" fill="#E9D6BE" />
    <circle cx="293" cy="47" r="1.2" fill="#A66D46" />
    <circle cx="303" cy="48" r="1.4" fill="#A66D46" />

    {/* Gentle aromatic steam wisps */}
    <path d="M291 34 C287 26, 296 20, 292 12" stroke="#8E6C54" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.55" />
    <path d="M304 35 C301 27, 309 21, 305 13" stroke="#8E6C54" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.55" />
  </svg>
);

/**
 * Artisanal illustration of a tall glass of fresh Mango-Citrus Cooler with mint
 * and citrus wheel alongside a spiced Masala Chai kulhad cup and star anise.
 */
export const BeveragesIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 340 270"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Hand-illustrated tall glass of chilled fruit juice with citrus wheel and mint alongside a spiced masala chai cup"
  >
    <defs>
      <linearGradient id="juiceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F8A842" />
        <stop offset="60%" stopColor="#EB7A28" />
        <stop offset="100%" stopColor="#C94E1E" />
      </linearGradient>
      <linearGradient id="kulhadClay" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#C88055" />
        <stop offset="50%" stopColor="#DEA077" />
        <stop offset="100%" stopColor="#A65E38" />
      </linearGradient>
    </defs>

    {/* Cast shadows on linen */}
    <ellipse cx="132" cy="235" rx="56" ry="14" fill="#5A3A28" fillOpacity="0.16" />
    <ellipse cx="238" cy="238" rx="46" ry="12" fill="#5A3A28" fillOpacity="0.16" />

    {/* Striped paper straw */}
    <path
      d="M150 96 L186 22 L195 26 L160 100 Z"
      fill="#FAF5ED"
      stroke="#8A4B2A"
      strokeWidth="1.1"
    />
    <path d="M174 46 L183 50 M166 64 L175 68 M158 82 L167 86" stroke="#C94635" strokeWidth="3" />

    {/* Citrus wheel tucked on glass rim */}
    <circle cx="94" cy="96" r="24" fill="#F29B2E" stroke="#7A4318" strokeWidth="1.2" />
    <circle cx="94" cy="96" r="20" fill="#FAD26E" />
    <path d="M94 78 L94 114 M76 96 L112 96 M81 83 L107 109 M81 109 L107 83" stroke="#FFF8E8" strokeWidth="1.4" />

    {/* Tall ribbed juice glass */}
    <path
      d="M90 92 L98 228 C99 235, 165 235, 166 228 L174 92 Z"
      fill="#FFF9F0"
      fillOpacity="0.65"
      stroke="#6E4F3A"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Fresh mango-orange juice fill */}
    <path
      d="M94 114 L100 220 C102 225, 162 225, 164 220 L170 114 Z"
      fill="url(#juiceGrad)"
      fillOpacity="0.9"
    />
    {/* Ice cubes floating */}
    <rect x="110" y="120" width="22" height="20" rx="3" transform="rotate(-12 110 120)" fill="#FFF7EA" fillOpacity="0.55" stroke="#FFFDF8" strokeWidth="1" />
    <rect x="136" y="132" width="20" height="19" rx="3" transform="rotate(14 136 132)" fill="#FFF7EA" fillOpacity="0.45" stroke="#FFFDF8" strokeWidth="1" />
    {/* Glass rim & subtle highlights */}
    <ellipse cx="132" cy="92" rx="42" ry="9" fill="#FFFDF8" fillOpacity="0.45" stroke="#6E4F3A" strokeWidth="1.3" />
    <path d="M104 118 L108 214" stroke="#FFFDF8" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.45" />

    {/* Fresh mint leaves on top */}
    <path
      d="M124 92 C112 78, 118 60, 134 62 C138 74, 134 86, 124 92 Z"
      fill="#5C8A3A"
      stroke="#34521E"
      strokeWidth="1.1"
    />
    <path
      d="M128 91 C138 76, 155 72, 160 84 C150 93, 138 96, 128 91 Z"
      fill="#6FA149"
      stroke="#34521E"
      strokeWidth="1.1"
    />

    {/* Earthenware Kulhad cup of Spiced Masala Chai */}
    <path
      d="M204 164 L212 228 C214 235, 262 235, 264 228 L272 164 Z"
      fill="url(#kulhadClay)"
      stroke="#68371E"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Kulhad rim ribs */}
    <ellipse cx="238" cy="164" rx="34" ry="8.5" fill="#9A5C38" stroke="#68371E" strokeWidth="1.3" />
    {/* Milky spiced chai inside */}
    <ellipse cx="238" cy="165" rx="28" ry="6" fill="#C9925B" />
    <circle cx="233" cy="165" r="1.4" fill="#5C3218" />
    <circle cx="244" cy="166" r="1.1" fill="#5C3218" />
    {/* Kulhad decorative clay grooves */}
    <path d="M208 184 Q238 190 268 184" stroke="#7A4123" strokeWidth="1" strokeOpacity="0.55" />
    <path d="M210 210 Q238 216 266 210" stroke="#7A4123" strokeWidth="1" strokeOpacity="0.55" />

    {/* Cinnamon stick & star anise beside kulhad */}
    <path
      d="M174 236 L208 248 L211 240 L177 228 Z"
      fill="#8D4924"
      stroke="#4E240E"
      strokeWidth="1"
    />
    <path d="M276 238 L280 232 L284 238 L291 238 L286 243 L288 249 L281 246 L275 249 L277 243 L271 239 Z" fill="#7D3E1C" stroke="#4D210B" strokeWidth="0.9" />

    {/* Steam wisps from Masala Chai */}
    <path d="M229 148 C225 138, 235 131, 231 122" stroke="#8E6C54" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.55" />
    <path d="M245 149 C241 139, 251 132, 247 123" stroke="#8E6C54" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.55" />
  </svg>
);


