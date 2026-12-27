// Chibi Love Story — SVG blocky character parts for HyperFrames
// 1080×1920 vertical canvas

// Base circle shape for chibi heads
export function circle(x, y, r, color) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" />`;
}

// Base ear shape
export function pointyEar(x, y, color) {
  return `<polygon points="${x},${y} ${x-8},${y+12} ${x+8},${y+12}" fill="${color}" />`;
}

// Cat ear shape
export function catEar(x, y, color) {
  return `<polygon points="${x},${y} ${x-5},${y-15} ${x+5},${y-15}" fill="${color}" />`;
}

// Fox ear shape
export function foxEar(x, y, color) {
  return `<polygon points="${x},${y} ${x-6},${y-10} ${x+6},${y-10}" fill="${color}" />`;
}

// Nose shape
export function nose(x, y, size, color) {
  return `<circle cx="${x}" cy="${y}" r="${size}" fill="${color}" />`;
}

// Whiskers
export function whiskers(x, y, color) {
  return `
    <line x1="${x-15}" y1="${y}" x2="${x-5}" y2="${y}" stroke="${color}" stroke-width="2" />
    <line x1="${x+15}" y1="${y}" x2="${x+5}" y2="${y}" stroke="${color}" stroke-width="2" />
    <line x1="${x-20}" y1="${y+5}" x2="${x-10}" y2="${y+5}" stroke="${color}" stroke-width="2" />
    <line x1="${x+20}" y1="${y+5}" x2="${x+10}" y2="${y+5}" stroke="${color}" stroke-width="2" />
  `;
}

// Big sparkling eyes
export function sparklingEyes(x, y, scleraColor, irisColor, highlightColor) {
  return `
    <g>
      <circle cx="${x - 20}" cy="${y}" r="25" fill="${scleraColor}" />
      <circle cx="${x - 20}" cy="${y}" r="18" fill="${irisColor}" />
      <circle cx="${x - 22}" cy="${y - 5}" r="5" fill="${highlightColor}" /> <!-- left highlight -->
      <circle cx="${x + 20}" cy="${y}" r="25" fill="${scleraColor}" />
      <circle cx="${x + 20}" cy="${y}" r="18" fill="${irisColor}" />
      <circle cx="${x + 22}" cy="${y - 5}" r="5" fill="${highlightColor}" /> <!-- right highlight -->
    </g>
  `;
}

// Blush circles
export function blush(x, y, radius, color) {
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}" />`;
}

// Mouth shapes
export function mouth_happy(x, y, width, color) {
  return `<path d="M${x - width/2},${y + width/4} C${x},${y} ${x + width/2},${y + width/4}" stroke="${color}" stroke-width="3" fill="none" />`;
}

export function mouth_surprised(x, y, width, color) {
  return `<circle cx="${x}" cy="${y}" r="${width/4}" fill="${color}" />`;
}

export function mouth_embarrassed(x, y, width, color) {
  return `<path d="M${x - width/3},${y} L${x},${y + width/3} L${x + width/3},${y}" stroke="${color}" stroke-width="2" fill="none" />`;
}

// Eye expressions
export function happyEyes(x, y, sclera, iris, highlight) {
  return sparklingEyes(x, y, sclera, iris, highlight);
}

export function surprisedEyes(x, y, sclera, iris, highlight) {
  // Wider eyes
  return `
    <g>
      <circle cx="${x - 20}" cy="${y}" r="30" fill="${sclera}" />
      <circle cx="${x - 20}" cy="${y}" r="20" fill="${iris}" />
      <circle cx="${x - 22}" cy="${y - 8}" r="6" fill="${highlight}" />
      <circle cx="${x + 20}" cy="${y}" r="30" fill="${sclera}" />
      <circle cx="${x + 20}" cy="${y}" r="20" fill="${iris}" />
      <circle cx="${x + 22}" cy="${y - 8}" r="6" fill="${highlight}" />
    </g>
  `;
}

export function embarrassedEyes(x, y, sclera, iris, highlight) {
  // Closed/squinting eyes
  return `
    <g>
      <path d="M${x - 25},${y + 8} Q${x - 15},${y + 20} ${x - 5},${y + 8}" fill="${sclera}" />
      <path d="M${x + 25},${y + 8} Q${x + 15},${y + 20} ${x + 5},${y + 8}" fill="${sclera}" />
      <circle cx="${x - 20}" cy="${y}" r="15" fill="${iris}" />
      <circle cx="${x + 20}" cy="${y}" r="15" fill="${iris}" />
      <ellipse cx="${x - 20}" cy="${y - 3}" rx="4" ry="2" fill="${highlight}" />
      <ellipse cx="${x + 20}" cy="${y - 3}" rx="4" ry="2" fill="${highlight}" />
    </g>
  `;
}

// Heart shape
export function heartShape(cx, cy, size) {
  return `
    <path d="M${cx},${cy - size}
     Q${cx - size/2},${cy - size/4} ${cx - size},${cy + size/4}
     Q${cx - size/2},${cy + size/2} ${cx},${cy + size}
     Q${cx + size/2},${cy + size/2} ${cx + size},${cy + size/4}
     Q${cx + size/2},${cy - size/4} ${cx},${cy - size}"
         fill="none" stroke="${size > 0 ? 'red' : 'pink'}" stroke-width="${size > 0 ? 3 : 2}" />
  `;
}

// Flower pin
export function flowerPin(x, y, size) {
  return `
    <g>
      <circle cx="${x}" cy="${y}" r="${size/3}" fill="#FF69B4" />
      <polygon points="${x - size},${y} ${x},${y - size} ${x + size},${y}" fill="#FF69B4" />
    </g>
  `;
}

// Hanbok collar
export function hanbokCollar(x, y, width, height, color) {
  return `
    <path d="M${x - width/2},${y} L${x - width/4},${y + height/2} L${x + width/4},${y + height/2} L${x + width/2},${y} Z"
        fill="${color}" />
  `;
}

// Street background elements
export function buildStreet() {
  // Simple street line
  return `<rect x="0" y="1600" width="1080" height="120" fill="#E0E0E0" />`;
}

export function buildBlossomTree(x, y) {
  // Simple tree with blossoms
  const cherryBlossom = '#FF69B4';
  return `
    <g>
      <circle cx="${x}" cy="${y - 100}" r="30" fill="#7B3F00"/> <!-- trunk -->
      <g fill="${cherryBlossom}">
        ${Array.from({length: 20}, (_, i) => {
          const angle = (i / 20) * Math.PI * 2;
          const radius = 50 + Math.random() * 30;
          const bx = x + Math.cos(angle) * radius;
          const by = y + Math.sin(angle) * radius;
          return `<circle cx="${bx}" cy="${by}" r="4" />`;
        }).join('')}
      </g>
    </g>
  `;
}

// Background night sky with moon
export function nightSky() {
  return `
    <rect width="1080" height="1920" fill="#4A148C" />
    <circle cx="600" cy="100" r="50" fill="#FFD700" />
  `;
}

// Soft lighting gradient
export function softLighting() {
  return `<rect width="1080" height="1920" fill="rgba(255,255,255,0.03)" />`;
}

// Full moon
export function fullMoon(cx, cy, r, fill) {
  const defaultFill = '#FFF8DC';
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill || defaultFill}" />`;
}

// Kawaii decorative elements
export function kawaiiStars() {
  // Colors hardcoded inside
  return `
    <g fill="#FFF">
      ${Array.from({length: 15}, (_, i) => {
        const x = 100 + Math.random() * 980;
        const y = 50 + Math.random() * 200;
        const size = 2 + Math.random() * 3;
        return `<polygon points="${x},${y} ${x-5},${y+8} ${x+5},${y+8}" />`;
      }).join('')}
    </g>
  `;
}

// Cherry blossom petal
export function cherryPetal(x, y, color) {
  return `<polygon points="${x},${y} ${x-3},{y+8} ${x+3},{y+8}" fill="${color || '#FF69B4'}" />`;
}

// Toilet sign
export function toiletSign(x, y, w, h) {
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFFFFF" />
    <path d="M${x},${y} L${x+w},${y}" stroke="#000" stroke-width="2"/>
    <path d="M${x},${y+h} L${x+w},${y+h}" stroke="#000" stroke-width="2"/>
    <text x="${x + w/2}" y="${y + h/2}" font-family="sans-serif" font-size="12" fill="#000" text-anchor="middle">WC</text>
  `;
}
