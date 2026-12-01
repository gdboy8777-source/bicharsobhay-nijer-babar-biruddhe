// Design tokens — from docs/ANIMATION_STYLE_AUDIT.md (measured palette)
// Canvas 1920×1080 = audit 720p values × 1.5 for stroke/sizes.

export const OUTLINE = '#3A2A1E'; // warm dark brown, never pure black
export const STROKE = 5;          // ~3.5px @720p × 1.5

// Skin
export const SKIN_LIT = '#EDD5B0';
export const SKIN_MID = '#D0B090';
export const BLUSH = '#E8A0A0';

// Hair
export const HAIR_BLACK = '#1A1512';
export const HAIR_WHITE = '#E8E4DC';

// Environment
export const WALL_TAN = '#D0C090';
export const WALL_TAN_DEEP = '#B0A080';
export const WALL_SAGE = '#80A090';
export const WALL_SAGE_DEEP = '#709080';
export const WALL_STRIPE_A = '#80A090';
export const WALL_STRIPE_B = '#74968A';
export const GROUND = '#C9B48A';
export const GROUND_DEEP = '#B6986F';
export const HOUSE_WALL = '#F0D8A8';
export const DOOR_MAROON = '#7A2E28';
export const FOLIAGE = '#477C4A';
export const FOLIAGE_DEEP = '#2E5A3A';
export const NIGHT_BASE = '#1A1520';
export const WARM_GLOW = '#F0C060';
export const ROOF_TIN = '#8A8578';
export const ROOF_FASCIA_A = '#9A9488';
export const ROOF_FASCIA_B = '#B5AFa2'.toUpperCase();

// Clothing (muted)
export const CLOTH = {
  brick: '#B5432E',
  rust: '#D2694A',
  maroon: '#7A2E35',
  olive: '#7A7A45',
  navy: '#3B4A6B',
  slate: '#4A5A78',
  teal: '#4A7A6A',
  cream: '#F0EDE5',
  mustard: '#D9A441',
  purple: '#6B4A7A',
  grey: '#9A948C',
} as const;

// Text / cards
export const TITLE_RED = '#E04030';
export const TITLE_YELLOW = '#FFD54A';
export const PLAQUE_DARK = '#201010';
export const PLAQUE_MAROON = '#3A1512';
export const PLAQUE_BORDER = '#E8D5A8';
export const CAPTION_TEXT = '#F5F2EA';
export const BUBBLE_TEXT = '#111111';

// Timing constants (audit §6.4)
export const fps = 30;

export const T = {
  fps: 30,
  bubblePopIn: 12,
  entranceDur: 25,
  mouthSwapEvery: 8,
} as const;

export const FONT_FAMILY = 'Hind Siliguri';
