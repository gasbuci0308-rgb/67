export type PixelSpriteKey =
  | 'patota_0'
  | 'patota_1'
  | 'silenciado'
  | 'ojo_0'
  | 'ojo_1'
  | 'falcon'
  | 'prisoner'
  | 'evidence_folder'
  | 'evidence_plate'
  | 'evidence_ledger'
  | 'battery'
  | 'ammo';

function makeCanvas(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  draw(ctx);
  return c;
}

const p = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) => {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
};

function drawPatota(ctx: CanvasRenderingContext2D, frame: 0 | 1) {
  // 32x48 pixel art: 1970s Buenos Aires Grupo de Tareas operative
  // Dark outline silhouette & shadow
  p(ctx, 10, 44, 12, 3, 'rgba(0,0,0,0.45)');

  // Hair & dark hat brim / slicked hair
  p(ctx, 12, 3, 8, 3, '#18181b');
  p(ctx, 11, 5, 10, 2, '#09090b');

  // Face & aviator sunglasses
  p(ctx, 12, 7, 8, 6, '#d6b292');
  p(ctx, 12, 11, 8, 2, '#b88e6d');
  // Aviator glasses
  p(ctx, 12, 8, 3, 2, '#09090b');
  p(ctx, 17, 8, 3, 2, '#09090b');
  p(ctx, 15, 8, 2, 1, '#52525b');
  p(ctx, 13, 8, 1, 1, '#71717a'); // glint

  // Collar & tie/shirt
  p(ctx, 13, 13, 6, 2, '#e4e4e7');
  p(ctx, 15, 13, 2, 5, '#7f1d1d');

  // Dark leather trenchcoat / jacket with lapels & shading
  p(ctx, 8, 14, 16, 18, '#1f2024');
  p(ctx, 9, 15, 3, 15, '#2b2d33'); // left highlight
  p(ctx, 20, 15, 3, 15, '#131417'); // right shadow
  // Lapels
  p(ctx, 11, 14, 2, 5, '#32343b');
  p(ctx, 19, 14, 2, 5, '#32343b');
  // Belt & brass buckle
  p(ctx, 9, 25, 14, 2, '#09090b');
  p(ctx, 15, 25, 2, 2, '#d97706');
  // White/olive armband
  p(ctx, 8, 19, 3, 2, '#a1a1aa');

  // Hands & Submachine gun / FAL
  p(ctx, 6, 18, 3, 7, '#1f2024');
  p(ctx, 23, 18, 3, 6, '#1f2024');
  p(ctx, 19, 21, 3, 2, '#d6b292'); // trigger hand
  p(ctx, 12, 21, 3, 2, '#d6b292'); // foregrip hand
  // Weapon receiver & barrel
  p(ctx, 11, 19, 13, 3, '#27272a');
  p(ctx, 24, 19, 6, 2, '#52525b');
  p(ctx, 15, 22, 2, 4, '#18181b'); // mag

  if (frame === 1) {
    // Muzzle flash frame
    p(ctx, 29, 17, 3, 5, '#f59e0b');
    p(ctx, 30, 18, 2, 3, '#fef08a');
  }

  // Trousers & boots (stride offset on frame 1)
  const stride = frame === 1 ? 1 : 0;
  p(ctx, 10, 32, 5, 10 + stride, '#18181b');
  p(ctx, 17, 32, 5, 10 - stride, '#141417');
  p(ctx, 9, 42 + stride, 6, 3, '#09090b');
  p(ctx, 17, 42 - stride, 6, 3, '#09090b');
}

function drawSilenciado(ctx: CanvasRenderingContext2D) {
  // 32x48 pixel art: Tall ash-tar horror entity with torn tape over mouth
  p(ctx, 9, 44, 14, 3, 'rgba(0,0,0,0.6)');

  // Elongated dark ash skull & neck
  p(ctx, 12, 2, 8, 10, '#141316');
  p(ctx, 11, 4, 10, 6, '#09090b');
  p(ctx, 13, 3, 2, 2, '#27272a'); // ash highlight

  // Hollow weeping crimson eyes
  p(ctx, 13, 5, 2, 2, '#dc2626');
  p(ctx, 17, 5, 2, 2, '#dc2626');
  p(ctx, 13, 7, 1, 2, '#7f1d1d');
  p(ctx, 18, 7, 1, 2, '#7f1d1d');

  // Gray duct tape / gag band across lower face
  p(ctx, 11, 8, 10, 3, '#52525b');
  p(ctx, 12, 9, 8, 1, '#71717a');

  // Torn tar-and-soot torso & elongated claw arms
  p(ctx, 10, 12, 12, 22, '#09090b');
  p(ctx, 12, 13, 8, 16, '#18181b');
  p(ctx, 14, 15, 4, 10, '#27272a');

  // Drip/tendrils at hem
  p(ctx, 9, 34, 3, 10, '#09090b');
  p(ctx, 14, 34, 4, 12, '#09090b');
  p(ctx, 20, 34, 3, 9, '#09090b');
  p(ctx, 11, 36, 2, 6, '#18181b');

  // Long skeletal arms
  p(ctx, 6, 13, 4, 18, '#09090b');
  p(ctx, 22, 13, 4, 18, '#09090b');
  p(ctx, 5, 31, 2, 5, '#27272a');
  p(ctx, 7, 31, 2, 4, '#27272a');
  p(ctx, 23, 31, 2, 4, '#27272a');
  p(ctx, 25, 31, 2, 5, '#27272a');
}

function drawOjoEstatico(ctx: CanvasRenderingContext2D, frame: 0 | 1) {
  // 32x48 pixel art: Floating 1970s CRT surveillance television wrapped in cables
  // Rabbit-ear antennas
  p(ctx, 10, 4, 1, 7, '#71717a');
  p(ctx, 21, 4, 1, 7, '#71717a');
  p(ctx, 9, 3, 2, 2, '#d4d4d8');
  p(ctx, 21, 3, 2, 2, '#d4d4d8');

  // Wooden/metal 70s CRT housing
  p(ctx, 4, 11, 24, 19, '#27272a');
  p(ctx, 5, 12, 22, 17, '#3f3f46');
  p(ctx, 6, 13, 20, 15, '#18181b');

  // CRT glass screen with snow static
  p(ctx, 7, 14, 14, 13, '#09090b');
  for (let y = 15; y < 26; y += 2) {
    for (let x = 8; x < 20; x += 2) {
      const bit = (x + y + frame) % 3;
      p(ctx, x, y, 2, 2, bit === 0 ? '#a1a1aa' : bit === 1 ? '#581c87' : '#27272a');
    }
  }

  // Central glaring crimson iris
  p(ctx, 11, 18, 6, 5, '#991b1b');
  p(ctx, 12, 19, 4, 3, '#ef4444');
  p(ctx, 13, 20, 2, 1, '#fef08a');

  // Rotary channel dials on right bezel
  p(ctx, 22, 15, 3, 3, '#71717a');
  p(ctx, 22, 20, 3, 3, '#71717a');
  p(ctx, 23, 25, 2, 2, '#dc2626');

  // Dangling telephone wires & tape reels beneath
  p(ctx, 8, 30, 2, 11 + frame, '#18181b');
  p(ctx, 13, 30, 2, 14 - frame, '#3f3f46');
  p(ctx, 18, 30, 2, 12 + frame, '#18181b');
  p(ctx, 22, 30, 2, 9, '#52525b');
}

function drawFordFalcon(ctx: CanvasRenderingContext2D) {
  // 64x40 pixel art: Iconic dark olive-green 1970s Ford Falcon without license plate
  // Ground shadow
  p(ctx, 4, 35, 56, 4, 'rgba(0,0,0,0.65)');

  // Tires
  p(ctx, 6, 29, 9, 8, '#09090b');
  p(ctx, 49, 29, 9, 8, '#09090b');
  p(ctx, 8, 31, 4, 4, '#27272a');
  p(ctx, 52, 31, 4, 4, '#27272a');

  // Roof & pillars
  p(ctx, 14, 7, 36, 10, '#223324');
  p(ctx, 16, 8, 32, 2, '#344e37'); // roof highlight
  // Tinted windshield
  p(ctx, 16, 10, 32, 7, '#090b0f');
  p(ctx, 19, 11, 10, 4, '#181c24'); // glass reflection
  p(ctx, 36, 11, 8, 3, '#181c24');
  // Silhouettes inside
  p(ctx, 22, 12, 6, 5, '#050507');
  p(ctx, 36, 12, 6, 5, '#050507');

  // Main hood & fenders (classic olive green)
  p(ctx, 4, 17, 56, 13, '#263a29');
  p(ctx, 6, 18, 52, 2, '#3b593f'); // hood crease highlight
  p(ctx, 14, 17, 36, 5, '#2d4530');

  // Chrome grille & recessed headlights
  p(ctx, 6, 21, 52, 6, '#141715');
  // Grille slats
  for (let gx = 19; gx <= 44; gx += 3) {
    p(ctx, gx, 22, 2, 4, '#71717a');
  }
  // Twin glowing amber-yellow headlights
  p(ctx, 7, 21, 5, 5, '#f59e0b');
  p(ctx, 8, 22, 3, 3, '#fef08a');
  p(ctx, 13, 22, 4, 3, '#d97706');

  p(ctx, 52, 21, 5, 5, '#f59e0b');
  p(ctx, 53, 22, 3, 3, '#fef08a');
  p(ctx, 47, 22, 4, 3, '#d97706');

  // Chrome bumper (NO license plate!)
  p(ctx, 3, 28, 58, 4, '#9ca3af');
  p(ctx, 5, 29, 54, 1, '#e5e7eb');
  p(ctx, 26, 29, 12, 3, '#18181b'); // empty plate recess
}

function drawPrisoner(ctx: CanvasRenderingContext2D) {
  // 32x48 pixel art: Compañero Morales detained inside cell
  p(ctx, 10, 44, 12, 3, 'rgba(0,0,0,0.45)');
  // Hair & tired face
  p(ctx, 12, 5, 8, 3, '#27272a');
  p(ctx, 12, 8, 8, 6, '#c7a485');
  p(ctx, 13, 10, 2, 1, '#18181b');
  p(ctx, 17, 10, 2, 1, '#18181b');
  p(ctx, 14, 12, 4, 1, '#7f1d1d');

  // Torn light shirt & vest
  p(ctx, 10, 14, 12, 15, '#9ca3af');
  p(ctx, 12, 15, 8, 12, '#cbd5e1');
  p(ctx, 13, 18, 3, 3, '#7f1d1d'); // stain

  // Outstretched arm asking for help
  p(ctx, 7, 16, 3, 9, '#c7a485');
  p(ctx, 22, 15, 3, 10, '#9ca3af');
  p(ctx, 23, 25, 2, 3, '#c7a485');

  // Trousers & shoes
  p(ctx, 11, 29, 4, 12, '#334155');
  p(ctx, 17, 29, 4, 12, '#334155');
  p(ctx, 10, 41, 5, 3, '#18181b');
  p(ctx, 17, 41, 5, 3, '#18181b');
}

function drawEvidenceFolder(ctx: CanvasRenderingContext2D) {
  // 32x48 pixel art: Wooden crate pedestal + Manila classified dossier with crimson stamp
  // Floor shadow
  p(ctx, 5, 43, 22, 3, 'rgba(0,0,0,0.55)');

  // Low crate / archive box base (makes clue unmistakable in dark corridors)
  p(ctx, 6, 32, 20, 11, '#3f2e21');
  p(ctx, 7, 33, 18, 9, '#523b2a');
  p(ctx, 6, 36, 20, 2, '#291d14');

  // Manila folder angled open with white typed sheets
  p(ctx, 5, 19, 22, 14, '#b45309');
  p(ctx, 6, 20, 20, 12, '#d97706');
  // White document sheets sticking out
  p(ctx, 8, 14, 16, 14, '#e7e2d8');
  p(ctx, 10, 16, 12, 2, '#52525b');
  p(ctx, 10, 19, 10, 1, '#71717a');
  p(ctx, 10, 21, 12, 1, '#71717a');
  p(ctx, 10, 23, 8, 1, '#71717a');

  // Crimson CLASIFICADO stamp
  p(ctx, 13, 25, 9, 4, '#991b1b');
  p(ctx, 14, 26, 7, 2, '#ef4444');

  // Warm amber corner glint
  p(ctx, 6, 18, 3, 2, '#fef08a');
}

function drawEvidencePlate(ctx: CanvasRenderingContext2D) {
  // 32x48 pixel art: Metal printing plate & stack of clandestine newspapers
  p(ctx, 5, 43, 22, 3, 'rgba(0,0,0,0.55)');
  // Newspaper bundle
  p(ctx, 6, 31, 20, 12, '#a8a29e');
  p(ctx, 7, 33, 18, 2, '#57534e');
  p(ctx, 7, 37, 18, 2, '#57534e');
  p(ctx, 6, 29, 20, 3, '#e7e2d8');

  // Lead/zinc printing plate propped on top
  p(ctx, 8, 14, 16, 16, '#52525b');
  p(ctx, 9, 15, 14, 14, '#71717a');
  // Engraved ink lines
  p(ctx, 11, 17, 10, 3, '#18181b');
  p(ctx, 11, 21, 10, 1, '#27272a');
  p(ctx, 11, 23, 8, 1, '#27272a');
  p(ctx, 11, 25, 10, 1, '#27272a');
  // Amber glint edge
  p(ctx, 8, 14, 3, 2, '#fbbf24');
}

function drawEvidenceLedger(ctx: CanvasRenderingContext2D) {
  // 32x48 pixel art: Bound official detention registry book
  p(ctx, 5, 43, 22, 3, 'rgba(0,0,0,0.55)');
  p(ctx, 7, 34, 18, 9, '#27272a');
  // Hardcover ledger tilted open
  p(ctx, 5, 20, 22, 15, '#7f1d1d');
  p(ctx, 7, 18, 18, 14, '#e7e2d8');
  p(ctx, 15, 18, 2, 14, '#a8a29e'); // spine crease
  p(ctx, 9, 21, 5, 1, '#52525b');
  p(ctx, 9, 24, 5, 1, '#52525b');
  p(ctx, 18, 21, 5, 1, '#991b1b');
  p(ctx, 18, 24, 5, 1, '#52525b');
  p(ctx, 6, 19, 3, 2, '#fbbf24');
}

function drawBattery(ctx: CanvasRenderingContext2D) {
  // 32x48 pixel art: 1970s Eveready-style heavy lantern battery
  p(ctx, 9, 42, 14, 3, 'rgba(0,0,0,0.5)');
  // Brass terminals
  p(ctx, 11, 22, 3, 3, '#f59e0b');
  p(ctx, 18, 22, 3, 3, '#f59e0b');
  // Body
  p(ctx, 9, 25, 14, 17, '#991b1b');
  p(ctx, 10, 26, 12, 15, '#dc2626');
  p(ctx, 10, 30, 12, 6, '#e5e7eb');
  p(ctx, 14, 31, 4, 4, '#18181b');
  p(ctx, 15, 32, 2, 2, '#f59e0b');
}

function drawAmmoCrate(ctx: CanvasRenderingContext2D) {
  // 32x48 pixel art: Military olive ammo box with brass cartridges
  p(ctx, 5, 42, 22, 3, 'rgba(0,0,0,0.5)');
  p(ctx, 6, 28, 20, 14, '#2f3e1e');
  p(ctx, 7, 29, 18, 12, '#3f5228');
  p(ctx, 6, 27, 20, 3, '#4d6432');
  // Brass latches & stencil
  p(ctx, 10, 30, 2, 3, '#d97706');
  p(ctx, 20, 30, 2, 3, '#d97706');
  p(ctx, 11, 35, 10, 3, '#fbbf24');
  // Cartridges resting on top
  p(ctx, 10, 24, 2, 3, '#d97706');
  p(ctx, 13, 24, 2, 3, '#d97706');
  p(ctx, 16, 24, 2, 3, '#d97706');
  p(ctx, 19, 24, 2, 3, '#d97706');
}

export function createPixelSprites(): Record<PixelSpriteKey, HTMLCanvasElement> {
  return {
    patota_0: makeCanvas(32, 48, (ctx) => drawPatota(ctx, 0)),
    patota_1: makeCanvas(32, 48, (ctx) => drawPatota(ctx, 1)),
    silenciado: makeCanvas(32, 48, (ctx) => drawSilenciado(ctx)),
    ojo_0: makeCanvas(32, 48, (ctx) => drawOjoEstatico(ctx, 0)),
    ojo_1: makeCanvas(32, 48, (ctx) => drawOjoEstatico(ctx, 1)),
    falcon: makeCanvas(64, 40, (ctx) => drawFordFalcon(ctx)),
    prisoner: makeCanvas(32, 48, (ctx) => drawPrisoner(ctx)),
    evidence_folder: makeCanvas(32, 48, (ctx) => drawEvidenceFolder(ctx)),
    evidence_plate: makeCanvas(32, 48, (ctx) => drawEvidencePlate(ctx)),
    evidence_ledger: makeCanvas(32, 48, (ctx) => drawEvidenceLedger(ctx)),
    battery: makeCanvas(32, 48, (ctx) => drawBattery(ctx)),
    ammo: makeCanvas(32, 48, (ctx) => drawAmmoCrate(ctx))
  };
}
