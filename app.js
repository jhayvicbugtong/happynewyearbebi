/* ==========================================================================
   Cute Digital Flower Bouquet Gift — Interactive Script
   Faithfully illustrates the reference pastel pink peony rose & gypsophila bouquet
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Sweet New Year Whisper Notes when Tapping Roses ---------- */
  const ROSE_WHISPERS = [
    'Happy New Year! ✨',
    'Wishing you the sweetest year ahead ♥',
    'So grateful for you this year',
    'Here’s to new memories together ✨',
    'May this year be gentle and bright ✿',
    'Cheers to another lovely year ♥',
    'Sending you warm New Year hugs ♥',
    'You made my year brighter ✨'
  ];

  /* ---------- Gift Letter State ---------- */
  let isLiked = false;
  let whisperTimer = null;
  let toastTimer = null;
  let whisperIdx = 0;

  /* ---------- DOM References ---------- */
  const openingScreen = document.getElementById('openingScreen');
  const openGiftBtn = document.getElementById('openGiftBtn');
  const openingBoxTrigger = document.getElementById('openingBoxTrigger');
  const giftStage = document.getElementById('giftStage');
  const floatingDock = document.getElementById('floatingDock');

  const petalsLayer = document.getElementById('petalsLayer');
  const giftBouquetSvg = document.getElementById('giftBouquetSvg');
  const whisperBubble = document.getElementById('whisperBubble');

  const dockMusicBtn = document.getElementById('dockMusicBtn');
  const dockHeartBtn = document.getElementById('dockHeartBtn');
  const dockEnvelopeBtn = document.getElementById('dockEnvelopeBtn');
  const dockBadge = document.getElementById('dockBadge');

  const letterModal = document.getElementById('letterModal');
  const closeLetterModalBtn = document.getElementById('closeLetterModalBtn');
  const toastEl = document.getElementById('toast');

  /* ---------- Helpers ---------- */
  function seeded(n) {
    const x = Math.sin(n * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  }

  function showToast(text) {
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function showWhisper(text) {
    whisperBubble.textContent = text;
    whisperBubble.hidden = false;
    whisperBubble.style.animation = 'none';
    // Trigger reflow for crisp replay
    void whisperBubble.offsetWidth;
    whisperBubble.style.animation = '';
    clearTimeout(whisperTimer);
    whisperTimer = setTimeout(() => {
      whisperBubble.hidden = true;
    }, 2600);
  }

  /* ---------- Build the Lush, Cute Pastel Pink Peony Rose & Gypsophila Bouquet ---------- */
  function buildOrganicPetal(angleDeg, rx, ry, dist, fill, stroke, opacity = 1) {
    // Heart-cupped organic rose petal shape with gently scalloped top edge
    return `
      <g transform="rotate(${angleDeg}) translate(0 ${-dist})">
        <path
          d="M0 ${ry} C${-rx * 1.15} ${ry * 0.65}, ${-rx * 1.1} ${-ry * 0.65}, ${-rx * 0.35} ${-ry * 0.92} Q0 ${-ry * 1.08}, ${rx * 0.35} ${-ry * 0.92} C${rx * 1.1} ${-ry * 0.65}, ${rx * 1.15} ${ry * 0.65}, 0 ${ry} Z"
          fill="${fill}"
          stroke="${stroke}"
          stroke-width="0.7"
          opacity="${opacity}"
        />
      </g>
    `;
  }

  function renderCuppedRose(x, y, scale, rot, variant, idx) {
    if (variant === 'open') {
      // Softly opened pastel pink peony-garden rose with ruffled petals & golden stamen heart
      const outer = [0, 60, 120, 180, 240, 300]
        .map((a) => buildOrganicPetal(a + 10, 15, 16, 13, 'url(#petalSoftOuter)', '#E5AEC0', 0.97))
        .join('');
      const mid = [30, 102, 174, 246, 318]
        .map((a) => buildOrganicPetal(a, 12.5, 13.5, 8.5, 'url(#petalBlushMid)', '#E1A0B5', 0.96))
        .join('');
      const inner = [0, 72, 144, 216, 288]
        .map((a) => buildOrganicPetal(a + 18, 9, 9.5, 5.2, 'url(#petalCreamInner)', '#DC93AB', 0.95))
        .join('');
      // Tiny luminous golden-honey stamens
      const stamens = [0, 45, 90, 135, 180, 225, 270, 315]
        .map((a, sIdx) => {
          const rad = (a * Math.PI) / 180;
          const dist = sIdx % 2 === 0 ? 5.2 : 3.2;
          const sx = (Math.cos(rad) * dist).toFixed(1);
          const sy = (Math.sin(rad) * dist).toFixed(1);
          return `<circle cx="${sx}" cy="${sy}" r="${sIdx % 2 === 0 ? 1.5 : 1.2}" fill="${sIdx % 2 === 0 ? '#F3C87F' : '#FFF1CC'}" />`;
        })
        .join('');

      return `
        <g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})" filter="url(#roseSoftDrop)">
          <g class="rose-bloom" data-rose-index="${idx}">
            <circle cx="0" cy="2" r="24" fill="#E8B0C2" opacity="0.28" />
            ${outer}
            ${mid}
            ${inner}
            <circle cx="0" cy="0" r="6.8" fill="url(#roseHeartGlow)" />
            ${stamens}
            <circle cx="0" cy="0" r="2.2" fill="#E3A557" />
          </g>
        </g>
      `;
    }

    if (variant === 'bud') {
      // Adorable plump, tightly cupped marshmallow-pink rosebud (like center buds in reference photo)
      return `
        <g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})" filter="url(#roseSoftDrop)">
          <g class="rose-bloom" data-rose-index="${idx}">
            <!-- Soft cupped outer cradle petals -->
            <path d="M-21 4 C-23 -13, -8 -25, 0 -24 C8 -25, 23 -13, 21 4 C19 19, 8 24, 0 24 C-8 24, -19 19, -21 4 Z" fill="url(#petalSoftOuter)" stroke="#E3ACC0" stroke-width="0.8" />
            <path d="M-19 2 C-17 -14, -4 -22, 6 -16 C12 -12, 12 8, 2 18 C-9 21, -19 14, -19 2 Z" fill="url(#petalBlushMid)" stroke="#E2A4B8" stroke-width="0.7" opacity="0.92" />
            <path d="M19 2 C17 -14, 4 -22, -6 -16 C-12 -12, -12 8, -2 18 C9 21, 19 14, 19 2 Z" fill="url(#petalPearlLight)" stroke="#E5B0C2" stroke-width="0.7" opacity="0.88" />
            <!-- Plush cupped top crown -->
            <ellipse cx="0" cy="-7" rx="12" ry="8.5" fill="url(#petalCreamInner)" stroke="#DF9FB4" stroke-width="0.8" />
            <path d="M-7 -7 C-7 -12, 7 -12, 7 -7 C7 -3, -5 -2, -5 -6 C-5 -8.5, 4 -8.5, 4 -6" fill="none" stroke="#D589A3" stroke-width="1.35" stroke-linecap="round" />
            <!-- Pearlescent highlight kiss -->
            <ellipse cx="-6" cy="-12" rx="4.5" ry="2.2" transform="rotate(-22 -6 -12)" fill="#FFFFFF" opacity="0.58" />
          </g>
        </g>
      `;
    }

    // Lush, puffy cupped pastel-pink peony rose (hero bloom modeled on reference photo)
    const outer = [0, 52, 104, 156, 208, 260, 312]
      .map((a) => buildOrganicPetal(a, 15.5, 16.5, 12.5, 'url(#petalSoftOuter)', '#E4AEC1', 0.96))
      .join('');
    const mid = [24, 96, 168, 240, 312]
      .map((a) => buildOrganicPetal(a, 13, 14, 8, 'url(#petalBlushMid)', '#E09FB5', 0.95))
      .join('');
    const inner = [0, 72, 144, 216, 288]
      .map((a) => buildOrganicPetal(a + 14, 9.5, 10, 4.2, 'url(#petalPearlLight)', '#DC96AE', 0.95))
      .join('');

    return `
      <g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})" filter="url(#roseSoftDrop)">
        <g class="rose-bloom" data-rose-index="${idx}">
          <circle cx="0" cy="2" r="24" fill="#E6AEBE" opacity="0.25" />
          ${outer}
          ${mid}
          ${inner}
          <!-- Tightly curled romantic rosette core -->
          <circle cx="0" cy="-1" r="9.8" fill="url(#petalCreamInner)" stroke="#DF9BB2" stroke-width="0.75" />
          <path d="M-6.5 -1 C-6.5 -7.5, 6.5 -7.5, 6.5 -1 C6.5 4.8, -4.8 5.2, -4.8 0.2 C-4.8 -3.5, 3.8 -3.5, 3.8 0 C3.8 2.2, -1.8 2.4, -1.8 0.5" fill="none" stroke="#D3859F" stroke-width="1.4" stroke-linecap="round" />
          <!-- Soft luminous sheen -->
          <ellipse cx="-7" cy="-9" rx="5.5" ry="2.6" transform="rotate(-28 -7 -9)" fill="#FFFFFF" opacity="0.52" />
        </g>
      </g>
    `;
  }

  function renderTinyGypsoBlossom(px, py, size, fill, stroke) {
    // Adorable miniature 5-petal baby's breath star floret
    return `
      <g transform="translate(${px.toFixed(1)} ${py.toFixed(1)})">
        <circle cx="0" cy="${(-size * 0.72).toFixed(1)}" r="${(size * 0.58).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="0.3" />
        <circle cx="${(size * 0.68).toFixed(1)}" cy="${(-size * 0.22).toFixed(1)}" r="${(size * 0.58).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="0.3" />
        <circle cx="${(size * 0.42).toFixed(1)}" cy="${(size * 0.58).toFixed(1)}" r="${(size * 0.58).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="0.3" />
        <circle cx="${(-size * 0.42).toFixed(1)}" cy="${(size * 0.58).toFixed(1)}" r="${(size * 0.58).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="0.3" />
        <circle cx="${(-size * 0.68).toFixed(1)}" cy="${(-size * 0.22).toFixed(1)}" r="${(size * 0.58).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="0.3" />
        <circle cx="0" cy="0" r="${(size * 0.34).toFixed(1)}" fill="#FCE6EE" />
      </g>
    `;
  }

  function renderGypsophilaMist(centers) {
    // Fluffy billowing clouds of miniature 5-petal baby's breath florets & pearl buds
    const fills = ['#FFFFFF', '#FFF8FA', '#FDE9F1', '#FCE0EB', '#FFFFFF'];
    const strokes = ['#EFCFD9', '#EBC3D1', '#E6B7C8', '#F1D4DF', '#ECD0DA'];
    let out = '';
    centers.forEach(([cx, cy, count, spread], cIdx) => {
      // Soft hazy cloud puff behind each baby's breath cluster for dreamy fullness
      out += `<circle cx="${cx}" cy="${cy}" r="${(spread * 0.72).toFixed(1)}" fill="#FFF5F8" opacity="0.45" />`;
      for (let i = 0; i < count; i++) {
        const a = seeded(cIdx * 97 + i * 11) * Math.PI * 2;
        const r = 4 + Math.sqrt(seeded(cIdx * 53 + i * 17)) * spread;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r * 0.84;
        const colIdx = (cIdx + i) % fills.length;
        const size = 2.6 + seeded(cIdx * 31 + i * 23) * 2.1;

        out += `<line x1="${cx.toFixed(1)}" y1="${(cy + 14).toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#DEC2CC" stroke-width="0.6" opacity="0.52" />`;

        // Mix crisp 5-petal miniature flowers with dainty pearl buds
        if (i % 3 !== 0) {
          out += renderTinyGypsoBlossom(px, py, size, fills[colIdx], strokes[colIdx]);
        } else {
          out += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(size * 0.72).toFixed(1)}" fill="${fills[colIdx]}" stroke="${strokes[colIdx]}" stroke-width="0.45" />`;
        }
      }
    });
    return out;
  }

  function renderSoftLeaves() {
    // Whisper of dusty-sage leaves peeking gently from beneath the blush cloud
    const leaves = [
      { x: 102, y: 214, rot: -52, s: 0.95 },
      { x: 126, y: 244, rot: -38, s: 0.85 },
      { x: 356, y: 212, rot: 48, s: 0.95 },
      { x: 334, y: 246, rot: 36, s: 0.85 },
      { x: 228, y: 94, rot: -8, s: 0.75 }
    ];
    return leaves
      .map(
        (l) => `
          <g transform="translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})" opacity="0.62">
            <path d="M0 0 C-10 -12, -10 -30, 0 -42 C10 -30, 10 -12, 0 0 Z" fill="url(#sageLeafGrad)" />
            <path d="M0 -3 L0 -36" stroke="#E4ECE5" stroke-width="0.9" opacity="0.6" />
          </g>
        `
      )
      .join('');
  }

  function renderGiftBouquet() {
    // Composition directly echoing the reference bouquet's lush pastel pink dome
    const backCloud = renderGypsophilaMist([
      [108, 168, 22, 44],
      [148, 126, 24, 44],
      [208, 106, 24, 44],
      [272, 112, 24, 44],
      [330, 144, 22, 44],
      [354, 198, 20, 40],
      [94, 214, 20, 38]
    ]);

    const frontCloud = renderGypsophilaMist([
      [122, 228, 16, 32],
      [174, 254, 15, 30],
      [246, 256, 14, 28],
      [320, 234, 16, 32],
      [200, 164, 11, 24],
      [280, 172, 11, 24]
    ]);

    // 14 lush cupped pink peony roses, buds & open garden roses arranged like the reference photo
    const roses = [
      // Back crown row
      { x: 160, y: 146, s: 0.88, r: -14, v: 'cup' },
      { x: 204, y: 130, s: 0.96, r: -6, v: 'open' },
      { x: 258, y: 130, s: 0.9, r: 8, v: 'cup' },
      { x: 306, y: 156, s: 0.86, r: 16, v: 'cup' },
      // Mid lush hero row
      { x: 142, y: 192, s: 0.9, r: -18, v: 'cup' },
      { x: 190, y: 176, s: 1.05, r: -8, v: 'cup' },
      { x: 252, y: 178, s: 1.08, r: 6, v: 'cup' },
      { x: 314, y: 194, s: 1.0, r: 18, v: 'cup' },
      // Lower cupped buds & open roses (signature detail in front of reference bouquet)
      { x: 154, y: 226, s: 0.94, r: -12, v: 'bud' },
      { x: 222, y: 214, s: 0.92, r: -5, v: 'bud' },
      { x: 262, y: 216, s: 0.94, r: 7, v: 'bud' },
      { x: 204, y: 250, s: 0.94, r: -6, v: 'open' },
      { x: 256, y: 254, s: 0.9, r: 4, v: 'open' },
      { x: 300, y: 234, s: 0.94, r: 14, v: 'open' }
    ];

    const rosesSvg = roses.map((r, i) => renderCuppedRose(r.x, r.y, r.s, r.r, r.v, i)).join('');
    const leavesSvg = renderSoftLeaves();

    giftBouquetSvg.innerHTML = `
      <defs>
        <filter id="bouquetShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#9A426B" flood-opacity="0.18" />
        </filter>

        <filter id="roseSoftDrop" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.8" flood-color="#9E4F6B" flood-opacity="0.2" />
        </filter>

        <!-- Watercolor Rose Petal Gradients -->
        <linearGradient id="petalSoftOuter" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#FFF5F8" />
          <stop offset="48%" stop-color="#FAD4E0" />
          <stop offset="100%" stop-color="#E5A6BB" />
        </linearGradient>

        <linearGradient id="petalBlushMid" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#FFF0F5" />
          <stop offset="52%" stop-color="#F6C4D5" />
          <stop offset="100%" stop-color="#DC95AE" />
        </linearGradient>

        <linearGradient id="petalPearlLight" x1="30%" y1="0%" x2="70%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="45%" stop-color="#FDE3EC" />
          <stop offset="100%" stop-color="#EDB5C8" />
        </linearGradient>

        <radialGradient id="petalCreamInner" cx="44%" cy="34%" r="65%">
          <stop offset="0%" stop-color="#FFF9FB" />
          <stop offset="58%" stop-color="#F9D5E1" />
          <stop offset="100%" stop-color="#E29DB4" />
        </radialGradient>

        <radialGradient id="roseHeartGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#FCE4B6" />
          <stop offset="70%" stop-color="#F2B8C9" />
          <stop offset="100%" stop-color="#DF95AE" />
        </radialGradient>

        <linearGradient id="sageLeafGrad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#AEC1B2" />
          <stop offset="100%" stop-color="#7E9684" />
        </linearGradient>

        <!-- Translucent Frosted Korean Blush Film Gradients -->
        <linearGradient id="blushFilmFront" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F5D4DA" />
          <stop offset="48%" stop-color="#E9BCC4" />
          <stop offset="100%" stop-color="#D9A5B0" />
        </linearGradient>

        <linearGradient id="blushFilmBack" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#EBC4CC" />
          <stop offset="100%" stop-color="#CE9FA9" />
        </linearGradient>

        <linearGradient id="mauveRibbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#874051" />
          <stop offset="38%" stop-color="#AC5D70" />
          <stop offset="64%" stop-color="#D796A6" />
          <stop offset="100%" stop-color="#7C3949" />
        </linearGradient>

        <clipPath id="wrapScriptClip">
          <path d="M98 232 Q230 296 362 232 L288 386 L308 468 Q230 494 152 468 L172 386 Z" />
        </clipPath>
      </defs>

      <!-- Soft Floor Shadow -->
      <ellipse cx="230" cy="496" rx="96" ry="12" fill="#8C4964" opacity="0.11" />

      <!-- Twinkling Cute Pink & Champagne New Year Sparkles Around Bouquet -->
      <g opacity="0.86">
        <path class="sparkle-star" fill="#F27BB1" style="animation-delay:0s" d="M74 128 L77 136 L85 139 L77 142 L74 150 L71 142 L63 139 L71 136 Z" />
        <path class="sparkle-star" fill="#E8B872" style="animation-delay:0.8s" d="M104 92 L106 97 L111 99 L106 101 L104 106 L102 101 L97 99 L102 97 Z" />
        <path class="sparkle-star" fill="#E8B872" style="animation-delay:1.1s" d="M388 118 L390.5 124.5 L397 127 L390.5 129.5 L388 136 L385.5 129.5 L379 127 L385.5 124.5 Z" />
        <path class="sparkle-star" fill="#F27BB1" style="animation-delay:2.0s" d="M396 276 L398 281 L403 283 L398 285 L396 290 L394 285 L389 283 L394 281 Z" />
        <path class="sparkle-star" fill="#E8B872" style="animation-delay:0.6s" d="M68 292 L70 297 L75 299 L70 301 L68 306 L66 301 L61 299 L66 297 Z" />
        <path class="sparkle-star" fill="#F27BB1" style="animation-delay:1.6s" d="M360 92 L362 96.5 L366.5 98.5 L362 100.5 L360 105 L358 100.5 L353.5 98.5 L358 96.5 Z" />
      </g>

      <g class="bouquet-sway" filter="url(#bouquetShadow)">
        <!-- Frosted Blush Translucent Back Wrapping Wings -->
        <path d="M112 134 Q230 78 348 134 L388 218 L286 392 L174 392 L72 218 Z" fill="url(#blushFilmBack)" opacity="0.88" />
        <path d="M74 184 Q152 130 222 162 L230 388 L156 388 Z" fill="#F6D6DC" opacity="0.92" />
        <path d="M386 184 Q308 130 238 162 L230 388 L304 388 Z" fill="#F3CFD6" opacity="0.92" />
        <path d="M112 134 Q230 78 348 134" fill="none" stroke="#FFFFFF" stroke-width="1.3" opacity="0.55" />

        <!-- Subtle Soft Sage Leaves Peeking Behind Cloud -->
        ${leavesSvg}

        <!-- Back Halo of Fluffy Miniature Baby's Breath (Gypsophila) -->
        <g class="gypso-twinkle">${backCloud}</g>

        <!-- Sculpted Multi-Layered Pastel Pink Peony Roses -->
        ${rosesSvg}

        <!-- Front Wispy Baby's Breath Mist -->
        <g>${frontCloud}</g>

        <!-- Tiny Green Stem Peek at Very Bottom (like reference photo) -->
        <path d="M225 478 L222 492" stroke="#628056" stroke-width="4.5" stroke-linecap="round" />

        <!-- Lower Gathered Calligraphy Wrap Skirt -->
        <path d="M174 382 L286 382 L306 464 Q230 492 154 464 Z" fill="#F5D3D9" />
        <path d="M174 382 L226 398 L196 476 Q172 472 154 464 Z" fill="#E3B4BD" opacity="0.6" />
        <path d="M286 382 L252 402 L276 473 Q292 470 306 464 Z" fill="#FFFFFF" opacity="0.26" />

        <!-- Front Sculpted Frosted Blush Cone with Luminous Rim -->
        <path d="M98 232 Q230 298 362 232 L286 386 Q230 404 174 386 Z" fill="url(#blushFilmFront)" opacity="0.96" />
        <path d="M98 232 Q178 286 234 316 L174 386 Z" fill="#DDA7B2" opacity="0.48" />
        <path d="M362 232 Q284 288 234 316 L286 386 Z" fill="#FFFFFF" opacity="0.28" />
        <path d="M100 232 Q230 296 360 232" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.72" />

        <!-- Delicate Handwritten Cursive Script Printed on the Blush Wrap -->
        <g clip-path="url(#wrapScriptClip)" opacity="0.33" fill="#6F424F" font-family="Pinyon Script, Cormorant Garamond, cursive" font-size="16" font-style="italic">
          <text x="150" y="294" transform="rotate(-11 150 294)">fleurs d'amour, pétales de soie</text>
          <text x="164" y="320" transform="rotate(-11 164 320)">nuage de rose · douceur du matin</text>
          <text x="180" y="346" transform="rotate(-11 180 346)">pour toi, avec tendresse</text>
          <text x="172" y="420" transform="rotate(-6 172 420)">un petit jardin pour toujours</text>
          <text x="168" y="446" transform="rotate(-6 168 446)">avec tout mon cœur</text>
        </g>

        <!-- Dusty Mauve Satin Ribbon Waist, Soft Bow Loops & Trailing Front Ribbon -->
        <path d="M172 376 Q230 390 288 376 L285 391 Q230 405 175 391 Z" fill="url(#mauveRibbonGrad)" />
        <path d="M236 384 C204 370, 186 386, 204 402 C218 410, 232 396, 238 389 Z" fill="url(#mauveRibbonGrad)" opacity="0.96" />
        <path d="M242 384 C274 370, 294 386, 276 402 C262 410, 248 396, 240 389 Z" fill="url(#mauveRibbonGrad)" opacity="0.96" />
        <path d="M270 382 Q306 394 330 414 L314 422 Q292 404 266 392 Z" fill="#D59BA6" opacity="0.88" />
        <path d="M240 388 Q254 428 224 464 L246 469 Q274 430 258 388 Z" fill="url(#mauveRibbonGrad)" />
        <path d="M243 390 Q254 428 228 464" fill="none" stroke="#F8DCE4" stroke-width="1.3" opacity="0.6" />
        <ellipse cx="239" cy="386" rx="9" ry="7.5" fill="#8B4354" stroke="#D597A6" stroke-width="0.8" />
      </g>
    `;
  }

  /* ---------- Automatic Sprinkle of Petals & Tiny Flowers ---------- */
  function spawnFlowerSprinkle(initial = false) {
    const roll = Math.random();
    const colors = ['#F7BDD0', '#FAD4E1', '#F29EB9', '#FCE4EC', '#F9C6D7'];
    const el = document.createElement('span');

    if (roll < 0.38) {
      el.className = 'drifting-blossom';
      const glyphs = ['✿', '❀', '❁'];
      el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      el.style.fontSize = `${11 + Math.random() * 11}px`;
      el.style.color = colors[Math.floor(Math.random() * colors.length)];
    } else if (roll < 0.5) {
      el.className = 'drifting-blossom';
      el.textContent = '✦';
      el.style.fontSize = `${9 + Math.random() * 8}px`;
      el.style.color = '#E8B872';
    } else {
      el.className = 'drifting-petal';
      const size = 9 + Math.random() * 11;
      el.style.width = `${size}px`;
      el.style.height = `${size * 0.72}px`;
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
    }

    el.style.left = `${Math.random() * 100}vw`;
    el.style.setProperty('--drift', `${(Math.random() - 0.5) * 150}px`);
    el.style.setProperty('--spin', `${180 + Math.random() * 280}deg`);
    const duration = 5.5 + Math.random() * 5.2;
    el.style.animationDuration = `${duration}s`;
    if (initial) {
      el.style.animationDelay = `${Math.random() * 2.4}s`;
    }
    petalsLayer.appendChild(el);
    setTimeout(() => el.remove(), (duration + 2.8) * 1000);
  }

  function showerPetals(count = 18) {
    for (let i = 0; i < count; i++) {
      spawnFlowerSprinkle(true);
    }
  }

  function spawnHeartBurstAt(x, y, count = 6) {
    for (let i = 0; i < count; i++) {
      const heart = document.createElement('span');
      heart.className = 'heart-particle';
      heart.textContent = i % 2 === 0 ? '♥' : '✿';
      heart.style.left = `${x - 8}px`;
      heart.style.top = `${y - 8}px`;
      heart.style.setProperty('--tx', `${(Math.random() - 0.5) * 70}px`);
      heart.style.animationDelay = `${i * 55}ms`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1100);
    }
  }

  /* ---------- Modal Controls ---------- */
  function openLetterModal() {
    letterModal.hidden = false;
    dockBadge.hidden = true;
    dockEnvelopeBtn.setAttribute('aria-expanded', 'true');
    dockEnvelopeBtn.setAttribute('aria-label', 'Open your letter');
    document.body.style.overflow = 'hidden';
  }

  function closeLetterModal() {
    letterModal.hidden = true;
    dockEnvelopeBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  /* ---------- Gentle Romantic Piano & Music-Box Background Soundtrack ---------- */
  const MusicPlayer = (() => {
    let ctx = null;
    let masterGain = null;
    let delayNode = null;
    let isPlaying = false;
    let userPaused = false;
    let loopTimer = null;
    let stepIndex = 0;

    // Warm, tender progression in F Major: Fmaj7 -> Dm9 -> Bbmaj7 -> C6/9
    const PROGRESSION = [
      { bass: 174.61, chord: [261.63, 329.63, 349.23, 440.0], melody: [523.25, 659.25, 587.33, 523.25] }, // Fmaj7
      { bass: 146.83, chord: [220.0, 261.63, 329.63, 349.23], melody: [440.0, 523.25, 587.33, 523.25] },  // Dm9
      { bass: 116.54, chord: [220.0, 293.66, 349.23, 440.0], melody: [587.33, 523.25, 440.0, 392.0] },    // Bbmaj7
      { bass: 130.81, chord: [220.0, 261.63, 293.66, 392.0], melody: [440.0, 392.0, 329.63, 392.0] }      // C6/9
    ];

    function initContext() {
      if (ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      ctx = new AudioCtx();

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      // Soft warm low-pass filter so tones sound like a dreamy felt piano / music box
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 2100;
      filter.Q.value = 0.7;

      // Subtle atmospheric echo for gentle spaciousness
      delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.36;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.28;
      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.32;

      filter.connect(masterGain);
      filter.connect(delayNode);
      delayNode.connect(feedback);
      feedback.connect(delayNode);
      delayNode.connect(wetGain);
      wetGain.connect(masterGain);
      masterGain.connect(ctx.destination);

      masterGain._input = filter;
    }

    function playTone(freq, startTime, duration, volume, type = 'sine') {
      if (!ctx || !masterGain) return;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(volume, startTime + 0.06);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(env);
      env.connect(masterGain._input);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.08);
    }

    function scheduleMeasure() {
      if (!ctx || !isPlaying) return;
      const now = ctx.currentTime + 0.06;
      const bar = PROGRESSION[stepIndex % PROGRESSION.length];
      stepIndex += 1;

      // Warm bass note
      playTone(bar.bass, now, 3.8, 0.14, 'sine');
      // Soft felt-piano chord pad (gently rolled)
      bar.chord.forEach((note, i) => {
        playTone(note, now + i * 0.11, 3.2, 0.065, 'triangle');
      });
      // Delicate music-box melody notes floating on top
      bar.melody.forEach((note, i) => {
        playTone(note, now + 0.45 + i * 0.85, 1.9, 0.055, 'sine');
        playTone(note * 2, now + 0.45 + i * 0.85, 1.1, 0.014, 'sine');
      });
    }

    function syncButton() {
      dockMusicBtn.classList.toggle('is-playing', isPlaying);
      dockMusicBtn.setAttribute('aria-pressed', String(isPlaying));
      dockMusicBtn.setAttribute('aria-label', isPlaying ? 'Pause background music' : 'Play background music');
    }

    async function start(silentFail = false) {
      initContext();
      if (!ctx) return false;
      try {
        if (ctx.state === 'suspended') {
          await ctx.resume();
        }
      } catch {
        if (!silentFail) showToast('Tap the music note to start the melody ♪');
        return false;
      }
      if (ctx.state !== 'running') return false;

      if (!isPlaying) {
        isPlaying = true;
        userPaused = false;
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
        masterGain.gain.linearRampToValueAtTime(0.65, now + 1.1);
        scheduleMeasure();
        clearInterval(loopTimer);
        loopTimer = setInterval(scheduleMeasure, 3800);
        syncButton();
      }
      return true;
    }

    function pause(byUser = true) {
      if (!ctx || !isPlaying) return;
      isPlaying = false;
      if (byUser) userPaused = true;
      clearInterval(loopTimer);
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      syncButton();
    }

    function toggle() {
      if (isPlaying) {
        pause(true);
        showToast('Music paused');
      } else {
        start(false).then((started) => {
          if (started) showToast('Music playing ♪');
        });
      }
    }

    function autoStartOnFirstGesture() {
      if (isPlaying || userPaused) return;
      start(true);
    }

    return { start, toggle, autoStartOnFirstGesture };
  })();

  /* ---------- Opening Gift Reveal ---------- */
  function revealGift(e) {
    if (!openingScreen || openingScreen.classList.contains('is-leaving')) return;
    openingScreen.classList.add('is-leaving');
    giftStage.classList.remove('is-hidden-behind');
    floatingDock.classList.remove('is-hidden-behind');

    // Burst hearts & sprinkle petals right as the gift opens
    const cx = e && e.clientX ? e.clientX : window.innerWidth / 2;
    const cy = e && e.clientY ? e.clientY : window.innerHeight / 2;
    spawnHeartBurstAt(cx, cy, 10);
    showerPetals(22);

    // Start the gentle piano & music-box melody cleanly on user gesture
    MusicPlayer.start(true);

    setTimeout(() => {
      openingScreen.hidden = true;
    }, 660);
  }

  openGiftBtn.addEventListener('click', revealGift);
  openingBoxTrigger.addEventListener('click', revealGift);

  /* ---------- Event Listeners ---------- */
  // Music toggle button & gentle auto-start on first interaction if browser blocks autoplay
  dockMusicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    MusicPlayer.toggle();
  });

  ['pointerdown', 'keydown'].forEach((evt) => {
    window.addEventListener(evt, () => MusicPlayer.autoStartOnFirstGesture(), { once: true });
  });

  // Optional gentle bloom when clicking any rose on the bouquet
  giftBouquetSvg.addEventListener('click', (e) => {
    const rose = e.target.closest('.rose-bloom');
    if (!rose) return;
    rose.classList.remove('is-blooming');
    void rose.offsetWidth;
    rose.classList.add('is-blooming');

    const msg = ROSE_WHISPERS[whisperIdx % ROSE_WHISPERS.length];
    whisperIdx += 1;
    showWhisper(msg);
    spawnHeartBurstAt(e.clientX, e.clientY, 5);
  });

  // Floating Dock: Heart Button
  dockHeartBtn.addEventListener('click', () => {
    isLiked = !isLiked;
    dockHeartBtn.classList.toggle('is-liked', isLiked);
    dockHeartBtn.setAttribute('aria-pressed', String(isLiked));
    const rect = dockHeartBtn.getBoundingClientRect();
    spawnHeartBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
    if (isLiked) {
      showToast('Sending lots of love right back ♥');
    }
  });

  // Floating Dock: Envelope Button & Modal
  dockEnvelopeBtn.addEventListener('click', openLetterModal);
  closeLetterModalBtn.addEventListener('click', closeLetterModal);

  letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) closeLetterModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !letterModal.hidden) closeLetterModal();
  });

  /* ---------- Init ---------- */
  renderGiftBouquet();
  showerPetals(14);
  setInterval(() => spawnFlowerSprinkle(false), 620);
})();
