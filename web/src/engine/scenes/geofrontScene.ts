import {
  drawBevelBox,
  drawDitherRect,
  drawDropShadow,
  drawHiBitDeskBase,
  drawHiBitMonitor,
  getFloorPalette,
} from '../hibitPalette';
import { TILE_SIZE } from '../pixelEngine';
import type { PxFn } from '../hibitPalette';
import type { SceneModule } from './types';

/**
 * 🟣 GEO-FRONT SCENE MODULE — "Geo-Front HQ & Crimson LCL Shore"
 * An apocalyptic subterranean command fortress inspired by late-90s mecha anime
 * finales: armored hex-plated decks, a tiered command bridge with hexagonal
 * pattern-blue alert consoles, a three-cabinet oracle supercomputer, cylindrical
 * entry-plug simulators flooded with orange LCL, umbilical cable gantries around a
 * caged purple bio-mech, dummy-plug clone tanks, and a blood-red tidal shore lounge
 * beneath a giant crimson cross and a twin-helix lance.
 */

// Shared Layer-2 palette (mid saturation, mid value) for armored hardware
const STEEL = '#3f3a4a';
const STEEL_DARK = '#2a2633';
const MECH_PURPLE = '#6d28d9';
const MECH_GREEN = '#65a30d';
const LCL_ORANGE = '#ea580c';
const WARN_RED = '#b91c1c';

/** Draws a tiny 5x4 pixel hexagon outline (used for barrier-field & alert glyphs). */
function drawHexGlyph(px: PxFn, x: number, y: number, color: string) {
  px(x + 1, y, 3, 1, color);
  px(x, y + 1, 1, 2, color);
  px(x + 4, y + 1, 1, 2, color);
  px(x + 1, y + 3, 3, 1, color);
}

export const geofrontScene: SceneModule = {
  id: 'geofront',

  backdrop: {
    floorTile: ({ p, tx, ty, ch, c, r, isAlt, tileAt }) => {
      if (ch === 'L') {
        // Crimson LCL Shoreline Sand (Layer 1: muted, desaturated rust — never raw red)
        const shorePal = getFloorPalette('#2b1a1c', 0.13, 0.18, 0.24);
        p(tx, ty, 16, 16, isAlt ? shorePal.base : shorePal.shadow);
        // Gentle wet tide ripples
        const off = (r * 5 + c * 3) % 10;
        p(tx + off % 8, ty + 5, 6, 1, shorePal.highlight);
        p(tx + ((off + 5) % 9), ty + 11, 5, 1, shorePal.seam);
        if (tileAt(c - 1, r) !== 'L') p(tx, ty, 2, 16, shorePal.accent);
        if (tileAt(c + 1, r) !== 'L') p(tx + 14, ty, 2, 16, shorePal.accent);
        if (tileAt(c, r - 1) !== 'L') p(tx, ty, 16, 2, shorePal.accent);
        if (tileAt(c, r + 1) !== 'L') p(tx, ty + 14, 16, 2, shorePal.accent);
        return;
      }

      // Armored Hex-Plated Geo-Front Decking (strictly Layer 1 low-contrast violet-graphite)
      const deckPal = getFloorPalette(ch === 'C' ? '#1d1824' : '#1a1620', 0.11, 0.17, 0.22);
      p(tx, ty, 16, 16, isAlt ? deckPal.base : deckPal.shadow);
      // Offset hex-cell plate seams
      p(tx + 4, ty, 8, 1, deckPal.seam);
      p(tx + 3, ty + 1, 1, 6, deckPal.seam);
      p(tx + 12, ty + 1, 1, 6, deckPal.seam);
      p(tx + 4, ty + 7, 8, 1, deckPal.seam);
      p(tx, ty + 8, 3, 1, deckPal.seam);
      p(tx + 13, ty + 8, 3, 1, deckPal.seam);
      p(tx + 5, ty + 2, 3, 1, deckPal.highlight);
      // Faint orange hazard chevron inset on the central catwalk
      if (ch === '.' && (c + r) % 3 === 0) {
        p(tx + 6, ty + 11, 4, 1, 'rgba(249, 115, 22, 0.12)');
      }
    },

    wallFace: ({ p, tx, ty, c, wallRamp, trimRamp }) => {
      // Armored Bulkhead with Black/Orange Hazard Stripes & Red Warning Lamps
      p(tx, ty + 5, 16, 8, wallRamp.base);
      p(tx, ty + 5, 16, 1, trimRamp.light);
      // Hazard stripe band
      for (let sx = 0; sx < 16; sx += 4) {
        p(tx + sx, ty + 10, 2, 2, '#9a3412');
        p(tx + sx + 2, ty + 10, 2, 2, '#1c1917');
      }
      if (c % 4 === 0) {
        // Recessed red emergency lamp housing
        p(tx + 5, ty + 6, 6, 3, '#1c1917');
        p(tx + 6, ty + 7, 4, 1, '#991b1b');
      } else if (c % 4 === 2) {
        // Stenciled hex vent grille
        p(tx + 4, ty + 6, 8, 3, wallRamp.shadow);
        p(tx + 5, ty + 7, 1, 1, trimRamp.base);
        p(tx + 7, ty + 7, 1, 1, trimRamp.base);
        p(tx + 9, ty + 7, 1, 1, trimRamp.base);
      }
    },
  },

  drawChair: (px, x, y, accent, style) => {
    if (!style.startsWith('geo_')) return false;
    if (style === 'geo_entry_plug') {
      // Entry-plug pilot seat with butterfly control grips
      drawDropShadow(px, x + 3, y + 10, 10, 5);
      drawBevelBox(px, x + 4, y + 5, 8, 8, '#cbd5e1');
      px(x + 2, y + 8, 2, 3, '#334155');
      px(x + 12, y + 8, 2, 3, '#334155');
      px(x + 6, y + 7, 4, 1, accent);
      return true;
    }
    // Black Bridge Operator Swivel Chair with orange headrest stripe
    drawDropShadow(px, x + 3, y + 11, 10, 4);
    drawBevelBox(px, x + 4, y + 4, 8, 8, '#27272a');
    px(x + 5, y + 5, 6, 1, '#ea580c');
    px(x + 7, y + 12, 2, 2, '#18181b');
    return true;
  },

  drawWorkstation: (px, ws, active, time, tick) => {
    if (!ws.style.startsWith('geo_')) return false;
    const x = ws.col * TILE_SIZE;
    const y = ws.row * TILE_SIZE;
    const glow = ws.glow_color || '#f97316';

    if (ws.style === 'geo_bridge_console') {
      drawHiBitDeskBase(px, x, y, STEEL, STEEL_DARK, '#ea580c');
      // Hexagonal Pattern-Blue Alert Display
      drawBevelBox(px, x + 2, y - 7, 18, 11, '#18181b');
      px(x + 4, y - 5, 14, 7, active ? '#1c0a0a' : '#0c0a10');
      if (active) {
        const blink = Math.floor(time * 4) % 2 === 0;
        drawHexGlyph(px, x + 5, y - 4, blink ? '#f97316' : '#9a3412');
        drawHexGlyph(px, x + 11, y - 4, blink ? '#9a3412' : '#ef4444');
        px(x + 4, y + 1, 4 + (tick % 10), 1, '#ef4444'); // scrolling "EMERGENCY" ticker bar
      } else {
        drawHexGlyph(px, x + 8, y - 4, '#3f3f46');
      }
      // Side radar/status readout
      drawHiBitMonitor(px, x + 21, y - 4, 9, 7, active, glow, tick, '#27272a');
      return true;
    }

    if (ws.style === 'geo_oracle_core') {
      drawDropShadow(px, x + 1, y + 12, 30, 4);
      // Three-Cabinet Oracle Supercomputer Node — tall armored tower with vote lamps
      drawBevelBox(px, x + 3, y - 8, 26, 21, '#44403c');
      px(x + 5, y - 6, 22, 2, '#1c1917');
      // Vertical tri-panel with glowing vote LEDs
      for (let i = 0; i < 3; i++) {
        const cx = x + 6 + i * 7;
        drawBevelBox(px, cx, y - 3, 6, 13, '#292524');
        const vote = active ? (tick + i * 2) % 6 < 3 : false;
        px(cx + 2, y - 1, 2, 2, vote ? '#4ade80' : active ? '#dc2626' : '#3f3f46');
        for (let ly = 3; ly < 9; ly += 2) {
          px(cx + 1, y + ly, active && (tick + ly + i) % 4 === 0 ? 4 : 2, 1, active ? glow : '#3f3f46');
        }
      }
      if (active && tick % 3 === 0) {
        px(x + 14, y - 7, 4, 1, '#ffffff'); // deliberation glint
      }
      return true;
    }

    if (ws.style === 'geo_entry_plug') {
      drawDropShadow(px, x + 1, y + 12, 30, 4);
      // Horizontal Cylindrical White Entry-Plug Capsule flooded with orange LCL
      drawBevelBox(px, x + 2, y - 2, 28, 12, '#cbd5e1');
      px(x + 4, y, 24, 8, active ? '#9a3412' : '#3f2a22');
      // Rising LCL bubbles inside the plug
      if (active) {
        for (let b = 0; b < 3; b++) {
          const by = y + 6 - ((tick + b * 3) % 6);
          px(x + 8 + b * 7, by, 1, 1, '#fed7aa');
        }
        px(x + 4, y, 24, 1, '#fb923c');
      }
      // Red "01" style hatch band & nose cap
      px(x + 18, y - 2, 3, 12, WARN_RED);
      drawBevelBox(px, x + 26, y - 1, 5, 10, '#94a3b8');
      // Hexagonal barrier-field flash above the plug while syncing
      if (active && Math.floor(time * 2) % 3 === 0) {
        drawHexGlyph(px, x + 9, y - 7, '#fdba74');
        drawHexGlyph(px, x + 15, y - 7, '#fdba74');
      }
      return true;
    }

    if (ws.style === 'geo_cage_gantry') {
      drawHiBitDeskBase(px, x, y, STEEL, STEEL_DARK, '#84cc16');
      // Yellow gantry lever bank + coiled umbilical cable spool
      drawBevelBox(px, x + 3, y - 4, 12, 8, '#a16207');
      for (let lx = 0; lx < 3; lx++) {
        const up = active && (tick + lx) % 3 === 0;
        px(x + 5 + lx * 3, y - 6 + (up ? 0 : 2), 1, 3, '#e5e7eb');
        px(x + 5 + lx * 3, y - 6 + (up ? 0 : 2), 1, 1, '#ef4444');
      }
      drawBevelBox(px, x + 17, y - 3, 11, 8, '#27272a');
      px(x + 19, y - 1, 7, 4, '#18181b');
      px(x + 20, y, 5, 2, active ? '#facc15' : '#57534e'); // live-power indicator
      // Cable sag to the floor
      px(x + 27, y + 4, 2, 6, '#1c1917');
      return true;
    }

    if (ws.style === 'geo_sync_scanner') {
      drawHiBitDeskBase(px, x, y, '#27272a', '#18181b', glow);
      // Wide harmonics / sync-ratio waveform monitor
      drawBevelBox(px, x + 3, y - 6, 24, 10, '#1f2937');
      px(x + 5, y - 4, 20, 6, '#050a08');
      for (let i = 0; i < 18; i++) {
        const wave = active ? Math.round(Math.sin(time * 5 + i * 0.7) * 2) : 0;
        px(x + 6 + i, y - 1 + wave, 1, 1, active ? '#4ade80' : '#14532d');
      }
      if (active) {
        const ratio = 40 + ((tick * 7) % 60);
        px(x + 6, y - 4, Math.round((ratio / 100) * 18), 1, glow); // sync-ratio bar
      }
      return true;
    }

    // Default geo_dogma_tank: Dummy-Plug / LCL Clone Tank (vertical glass cylinder)
    drawDropShadow(px, x + 1, y + 12, 30, 4);
    drawBevelBox(px, x + 2, y + 6, 28, 7, STEEL_DARK);
    drawBevelBox(px, x + 8, y - 9, 16, 17, '#475569');
    px(x + 10, y - 7, 12, 13, active ? '#c2410c' : '#431c10');
    drawDitherRect(px, x + 10, y - 7, 12, 4, active ? '#fb923c' : '#7c2d12', active ? '#c2410c' : '#431c10');
    // Dormant pale silhouette suspended inside
    px(x + 14, y - 4, 4, 3, '#fde68a');
    px(x + 15, y - 1, 2, 5, '#fde68a');
    if (active) {
      const b = tick % 8;
      px(x + 12, y + 4 - b, 1, 1, '#ffedd5');
      px(x + 19, y + 2 - ((b + 3) % 8), 1, 1, '#ffedd5');
    }
    // Side valve wheel
    px(x + 26, y + 2, 3, 3, glow);
    return true;
  },

  drawProp: (px, prop, time, tick) => {
    const x = prop.col * TILE_SIZE;
    const y = prop.row * TILE_SIZE;
    const w = (prop.w || 1) * TILE_SIZE;
    const h = (prop.h || 1) * TILE_SIZE;

    switch (prop.type) {
      case 'geo_beer_fridge': {
        drawDropShadow(px, x + 1, y + 12, w - 2, 4);
        // Officers' Mess: tall humming fridge, kitchen counter & stacked beer cans
        drawBevelBox(px, x + 1, y - 8, 14, 22, '#e2e8f0');
        px(x + 3, y - 1, 10, 1, '#94a3b8');
        px(x + 12, y - 5, 1, 3, '#64748b');
        drawBevelBox(px, x + 16, y + 3, w - 17, 11, '#78716c');
        for (let i = 0; i < 4; i++) {
          drawBevelBox(px, x + 18 + i * 7, y - 2, 4, 6, i % 2 === 0 ? '#facc15' : '#dc2626');
        }
        if (tick % 4 === 0) px(x + 30, y - 5, 2, 2, 'rgba(255,255,255,0.7)'); // can fizz
        return true;
      }
      case 'geo_lcl_pool': {
        // Crimson LCL Tide Pool with half-sunken giant pale mask fragment
        drawBevelBox(px, x + 1, y + 1, w - 2, h - 2, '#44403c');
        px(x + 3, y + 3, w - 6, h - 6, '#7f1d1d');
        const t = Math.floor(time * 2);
        for (let wv = 0; wv < 3; wv++) {
          const wx = x + 6 + ((t * 3 + wv * 17) % (w - 16));
          px(wx, y + 8 + wv * 7, 6, 1, '#b91c1c');
        }
        // Sunken pale giant face fragment & single dark eye
        drawBevelBox(px, x + w - 24, y + 6, 16, 12, '#e7e5e4');
        px(x + w - 20, y + 10, 3, 2, '#1c1917');
        px(x + w - 12, y + 10, 2, 1, '#57534e');
        px(x + w - 24, y + 16, 16, 2, '#991b1b'); // tideline over the mask
        return true;
      }
      case 'geo_hex_pylon': {
        drawDropShadow(px, x + 2, y + 12, w - 4, 4);
        // Barrier-field emitter pylon projecting a rotating orange hex lattice
        drawBevelBox(px, x + 11, y - 2, 10, 15, STEEL);
        px(x + 13, y, 6, 2, '#18181b');
        const phase = Math.floor(time * 3) % 3;
        const hexColor = phase === 0 ? '#fdba74' : phase === 1 ? '#fb923c' : '#f97316';
        drawHexGlyph(px, x + 2, y - 4 + phase, hexColor);
        drawHexGlyph(px, x + 25, y - 2 - phase, hexColor);
        drawHexGlyph(px, x + 13, y - 9, hexColor);
        return true;
      }
      case 'geo_lance_rack': {
        drawDropShadow(px, x + 1, y + 12, w - 2, 4);
        // Twin-helix crimson lance resting on a steel cradle
        drawBevelBox(px, x + 4, y + 7, 6, 7, STEEL_DARK);
        drawBevelBox(px, x + w - 10, y + 7, 6, 7, STEEL_DARK);
        px(x + 2, y + 4, w - 10, 2, '#b91c1c');
        px(x + 2, y + 4, w - 10, 1, '#ef4444');
        // Forked twin-prong tip
        px(x + w - 8, y + 2, 6, 1, '#dc2626');
        px(x + w - 8, y + 7, 6, 1, '#dc2626');
        px(x + w - 9, y + 3, 2, 4, '#b91c1c');
        return true;
      }
      case 'geo_crimson_cross': {
        // Top Wall: towering crimson cross silhouette (wall-mounted relief)
        px(x + 13, y - 4, 6, 18, '#7f1d1d');
        px(x + 4, y + 1, 24, 5, '#7f1d1d');
        px(x + 14, y - 4, 2, 18, '#b91c1c');
        px(x + 4, y + 1, 24, 1, '#b91c1c');
        return true;
      }
      case 'geo_mech_cage': {
        drawDropShadow(px, x + 1, y + h - 3, w - 2, 4);
        // Caged purple bio-mech head with neon-green trim rising out of a coolant bath
        drawBevelBox(px, x + 1, y + h - 10, w - 2, 9, '#7c2d12'); // orange coolant bath
        px(x + 3, y + h - 8, w - 6, 2, '#ea580c');
        drawBevelBox(px, x + 7, y + 4, 18, 20, MECH_PURPLE);
        px(x + 15, y - 2, 2, 7, '#a78bfa'); // single horn
        px(x + 9, y + 12, 14, 3, MECH_GREEN); // jaw armor
        const eye = Math.floor(time * 1.5) % 4 === 0;
        px(x + 10, y + 8, 3, 2, eye ? '#fef08a' : '#4ade80');
        px(x + 19, y + 8, 3, 2, eye ? '#fef08a' : '#4ade80');
        // Restraint gantry beams
        px(x + 1, y + 6, w - 2, 2, '#a16207');
        px(x + 1, y + 6, w - 2, 1, '#facc15');
        return true;
      }
      case 'geo_umbilical_reel': {
        drawDropShadow(px, x + 1, y + h - 3, w - 2, 4);
        // Giant umbilical power cable drum with hazard-striped socket plug
        drawBevelBox(px, x + 2, y + 3, w - 4, h - 6, '#27272a');
        for (let ry = 7; ry < h - 6; ry += 3) {
          px(x + 4, y + ry, w - 8, 2, '#18181b');
          px(x + 4, y + ry, w - 8, 1, '#3f3f46');
        }
        drawBevelBox(px, x + 10, y - 2, 12, 7, '#facc15');
        px(x + 12, y, 2, 3, '#1c1917');
        px(x + 18, y, 2, 3, '#1c1917');
        px(x + 14, y + h - 4, 4, 2, tick % 2 === 0 ? '#4ade80' : '#166534'); // power-link LED
        return true;
      }
      case 'geo_alert_board': {
        // Top Wall: Red hexagonal "EMERGENCY" alert board (blinks in sequence)
        drawBevelBox(px, x + 2, y + 1, w - 4, 12, '#18181b');
        px(x + 4, y + 3, w - 8, 8, '#0c0a09');
        const phase = Math.floor(time * 3);
        for (let i = 0; i < 6; i++) {
          const on = (phase + i) % 3 !== 0;
          drawHexGlyph(px, x + 6 + i * 9, y + 5, on ? '#ef4444' : '#7f1d1d');
        }
        return true;
      }
      case 'geo_lcl_canister': {
        drawDropShadow(px, x + 3, y + 12, 10, 3);
        // Glass LCL canister glowing orange with drifting bubbles
        drawBevelBox(px, x + 4, y + 1, 8, 13, '#64748b');
        px(x + 5, y + 3, 6, 9, LCL_ORANGE);
        const b = Math.floor(time * 4) % 7;
        px(x + 7, y + 11 - b, 1, 1, '#ffedd5');
        px(x + 9, y + 11 - ((b + 3) % 7), 1, 1, '#fed7aa');
        return true;
      }
      default:
        return false;
    }
  },

  getWorkstationLight: (ws, wx, wy, isWorking, flicker) => {
    if (!ws.style.startsWith('geo_')) return null;
    return {
      x: wx,
      y: wy,
      radius: isWorking ? 32 : 18,
      color: ws.glow_color || '#f97316',
      intensity: (isWorking ? 0.3 : 0.14) + flicker * 0.5,
    };
  },

  getPropLight: (prop, cx, cy, flicker) => {
    switch (prop.type) {
      case 'geo_lcl_pool':
        return { x: cx, y: cy, radius: 44, color: '#dc2626', intensity: 0.22 + flicker * 0.5 };
      case 'geo_hex_pylon':
        return { x: cx, y: cy, radius: 34, color: '#f97316', intensity: 0.3 + flicker };
      case 'geo_alert_board':
        return { x: cx, y: cy, radius: 30, color: '#ef4444', intensity: 0.24 + flicker };
      case 'geo_mech_cage':
        return { x: cx, y: cy, radius: 30, color: '#84cc16', intensity: 0.18 };
      case 'geo_lcl_canister':
        return { x: cx, y: cy, radius: 18, color: '#fb923c', intensity: 0.16 };
      default:
        return null;
    }
  },
};
