/* Vaali Interiors — original SVG cutout illustrations (no external images) */
{
let n = 0;
const uid = p => p + (++n);

/* each piece returns inner SVG drawn in its own box; sv() wraps it */
const P = {
  chair(c = '#EFE6DA') {
    const id = uid('bc');
    return {vb: '0 0 200 200', g: `
      <defs><pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#000" opacity=".07"/><circle cx="5.5" cy="5" r="1" fill="#fff" opacity=".5"/></pattern></defs>
      <path d="M52 186 L60 140 M148 186 L140 140" stroke="#6B4A2F" stroke-width="8" stroke-linecap="round"/>
      <path d="M38 124 C26 62 58 26 100 26 C142 26 174 62 162 124 Z" fill="${c}"/>
      <path d="M38 124 C26 62 58 26 100 26 C142 26 174 62 162 124 Z" fill="url(#${id})"/>
      <rect x="26" y="104" width="148" height="46" rx="23" fill="${c}"/>
      <rect x="26" y="104" width="148" height="46" rx="23" fill="url(#${id})"/>
      <path d="M40 118 Q100 104 160 118" stroke="#000" stroke-opacity=".08" stroke-width="3" fill="none"/>`};
  },
  lamp() {
    const id = uid('lg');
    return {vb: '0 0 220 300', g: `
      <defs><radialGradient id="${id}" cx="50%" cy="0%" r="80%"><stop offset="0" stop-color="#FFE7B8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE7B8" stop-opacity="0"/></radialGradient></defs>
      <path d="M150 96 L120 220 L196 220 Z" fill="url(#${id})" opacity=".55"/>
      <path d="M58 286 L58 140 Q58 40 156 62" stroke="#B08D57" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="58" cy="288" rx="34" ry="8" fill="#2B231D"/>
      <path d="M122 104 Q156 40 190 104 Z" fill="#F4E8D4"/>
      <path d="M122 104 Q156 40 190 104" stroke="#000" stroke-opacity=".1" stroke-width="2" fill="none"/>
      <ellipse cx="156" cy="104" rx="34" ry="5" fill="#FFF3D6"/>`};
  },
  plant() {
    const L = [[80,70,-30],[60,90,-55],[100,85,30],[70,50,-10],[95,55,20],[50,120,-70],[110,115,60],[85,32,5],[62,70,-40],[105,70,45],[78,100,-5],[118,92,50],[45,95,-60]];
    const cols = ['#7E8B64','#93A077','#66734F','#A3AE88'];
    return {vb: '0 0 160 260', g: `
      <path d="M80 200 Q78 140 80 40 M80 160 Q60 130 52 110 M80 150 Q100 120 112 100 M80 120 Q70 90 66 60 M80 110 Q92 80 98 60" stroke="#6B5A43" stroke-width="2.4" fill="none"/>
      ${L.map(([x,y,r],i)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="20" fill="${cols[i%4]}" transform="rotate(${r} ${x} ${y})"/>`).join('')}
      <path d="M44 196 H116 L108 250 Q106 256 100 256 H60 Q54 256 52 250 Z" fill="#D9CFC2"/>
      <path d="M44 196 H116 L114 208 H46 Z" fill="#C8BBAA"/>`};
  },
  sofa(c = '#C9A887') {
    return {vb: '0 0 340 170', g: `
      <rect x="40" y="148" width="10" height="18" rx="3" fill="#3A2C21"/><rect x="290" y="148" width="10" height="18" rx="3" fill="#3A2C21"/>
      <rect x="26" y="30" width="288" height="92" rx="46" fill="${c}"/>
      <rect x="26" y="30" width="288" height="92" rx="46" fill="#fff" opacity=".08"/>
      <rect x="10" y="80" width="86" height="72" rx="36" fill="${c}"/>
      <rect x="244" y="80" width="86" height="72" rx="36" fill="${c}"/>
      <rect x="60" y="96" width="220" height="56" rx="26" fill="${c}"/>
      <rect x="60" y="96" width="220" height="56" rx="26" fill="#000" opacity=".06"/>
      <path d="M170 98 V150" stroke="#000" stroke-opacity=".1" stroke-width="2"/>
      <rect x="86" y="62" width="62" height="44" rx="18" fill="#EFE6DA" transform="rotate(-8 117 84)"/>
      <rect x="196" y="64" width="56" height="40" rx="16" fill="#6B4A2F" transform="rotate(7 224 84)"/>`};
  },
  table() {
    return {vb: '0 0 140 130', g: `
      <rect x="22" y="34" width="96" height="88" rx="6" fill="#DCCBB2"/>
      <path d="M22 60 H118 M22 86 H118" stroke="#C9B597" stroke-width="2"/>
      <ellipse cx="70" cy="34" rx="48" ry="12" fill="#E9DCC7"/>
      <ellipse cx="70" cy="122" rx="48" ry="8" fill="#C9B597"/>`};
  },
  vase() {
    return {vb: '0 0 120 220', g: `
      <path d="M60 110 Q50 60 30 20 M60 100 Q70 50 96 14 M58 90 Q40 70 20 66" stroke="#5E4F3C" stroke-width="2" fill="none"/>
      ${[[30,20],[38,36],[46,52],[96,14],[86,28],[78,44],[20,66],[32,70]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="9" fill="${i%2?'#A3AE88':'#7E8B64'}" transform="rotate(${i*37} ${x} ${y})"/>`).join('')}
      <path d="M60 104 C20 110 22 200 46 210 H74 C98 200 100 110 60 104 Z" fill="#2B2420"/>
      <ellipse cx="60" cy="106" rx="12" ry="4" fill="#4A3D32"/>`};
  },
  pendant() {
    return {vb: '0 0 120 200', g: `
      <path d="M60 0 V96" stroke="#2B2420" stroke-width="2"/>
      <path d="M18 140 Q18 96 60 96 Q102 96 102 140 Z" fill="#B08D57"/>
      <ellipse cx="60" cy="140" rx="42" ry="6" fill="#FFE7B8"/>
      <path d="M30 146 L10 200 H110 L90 146 Z" fill="#FFE7B8" opacity=".25"/>`};
  },
  bed() {
    return {vb: '0 0 360 220', g: `
      <path d="M40 150 V70 Q40 10 180 10 Q320 10 320 70 V150 Z" fill="#B9A58C"/>
      <path d="M60 150 V78 Q60 30 180 30 Q300 30 300 78 V150" stroke="#000" stroke-opacity=".08" stroke-width="3" fill="none"/>
      <rect x="20" y="120" width="320" height="70" rx="16" fill="#EFE6DA"/>
      <rect x="20" y="150" width="320" height="56" rx="14" fill="#D8C3A8"/>
      <rect x="70" y="96" width="90" height="40" rx="16" fill="#F7F1E8"/><rect x="200" y="96" width="90" height="40" rx="16" fill="#F7F1E8"/>
      <path d="M20 168 H340" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>`};
  },
  island() {
    return {vb: '0 0 360 240', g: `
      <rect x="20" y="10" width="320" height="70" rx="6" fill="#6B4A2F"/>
      ${[0,1,2,3].map(i=>`<rect x="${26+i*79}" y="16" width="73" height="58" rx="4" fill="#7A5636"/><rect x="${56+i*79}" y="40" width="14" height="3" rx="1.5" fill="#CFAE78"/>`).join('')}
      <rect x="40" y="120" width="280" height="22" rx="4" fill="#EDE6DC"/>
      <rect x="50" y="142" width="260" height="80" rx="4" fill="#2F2A26"/>
      ${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<rect x="${54+i*20}" y="146" width="14" height="72" rx="3" fill="#3A332E"/>`).join('')}
      <path d="M90 222 V236 M270 222 V236" stroke="#2F2A26" stroke-width="6"/>`};
  },
  desk() {
    return {vb: '0 0 300 220', g: `
      <rect x="20" y="96" width="260" height="14" rx="5" fill="#6B4A2F"/>
      <path d="M40 110 L30 214 M260 110 L270 214" stroke="#2B2420" stroke-width="6" stroke-linecap="round"/>
      <rect x="110" y="40" width="80" height="54" rx="6" fill="#2B2420"/><rect x="144" y="94" width="12" height="4" fill="#2B2420"/>
      <rect x="114" y="44" width="72" height="44" rx="3" fill="#CFDCD8"/>
      <path d="M220 96 L232 70 L250 70" stroke="#B08D57" stroke-width="3" fill="none"/><path d="M240 62 Q252 50 264 62 Z" fill="#B08D57"/>`};
  },
  wardrobe() {
    return {vb: '0 0 200 260', g: `
      <rect x="20" y="10" width="160" height="236" rx="8" fill="#DCCBB2"/>
      <path d="M100 10 V246" stroke="#C3AD8D" stroke-width="3"/>
      <path d="M36 26 Q36 20 60 20 Q84 20 84 26 V230 H36 Z" fill="#E9DCC7"/>
      <path d="M116 26 Q116 20 140 20 Q164 20 164 26 V230 H116 Z" fill="#E9DCC7"/>
      <rect x="88" y="110" width="4" height="40" rx="2" fill="#9C7942"/><rect x="108" y="110" width="4" height="40" rx="2" fill="#9C7942"/>
      <rect x="30" y="246" width="12" height="10" fill="#6B4A2F"/><rect x="158" y="246" width="12" height="10" fill="#6B4A2F"/>`};
  },
  dining() {
    return {vb: '0 0 320 200', g: `
      <path d="M60 80 Q60 40 90 40 Q120 40 120 80 V120 H60 Z" fill="#C9A887"/><path d="M200 80 Q200 40 230 40 Q260 40 260 80 V120 H200 Z" fill="#C9A887"/>
      <path d="M66 120 L60 190 M114 120 L120 190 M206 120 L200 190 M254 120 L260 190" stroke="#6B4A2F" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="160" cy="104" rx="120" ry="18" fill="#E9DCC7"/>
      <path d="M150 110 Q140 150 130 190 H190 Q180 150 170 110 Z" fill="#DCCBB2"/>
      <path d="M150 104 Q146 70 160 60 Q174 70 170 104 Z" fill="#2B2420"/>`};
  },
  mirror() {
    return {vb: '0 0 140 240', g: `
      <path d="M10 236 V70 Q10 6 70 6 Q130 6 130 70 V236 Z" fill="#B08D57"/>
      <path d="M20 228 V72 Q20 16 70 16 Q120 16 120 72 V228 Z" fill="#E6EDEB"/>
      <path d="M40 60 L80 30 M40 100 L100 50" stroke="#fff" stroke-width="6" opacity=".6"/>`};
  },
  shelf() {
    return {vb: '0 0 200 220', g: `
      ${[0,1,2].map(i=>`<rect x="10" y="${40+i*70}" width="180" height="8" rx="3" fill="#6B4A2F"/>`).join('')}
      <rect x="24" y="8" width="12" height="32" fill="#B9785A"/><rect x="38" y="14" width="10" height="26" fill="#7F8F78"/><rect x="50" y="4" width="14" height="36" fill="#2F2A26"/>
      <circle cx="140" cy="24" r="16" fill="#D9CFC2"/>
      <rect x="120" y="82" width="40" height="28" rx="14" fill="#C9A887"/><rect x="30" y="74" width="16" height="36" rx="8" fill="#2B2420"/>
      <rect x="40" y="150" width="60" height="30" rx="4" fill="#EFE6DA"/><circle cx="150" cy="160" r="20" fill="#A3AE88"/>`};
  }
};

const sv = (p, cls = '') => `<svg viewBox="${p.vb}" class="${cls}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${p.g}</svg>`;
const put = (p, x, y, w) => {
  const [, , vw] = p.vb.split(' ').map(Number);
  const s = w / vw;
  return `<g transform="translate(${x} ${y}) scale(${s})">${p.g}</g>`;
};

const PAL = {
  warm: {wall: '#E8D8C3', wall2: '#DEC9AF', floor: '#C7A986', sky: ['#F9E7C8', '#EFC9A0']},
  sage: {wall: '#D6DACB', wall2: '#C5CBB7', floor: '#B89B79', sky: ['#F4EEDD', '#D8E0CC']},
  blush: {wall: '#EBD3C2', wall2: '#DFC0AA', floor: '#BE9C7B', sky: ['#FBEAD8', '#EFC2A6']},
  dusk: {wall: '#2E2621', wall2: '#251E1A', floor: '#5A4535', sky: ['#E9B98A', '#8E6A55']}
};

/* a whole room, 400x500 */
function scene(kind = 'living', palName = 'warm') {
  const p = PAL[palName] || PAL.warm, g = uid('sky'), b = uid('beam');
  const base = `
    <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient>
    <linearGradient id="${b}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4DF" stop-opacity=".55"/><stop offset="1" stop-color="#FFF4DF" stop-opacity="0"/></linearGradient></defs>
    <rect width="400" height="500" fill="${p.wall}"/>
    <rect x="0" y="0" width="140" height="380" fill="${p.wall2}"/>
    <path d="M190 330 V130 Q190 60 260 60 Q330 60 330 130 V330 Z" fill="url(#${g})"/>
    <path d="M260 60 V330 M190 200 H330" stroke="${p.wall}" stroke-width="5"/>
    <circle cx="300" cy="120" r="20" fill="#FFF6E4" opacity=".7"/>
    <path d="M190 330 L330 330 L240 500 L40 500 Z" fill="url(#${b})"/>
    <rect y="380" width="400" height="120" fill="${p.floor}"/>
    <rect y="376" width="400" height="6" fill="#000" opacity=".08"/>`;
  const k = {
    living: put(P.lamp(), 10, 150, 130) + `<ellipse cx="200" cy="450" rx="170" ry="26" fill="#EFE6DA" opacity=".8"/>` + put(P.sofa('#C9A887'), 60, 330, 280) + put(P.table(), 300, 380, 70) + put(P.plant(), 330, 250, 80) + `<rect x="40" y="110" width="80" height="100" rx="4" fill="#F7F1E8"/><circle cx="80" cy="160" r="26" fill="#B9785A" opacity=".8"/>`,
    bedroom: put(P.pendant(), 40, 0, 70) + put(P.pendant(), 290, 0, 70) + put(P.bed(), 30, 290, 340) + put(P.plant(), 5, 300, 60) + `<rect x="330" y="380" width="60" height="50" rx="6" fill="#6B4A2F"/>`,
    kitchen: put(P.pendant(), 110, 0, 60) + put(P.pendant(), 230, 0, 60) + put(P.island(), 20, 290, 360) + put(P.vase(), 270, 260, 40),
    office: put(P.shelf(), 10, 120, 150) + put(P.desk(), 120, 270, 260) + put(P.chair('#2F2A26'), 180, 350, 120) + put(P.plant(), 20, 320, 70),
    dining: put(P.pendant(), 160, 0, 80) + put(P.dining(), 40, 300, 320) + put(P.mirror(), 40, 120, 70) + put(P.plant(), 330, 300, 60),
    wardrobe: put(P.wardrobe(), 30, 160, 170) + put(P.mirror(), 230, 170, 60) + put(P.chair('#D8C3A8'), 250, 340, 130)
  };
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${base}${k[kind] || k.living}</svg>`;
}

window.ART = {P, sv, scene, KINDS: ['living', 'bedroom', 'kitchen', 'dining', 'office', 'wardrobe'], PALS: Object.keys(PAL)};
}
