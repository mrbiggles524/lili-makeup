/** Lili Makeup — wardrobe & character layer definitions */
window.LILI_WARDROBE = {
  categories: [
    { id: "skin", icon: "👧", label: "Skin" },
    { id: "hair", icon: "💇", label: "Hair" },
    { id: "eyes", icon: "👀", label: "Eyes" },
    { id: "makeup", icon: "💄", label: "Makeup" },
    { id: "tops", icon: "👚", label: "Tops" },
    { id: "bottoms", icon: "👗", label: "Bottoms" },
    { id: "shoes", icon: "👟", label: "Shoes" },
    { id: "extras", icon: "👜", label: "Extras" },
    { id: "scene", icon: "🌈", label: "Scene" },
  ],

  skin: [
    { id: "fair", name: "Fair", color: "#ffe0d0" },
    { id: "light", name: "Light", color: "#f5c9a8" },
    { id: "medium", name: "Medium", color: "#d4a574" },
    { id: "tan", name: "Tan", color: "#c68642" },
    { id: "brown", name: "Brown", color: "#8d5524" },
    { id: "deep", name: "Deep", color: "#5c3317" },
  ],

  hairColors: [
    { id: "black", color: "#2a1f18" },
    { id: "brown", color: "#6b3e26" },
    { id: "blonde", color: "#f0c86a" },
    { id: "red", color: "#c44d2a" },
    { id: "pink", color: "#ff8ec8" },
    { id: "purple", color: "#9b59d0" },
    { id: "blue", color: "#5dade2" },
    { id: "rainbow", color: "rainbow" },
  ],

  eyeColors: [
    { id: "brown", color: "#5c3d2e" },
    { id: "blue", color: "#4d96ff" },
    { id: "green", color: "#3cb371" },
    { id: "hazel", color: "#8b6914" },
    { id: "purple", color: "#9b59d0" },
    { id: "pink", color: "#ff6eb4" },
  ],

  lipColors: [
    { id: "none", color: "transparent", name: "None" },
    { id: "pink", color: "#ff9ec4", name: "Pink" },
    { id: "rose", color: "#e84393", name: "Rose" },
    { id: "red", color: "#e74c3c", name: "Red" },
    { id: "coral", color: "#ff7f6e", name: "Coral" },
    { id: "berry", color: "#c0399b", name: "Berry" },
  ],

  blushColors: [
    { id: "none", color: "transparent", name: "None" },
    { id: "soft", color: "#ffb8c8", name: "Soft" },
    { id: "pink", color: "#ff85b3", name: "Pink" },
    { id: "peach", color: "#ffb088", name: "Peach" },
  ],

  shadowColors: [
    { id: "none", color: "transparent", name: "None" },
    { id: "pink", color: "#ffc8e8", name: "Pink" },
    { id: "purple", color: "#d4b8ff", name: "Purple" },
    { id: "gold", color: "#ffe566", name: "Gold" },
    { id: "blue", color: "#b8d4ff", name: "Blue" },
  ],

  nailColors: [
    { id: "none", color: "transparent", name: "None" },
    { id: "pink", color: "#ff9ec4", name: "Pink" },
    { id: "red", color: "#e74c3c", name: "Red" },
    { id: "purple", color: "#c56cf0", name: "Purple" },
    { id: "gold", color: "#ffd93d", name: "Gold" },
  ],

  hair: [
    {
      id: "long",
      name: "Long",
      icon: "🦱",
      back: (c) => `<path d="M95 88 Q60 120 65 200 Q70 250 90 280 L210 280 Q230 250 235 200 Q240 120 205 88 Q150 60 95 88" fill="${c}"/><path d="M95 88 Q150 55 205 88" fill="none" stroke="${shade(c)}" stroke-width="2" opacity="0.3"/>`,
      front: (c) => `<path d="M100 95 Q150 75 200 95 L198 140 Q150 125 102 140 Z" fill="${c}" opacity="0.9"/>`,
    },
    {
      id: "curly",
      name: "Curly",
      icon: "🌀",
      back: (c) => `<circle cx="75" cy="130" r="28" fill="${c}"/><circle cx="95" cy="165" r="26" fill="${c}"/><circle cx="120" cy="200" r="24" fill="${c}"/><circle cx="180" cy="200" r="24" fill="${c}"/><circle cx="205" cy="165" r="26" fill="${c}"/><circle cx="225" cy="130" r="28" fill="${c}"/><ellipse cx="150" cy="95" rx="55" ry="45" fill="${c}"/>`,
      front: () => "",
    },
    {
      id: "pigtails",
      name: "Pigtails",
      icon: "🎀",
      back: (c) => `<ellipse cx="150" cy="100" rx="52" ry="42" fill="${c}"/><circle cx="70" cy="145" r="32" fill="${c}"/><circle cx="230" cy="145" r="32" fill="${c}"/><rect x="58" y="130" width="24" height="14" rx="4" fill="#ff6eb4"/><rect x="218" y="130" width="24" height="14" rx="4" fill="#ff6eb4"/>`,
      front: () => "",
    },
    {
      id: "bob",
      name: "Bob",
      icon: "✂️",
      back: (c) => `<path d="M98 92 Q150 68 202 92 L210 175 Q150 195 90 175 Z" fill="${c}"/>`,
      front: (c) => `<path d="M105 100 Q150 85 195 100 L192 130 Q150 118 108 130 Z" fill="${c}" opacity="0.85"/>`,
    },
    {
      id: "bun",
      name: "Bun",
      icon: "🍩",
      back: (c) => `<ellipse cx="150" cy="105" rx="50" ry="40" fill="${c}"/><circle cx="150" cy="55" r="28" fill="${c}"/><circle cx="150" cy="55" r="18" fill="${lighten(c)}"/>`,
      front: () => "",
    },
    {
      id: "ponytail",
      name: "Ponytail",
      icon: "🏇",
      back: (c) => `<ellipse cx="150" cy="100" rx="50" ry="38" fill="${c}"/><path d="M165 95 Q200 120 195 220 Q190 260 175 275 L155 275 Q170 240 168 180 Q165 130 155 105" fill="${c}"/><rect x="148" y="88" width="20" height="12" rx="3" fill="#ff6eb4"/>`,
      front: () => "",
    },
    {
      id: "princess",
      name: "Princess",
      icon: "👸",
      back: (c) => `<path d="M90 90 Q150 50 210 90 L220 240 Q150 270 80 240 Z" fill="${c}"/><path d="M90 90 Q120 200 100 260 M210 90 Q180 200 200 260" fill="none" stroke="${shade(c)}" stroke-width="2" opacity="0.2"/>`,
      front: (c) => `<path d="M110 98 Q150 80 190 98 L185 145 Q150 130 115 145 Z" fill="${c}"/>`,
    },
    {
      id: "short",
      name: "Short",
      icon: "⭐",
      back: (c) => `<path d="M105 95 Q150 75 195 95 L200 145 Q150 160 100 145 Z" fill="${c}"/>`,
      front: () => "",
    },
  ],

  tops: [
    {
      id: "tee",
      name: "T-Shirt",
      icon: "👕",
      render: (c) => `<path d="M115 195 L95 210 L100 235 L115 225 L115 290 L185 290 L185 225 L200 235 L205 210 L185 195 Q150 210 115 195" fill="${c}" stroke="${shade(c)}" stroke-width="1.5"/><path d="M130 220 L170 220" stroke="${lighten(c)}" stroke-width="2" opacity="0.4"/>`,
    },
    {
      id: "sparkle",
      name: "Sparkle Top",
      icon: "✨",
      render: (c) => `<path d="M112 198 L90 215 L98 240 L115 228 L115 292 L185 292 L185 228 L202 240 L210 215 L188 198 Q150 215 112 198" fill="${c}"/><text x="135" y="250" font-size="14" fill="#fff" opacity="0.8">✦</text><text x="160" y="265" font-size="12" fill="#fff" opacity="0.7">✦</text><text x="145" y="235" font-size="10" fill="#fff" opacity="0.6">✦</text>`,
    },
    {
      id: "dress-top",
      name: "Fancy Dress",
      icon: "👗",
      render: (c) => `<path d="M118 195 L100 215 L108 240 L115 230 L110 320 L190 320 L185 230 L192 240 L200 215 L182 195 Q150 205 118 195" fill="${c}"/><path d="M130 200 Q150 220 170 200" fill="none" stroke="${lighten(c)}" stroke-width="2"/><circle cx="150" cy="215" r="6" fill="#ffd93d"/>`,
    },
    {
      id: "hoodie",
      name: "Hoodie",
      icon: "🧥",
      render: (c) => `<path d="M108 192 Q150 175 192 192 L205 215 L198 295 L102 295 L95 215 Z" fill="${c}"/><path d="M108 192 Q150 160 192 192 L195 175 Q150 155 105 175 Z" fill="${shade(c)}"/><rect x="140" y="230" width="20" height="18" rx="4" fill="${shade(c)}"/>`,
    },
    {
      id: "tank",
      name: "Tank Top",
      icon: "🎽",
      render: (c) => `<path d="M125 198 L120 295 L180 295 L175 198 Q150 210 125 198" fill="${c}"/><path d="M125 198 L115 215 L120 225 M175 198 L185 215 L180 225" fill="none" stroke="${shade(c)}" stroke-width="3"/>`,
    },
    {
      id: "sweater",
      name: "Cozy Sweater",
      icon: "🧶",
      render: (c) => `<path d="M110 196 L92 218 L100 242 L115 230 L112 293 L188 293 L185 230 L200 242 L208 218 L190 196 Q150 212 110 196" fill="${c}"/><path d="M120 240 L180 240 M120 255 L180 255 M120 270 L180 270" stroke="${shade(c)}" stroke-width="1.5" opacity="0.5"/>`,
    },
  ],

  topColors: ["#ff6eb4", "#ff9ec4", "#c56cf0", "#4d96ff", "#5cd85a", "#ffd93d", "#ff7f6e", "#ffffff", "#2c3e50", "#e84393"],

  bottoms: [
    {
      id: "skirt",
      name: "Skirt",
      icon: "🩱",
      render: (c) => `<path d="M112 292 L88 370 Q150 390 212 370 L188 292 Z" fill="${c}" stroke="${shade(c)}" stroke-width="1.5"/>`,
    },
    {
      id: "tutu",
      name: "Tutu",
      icon: "🩰",
      render: (c) => `<path d="M110 290 L85 375 Q150 400 215 375 L190 290 Z" fill="${c}" opacity="0.85"/><path d="M100 310 Q150 330 200 310 M95 335 Q150 355 205 335 M90 360 Q150 380 210 360" fill="none" stroke="${lighten(c)}" stroke-width="3" opacity="0.6"/>`,
    },
    {
      id: "shorts",
      name: "Shorts",
      icon: "🩳",
      render: (c) => `<path d="M112 292 L108 340 L145 345 L150 300 L155 345 L192 340 L188 292 Z" fill="${c}"/>`,
    },
    {
      id: "jeans",
      name: "Jeans",
      icon: "👖",
      render: (c) => `<path d="M115 292 L110 400 L142 405 L148 310 L152 310 L158 405 L190 400 L185 292 Z" fill="${c}"/><path d="M148 310 L152 310" stroke="${shade(c)}" stroke-width="2"/>`,
    },
    {
      id: "leggings",
      name: "Leggings",
      icon: "🦵",
      render: (c) => `<path d="M118 292 L112 400 L142 405 L148 292 L152 292 L158 405 L188 400 L182 292 Z" fill="${c}"/>`,
    },
    {
      id: "none",
      name: "Dress Only",
      icon: "👗",
      render: () => "",
    },
  ],

  bottomColors: ["#ff6eb4", "#c56cf0", "#4d96ff", "#5cd85a", "#ffd93d", "#3498db", "#2c3e50", "#e84393", "#ffffff", "#8e44ad"],

  shoes: [
    {
      id: "sneakers",
      name: "Sneakers",
      icon: "👟",
      render: (c) => `<ellipse cx="128" cy="408" rx="22" ry="12" fill="${c}"/><ellipse cx="172" cy="408" rx="22" ry="12" fill="${c}"/><rect x="108" y="398" width="40" height="14" rx="6" fill="${c}"/><rect x="152" y="398" width="40" height="14" rx="6" fill="${c}"/><rect x="115" y="402" width="26" height="5" rx="2" fill="#fff" opacity="0.5"/><rect x="159" y="402" width="26" height="5" rx="2" fill="#fff" opacity="0.5"/>`,
    },
    {
      id: "boots",
      name: "Boots",
      icon: "🥾",
      render: (c) => `<path d="M108 385 L105 415 Q128 420 138 415 L140 385 Z" fill="${c}"/><path d="M160 385 L158 415 Q182 420 192 415 L195 385 Z" fill="${c}"/>`,
    },
    {
      id: "heels",
      name: "Heels",
      icon: "👠",
      render: (c) => `<path d="M115 400 L112 415 L135 418 L138 400 Z" fill="${c}"/><path d="M162 400 L160 415 L183 418 L186 400 Z" fill="${c}"/><line x1="125" y1="415" x2="125" y2="422" stroke="${shade(c)}" stroke-width="3"/><line x1="172" y1="415" x2="172" y2="422" stroke="${shade(c)}" stroke-width="3"/>`,
    },
    {
      id: "ballet",
      name: "Ballet",
      icon: "🩰",
      render: (c) => `<ellipse cx="128" cy="410" rx="20" ry="10" fill="${c}"/><ellipse cx="172" cy="410" rx="20" ry="10" fill="${c}"/><path d="M108 408 Q128 395 148 408" fill="none" stroke="${lighten(c)}" stroke-width="2"/><path d="M152 408 Q172 395 192 408" fill="none" stroke="${lighten(c)}" stroke-width="2"/>`,
    },
    {
      id: "rain",
      name: "Rain Boots",
      icon: "🌧️",
      render: (c) => `<path d="M106 378 L104 418 Q130 422 142 415 L144 378 Z" fill="${c}"/><path d="M156 378 L154 418 Q180 422 192 415 L194 378 Z" fill="${c}"/><rect x="108" y="378" width="34" height="8" rx="2" fill="${lighten(c)}"/><rect x="158" y="378" width="34" height="8" rx="2" fill="${lighten(c)}"/>`,
    },
    {
      id: "sandals",
      name: "Sandals",
      icon: "🩴",
      render: (c) => `<ellipse cx="128" cy="412" rx="18" ry="8" fill="${c}"/><ellipse cx="172" cy="412" rx="18" ry="8" fill="${c}"/><path d="M118 408 L138 408 M118 405 L138 405" stroke="${shade(c)}" stroke-width="2"/><path d="M162 408 L182 408 M162 405 L182 405" stroke="${shade(c)}" stroke-width="2"/>`,
    },
  ],

  shoeColors: ["#ffffff", "#ff6eb4", "#e74c3c", "#2c3e50", "#c56cf0", "#ffd93d", "#3498db", "#5cd85a", "#8b4513", "#e84393"],

  extras: [
    { id: "none", name: "None", icon: "❌", slot: "head" },
    { id: "crown", name: "Crown", icon: "👑", slot: "head", render: () => `<path d="M118 72 L128 50 L138 65 L150 42 L162 65 L172 50 L182 72 Z" fill="#ffd93d" stroke="#e8b923" stroke-width="1.5"/><circle cx="150" cy="58" r="5" fill="#ff6eb4"/><circle cx="135" cy="62" r="3" fill="#4d96ff"/><circle cx="165" cy="62" r="3" fill="#4d96ff"/>` },
    { id: "bow", name: "Big Bow", icon: "🎀", slot: "head", render: () => `<path d="M150 68 L125 55 Q115 68 125 80 Z" fill="#ff6eb4"/><path d="M150 68 L175 55 Q185 68 175 80 Z" fill="#ff6eb4"/><circle cx="150" cy="68" r="8" fill="#e84393"/>` },
    { id: "glasses", name: "Glasses", icon: "👓", slot: "face", render: () => `<circle cx="130" cy="138" r="14" fill="none" stroke="#4a2c6a" stroke-width="2.5"/><circle cx="170" cy="138" r="14" fill="none" stroke="#4a2c6a" stroke-width="2.5"/><line x1="144" y1="138" x2="156" y2="138" stroke="#4a2c6a" stroke-width="2"/>` },
    { id: "sunglasses", name: "Shades", icon: "🕶️", slot: "face", render: () => `<path d="M115 130 Q130 125 145 130 L145 145 Q130 150 115 145 Z" fill="#2c3e50"/><path d="M155 130 Q170 125 185 130 L185 145 Q170 150 155 145 Z" fill="#2c3e50"/><line x1="145" y1="137" x2="155" y2="137" stroke="#2c3e50" stroke-width="2"/>` },
    { id: "earrings", name: "Earrings", icon: "💎", slot: "face", render: () => `<circle cx="108" cy="148" r="5" fill="#ffd93d" stroke="#e8b923"/><circle cx="192" cy="148" r="5" fill="#ffd93d" stroke="#e8b923"/><circle cx="108" cy="158" r="3" fill="#ff6eb4"/><circle cx="192" cy="158" r="3" fill="#ff6eb4"/>` },
    { id: "necklace", name: "Necklace", icon: "📿", slot: "neck", render: () => `<path d="M125 178 Q150 200 175 178" fill="none" stroke="#ffd93d" stroke-width="2.5"/><circle cx="150" cy="192" r="6" fill="#ff6eb4" stroke="#ffd93d" stroke-width="1.5"/>` },
    { id: "purse", name: "Purse", icon: "👜", slot: "hand", render: () => `<rect x="195" y="250" width="32" height="28" rx="6" fill="#ff6eb4" stroke="#e84393"/><path d="M205 250 Q211 238 217 250" fill="none" stroke="#e84393" stroke-width="2"/><circle cx="211" cy="265" r="3" fill="#ffd93d"/>` },
    { id: "wand", name: "Wand", icon: "🪄", slot: "hand", render: () => `<line x1="88" y1="260" x2="88" y2="310" stroke="#e8b923" stroke-width="4" stroke-linecap="round"/><polygon points="88,255 82,268 94,268" fill="#ffd93d"/><text x="78" y="252" font-size="12" fill="#c56cf0">✦</text>` },
    { id: "wings", name: "Fairy Wings", icon: "🧚", slot: "back", render: () => `<path d="M150 220 Q90 180 75 230 Q90 280 150 250" fill="#a8edea" opacity="0.7" stroke="#5cd85a" stroke-width="1"/><path d="M150 220 Q210 180 225 230 Q210 280 150 250" fill="#ffc8f0" opacity="0.7" stroke="#ff9ff3" stroke-width="1"/>` },
  ],

  scenes: [
    { id: "pink", name: "Pink Room", css: "linear-gradient(180deg, #fff0f8 0%, #ffe0f0 100%)" },
    { id: "castle", name: "Castle", css: "linear-gradient(180deg, #f0e6ff 0%, #d4c8ff 50%, #e8d4ff 100%)" },
    { id: "beach", name: "Beach", css: "linear-gradient(180deg, #87ceeb 0%, #b8e0f8 60%, #f5deb3 100%)" },
    { id: "garden", name: "Garden", css: "linear-gradient(180deg, #c8f5d8 0%, #e8ffc8 50%, #fff5c8 100%)" },
    { id: "stars", name: "Starry Night", css: "linear-gradient(180deg, #1a1a4e 0%, #4a2c6a 100%)" },
    { id: "rainbow", name: "Rainbow", css: "linear-gradient(180deg, #ffc8e8, #ffe566, #c8f0ff, #c8f5d8)" },
    { id: "party", name: "Party", css: "linear-gradient(135deg, #ff6eb4, #c56cf0, #4d96ff)" },
    { id: "candy", name: "Candy Land", css: "linear-gradient(180deg, #ffb8d4 0%, #ffd4f0 50%, #fff0a8 100%)" },
  ],

  body: (skin, eye, nail) => {
    const lip = "#d4847a";
    return `
      <ellipse cx="150" cy="250" rx="42" ry="55" fill="${skin}"/>
      <ellipse cx="118" cy="248" rx="14" ry="38" fill="${skin}" transform="rotate(-8 118 248)"/>
      <ellipse cx="182" cy="248" rx="14" ry="38" fill="${skin}" transform="rotate(8 182 248)"/>
      <ellipse cx="150" cy="130" rx="58" ry="62" fill="${skin}"/>
      <ellipse cx="150" cy="155" rx="48" ry="50" fill="${skin}"/>
      <ellipse cx="130" cy="138" rx="12" ry="14" fill="#fff"/>
      <ellipse cx="170" cy="138" rx="12" ry="14" fill="#fff"/>
      <circle cx="132" cy="140" r="7" fill="${eye}"/>
      <circle cx="172" cy="140" r="7" fill="${eye}"/>
      <circle cx="134" cy="137" r="3" fill="#fff"/>
      <circle cx="174" cy="137" r="3" fill="#fff"/>
      <ellipse cx="150" cy="152" rx="4" ry="3" fill="${shade(skin)}"/>
      <path d="M140 168 Q150 178 160 168" fill="none" stroke="${lip}" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="108" cy="285" rx="8" ry="6" fill="${skin}"/>
      <ellipse cx="192" cy="285" rx="8" ry="6" fill="${skin}"/>
      ${nail !== "transparent" ? `<ellipse cx="104" cy="288" rx="4" ry="3" fill="${nail}"/><ellipse cx="196" cy="288" rx="4" ry="3" fill="${nail}"/>` : ""}
    `;
  },

  makeup: (blush, lip, shadow) => {
    let svg = "";
    if (blush !== "transparent") {
      svg += `<ellipse cx="122" cy="158" rx="14" ry="8" fill="${blush}" opacity="0.45"/><ellipse cx="178" cy="158" rx="14" ry="8" fill="${blush}" opacity="0.45"/>`;
    }
    if (shadow !== "transparent") {
      svg += `<ellipse cx="130" cy="132" rx="16" ry="10" fill="${shadow}" opacity="0.35"/><ellipse cx="170" cy="132" rx="16" ry="10" fill="${shadow}" opacity="0.35"/>`;
    }
    if (lip !== "transparent") {
      svg += `<path d="M140 168 Q150 176 160 168 Q150 172 140 168" fill="${lip}" opacity="0.75"/>`;
    }
    return svg;
  },
};

function shade(hex) {
  if (!hex || hex === "transparent" || hex === "rainbow") return "#333";
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (n >> 16) - 30);
  const g = Math.max(0, ((n >> 8) & 0xff) - 30);
  const b = Math.max(0, (n & 0xff) - 30);
  return `rgb(${r},${g},${b})`;
}

function lighten(hex) {
  if (!hex || hex === "transparent" || hex === "rainbow") return "#fff";
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, (n >> 16) + 40);
  const g = Math.min(255, ((n >> 8) & 0xff) + 40);
  const b = Math.min(255, (n & 0xff) + 40);
  return `rgb(${r},${g},${b})`;
}

function hairColor(c) {
  if (c === "rainbow") return "url(#rainbowHair)";
  return c;
}

window.LILI_SHADE = shade;
window.LILI_LIGHTEN = lighten;
window.LILI_HAIR_COLOR = hairColor;
