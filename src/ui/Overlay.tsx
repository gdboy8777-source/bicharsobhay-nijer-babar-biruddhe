import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';
import { FONT_FAMILY, PLAQUE_DARK, PLAQUE_MAROON, PLAQUE_BORDER, TITLE_RED, TITLE_YELLOW, CAPTION_TEXT, BUBBLE_TEXT } from '../style/tokens';

// ---------- Speech bubble (audit §3.7) ----------
export interface BubbleSpec {
  text: string;
  from: 'left' | 'right';
  x: number;
  y: number;          // bottom-left anchor near speaker's head
  width?: number;
}

export const SpeechBubble: React.FC<BubbleSpec & { delay?: number }> = ({ text, from, x, y, width = 520, delay = 0 }) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [delay, delay + 12], [0.85, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.3)),
  });
  const fade = interpolate(frame, [delay, delay + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y - 0, width,
        transform: `scale(${pop})`, transformOrigin: from === 'left' ? 'bottom left' : 'bottom right',
        opacity: fade,
      }}
    >
      <div style={{
        background: '#FFFFFF', borderRadius: 22, padding: '20px 30px',
        fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 44, color: BUBBLE_TEXT,
        textAlign: 'center', lineHeight: 1.35, position: 'relative',
        boxShadow: '0 3px 0 rgba(0,0,0,0.10)',
      }}>
        {text}
        <span style={{
          position: 'absolute', bottom: -26, [from === 'left' ? 'left' : 'right']: 56,
          width: 0, height: 0,
          borderLeft: '16px solid transparent', borderRight: '16px solid transparent',
          borderTop: '28px solid #FFFFFF',
        } as React.CSSProperties} />
      </div>
    </div>
  );
};

// ---------- Main title plaque (audit §3.8) ----------
export const TitleCard: React.FC<{ text: string; sub?: string; variant?: 'red' | 'yellow' }> = ({ text, sub, variant = 'red' }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{
      background: variant === 'red' ? PLAQUE_DARK : PLAQUE_MAROON,
      border: `6px solid ${PLAQUE_BORDER}`, borderRadius: 26,
      padding: '38px 80px',
      fontFamily: FONT_FAMILY, fontWeight: 800, fontSize: 88,
      color: variant === 'red' ? TITLE_RED : TITLE_YELLOW,
      textShadow: '3px 4px 0 rgba(0,0,0,0.55)',
      boxShadow: `0 0 0 6px rgba(0,0,0,0.85), 0 0 0 12px ${PLAQUE_BORDER}`,
      textAlign: 'center', maxWidth: 1500,
    }}>
      {text}
      {sub && <div style={{ fontSize: 38, color: CAPTION_TEXT, fontWeight: 600, marginTop: 12 }}>{sub}</div>}
    </div>
  </div>
);

// ---------- Opening banner (top-left small plaque) ----------
export const Banner: React.FC<{ text: string }> = ({ text }) => (
  <div style={{
    position: 'absolute', left: 70, top: 60,
    background: PLAQUE_DARK, border: `4px solid ${PLAQUE_BORDER}`, borderRadius: 16,
    padding: '16px 36px', fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 52, color: CAPTION_TEXT,
    opacity: 0.96,
  }}>
    {text}
  </div>
);

// ---------- Moral caption card (full black + white sentence) ----------
export const CaptionCard: React.FC<{ text: string }> = ({ text }) => (
  <div style={{
    position: 'absolute', inset: 0, background: '#000000',
    display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '0 140px',
  }}>
    <div style={{ fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 64, color: CAPTION_TEXT, textAlign: 'center', lineHeight: 1.5 }}>
      {text}
    </div>
  </div>
);

// ---------- Overlays (audit §3.4 + §6.3) ----------
export const Vignette: React.FC = () => (
  <div style={{
    position: 'absolute', inset: 0,
    background: 'radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.32) 100%)',
  }} />
);

export const NightOverlay: React.FC = () => (
  <div style={{
    position: 'absolute', inset: 0,
    background: 'radial-gradient(ellipse at 46% 62%, rgba(240,192,96,0.22), rgba(10,8,6,0.82) 72%)',
  }} />
);

export const RainOverlay: React.FC<{ frame: number }> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drift = (f * 12) % 1080;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity: 0.5 }}>
      {Array.from({ length: 28 }).map((_, i) => {
        const bx = (i * 149) % 1980 - 40;
        const by = (i * 233 + drift) % 1180 - 60;
        return (
          <div key={i} style={{
            position: 'absolute', left: bx, top: by, width: 3, height: 34,
            background: 'rgba(210,214,220,0.5)', transform: 'rotate(18deg)',
          }} />
        );
      })}
    </div>
  );
};

export const SpotlightOverlay: React.FC = () => (
  <div style={{
    position: 'absolute', inset: 0,
    background: 'radial-gradient(circle at 50% 46%, transparent 16%, rgba(12,8,6,0.93) 56%)',
  }} />
);

// ======================= SVG-context versions (for composing scenes in one <svg>) =======================

// SVG speech bubble using foreignObject (Chromium/Remotion renders it)
export const SpeechBubbleSVG: React.FC<{
  text: string;
  x: number;            // top-left corner of bubble box (screen space)
  y: number;
  width?: number;
  tailX?: number;       // px from bubble left edge where tail attaches — points to speaker
  tailH?: number;       // tail length toward speaker's head
  delay?: number;
  hideAfter?: number;
}> = ({ text, x, y, width = 620, tailX = width / 2, tailH = 34, delay = 0, hideAfter }) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [delay, delay + 12], [0.85, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.3)),
  });
  const fade = interpolate(frame, [delay, delay + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const outFade = hideAfter !== undefined
    ? interpolate(frame, [hideAfter, hideAfter + 6], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 1;
  const vis = fade * outFade;
  if (vis <= 0.01) return null;
  const h = Math.max(120, Math.ceil(text.length / 22) * 66 + 40);
  const tx = Math.min(width - 60, Math.max(60, tailX));
  return (
    <g transform={`translate(${x}, ${y})`} opacity={vis}>
      <g transform={`scale(${pop})`} style={{ transformOrigin: `${x + tx}px ${y + h + tailH}px` }}>
        <rect x={0} y={0} width={width} height={h} rx={24} fill="#FFFFFF" opacity={0.97} />
        <foreignObject x={0} y={0} width={width} height={h}>
          <div style={{
            background: '#FFFFFF', borderRadius: 22, padding: '18px 28px',
            fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 42, color: BUBBLE_TEXT,
            textAlign: 'center', lineHeight: 1.32,
          }}>
            {text}
          </div>
        </foreignObject>
        {/* tail — always points down toward the speaker's head */}
        <path d={`M ${tx - 22} ${h - 2} L ${tx + 22} ${h - 2} L ${tx} ${h + tailH} Z`} fill="#FFFFFF" opacity={0.98} />
      </g>
    </g>
  );
};

// SVG title plaque — dark plaque centered
export const TitleCardSVG: React.FC<{ text: string; sub?: string; variant?: 'red' | 'yellow' }> = ({ text, sub, variant = 'red' }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill={variant === 'red' ? PLAQUE_DARK : PLAQUE_MAROON} />
    <rect x={330} y={380} width={1260} height={330} rx={26}
      fill={variant === 'red' ? PLAQUE_DARK : PLAQUE_MAROON}
      stroke={PLAQUE_BORDER} strokeWidth={6} />
    <rect x={342} y={392} width={1236} height={306} rx={20} fill="none" stroke={PLAQUE_BORDER} strokeWidth={3} opacity={0.7} />
    <foreignObject x={360} y={400} width={1200} height={300}>
      <div style={{
        fontFamily: FONT_FAMILY, fontWeight: 800, fontSize: 78,
        color: variant === 'red' ? TITLE_RED : TITLE_YELLOW,
        textShadow: '3px 4px 0 rgba(0,0,0,0.55)',
        textAlign: 'center', lineHeight: 1.25, paddingTop: 10,
      }}>
        {text}
        {sub && <div style={{ fontSize: 34, color: CAPTION_TEXT, fontWeight: 600, marginTop: 10 }}>{sub}</div>}
      </div>
    </foreignObject>
  </g>
);

// SVG banner top-left
export const BannerSVG: React.FC<{ text: string }> = ({ text }) => {
  const w = 120 + text.length * 40;
  return (
    <g>
      <rect x={70} y={60} width={w} height={96} rx={16} fill={PLAQUE_DARK} stroke={PLAQUE_BORDER} strokeWidth={4} />
      <foreignObject x={80} y={66} width={w - 20} height={88}>
        <div style={{ fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 48, color: CAPTION_TEXT, textAlign: 'center' }}>
          {text}
        </div>
      </foreignObject>
    </g>
  );
};

// SVG caption card (moral)
export const CaptionCardSVG: React.FC<{ text: string }> = ({ text }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#000000" />
    <foreignObject x={140} y={440} width={1640} height={220}>
      <div style={{ fontFamily: FONT_FAMILY, fontWeight: 700, fontSize: 62, color: CAPTION_TEXT, textAlign: 'center', lineHeight: 1.45 }}>
        {text}
      </div>
    </foreignObject>
  </g>
);

// SVG vignette / night / spotlight via radialGradient
export const VignetteSVG: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="vg" cx="50%" cy="50%" r="62%">
        <stop offset="58%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.32} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#vg)" />
  </g>
);

export const NightOverlaySVG: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="ng" cx="46%" cy="62%" r="78%">
        <stop offset="0%" stopColor="#F0C060" stopOpacity={0.10} />
        <stop offset="58%" stopColor="#0A0806" stopOpacity={0.42} />
        <stop offset="100%" stopColor="#0A0806" stopOpacity={0.62} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#ng)" />
  </g>
);

export const SpotlightOverlaySVG: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="sg" cx="50%" cy="46%" r="60%">
        <stop offset="16%" stopColor="#0C0806" stopOpacity={0} />
        <stop offset="56%" stopColor="#0C0806" stopOpacity={0.93} />
        <stop offset="100%" stopColor="#0C0806" stopOpacity={0.97} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#sg)" />
  </g>
);

export const RainOverlaySVG: React.FC = () => {
  const f = useCurrentFrame();
  const drift = (f * 12) % 1180;
  return (
    <g opacity={0.45}>
      {Array.from({ length: 26 }).map((_, i) => {
        const bx = (i * 167) % 1960 - 30;
        const by = (i * 233 + drift) % 1180 - 60;
        return (
          <line key={i} x1={bx} y1={by} x2={bx + 8} y2={by + 34}
            stroke="rgba(210,214,220,0.55)" strokeWidth={3} />
        );
      })}
    </g>
  );
};
