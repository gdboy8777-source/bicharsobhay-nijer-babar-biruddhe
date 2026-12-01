import React from 'react';
import {
  OUTLINE, STROKE, SKIN_LIT, SKIN_MID, HAIR_BLACK, HAIR_WHITE, BLUSH, CLOTH,
} from '../style/tokens';

// ---------- shared primitive types ----------
export type Expr = 'neutral' | 'sad' | 'angry' | 'shock' | 'worry' | 'calm';
export type Mouth = 'closed' | 'open' | 'half' | 'oh' | 'smile' | 'frown';
export type Facing = 'left' | 'right';
export type ArmPose = 'idle' | 'front' | 'gesture' | 'holdUp' | 'carry';

// ---------- eyes / brows / mouth (face is mirrored via parent <g>) ----------
export const Eyes: React.FC<{ expr: Expr; cx?: number; cy?: number; pupilShift?: number }> = ({ expr, cx = 0, cy = 0, pupilShift = 0 }) => {
  // almond eyes: white ellipse + pupil + upper lid line; pupil side-shift for worry/sad + eye contact
  const px = (expr === 'sad' || expr === 'worry' ? -4 : 0) + pupilShift;
  const closed = expr === 'calm';
  const eye = (ex: number) => closed ? (
    <path d={`M ${ex - 16} ${cy} Q ${ex} ${cy + 6} ${ex + 16} ${cy}`} stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
  ) : (
    <g key={ex}>
      <ellipse cx={ex} cy={cy} rx={16} ry={11} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={4} />
      <circle cx={ex + px} cy={cy + 1} r={5.5} fill={OUTLINE} />
      <path d={`M ${ex - 17} ${cy - 6} Q ${ex} ${cy - 15} ${ex + 17} ${cy - 6}`} stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
  return <>{eye(cx - 32)}{eye(cx + 32)}</>;
};

export const Brows: React.FC<{ expr: Expr; cx?: number; cy?: number }> = ({ expr, cx = 0, cy = 0 }) => {
  // angry: inner ends down (steep \ /); sad: inner ends up; neutral: flat arcs
  const tilt = expr === 'angry' ? 10 : expr === 'sad' || expr === 'worry' ? -9 : 0;
  const lift = expr === 'shock' ? -6 : 0;
  const brow = (bx: number, dir: 1 | -1) => (
    <path
      key={bx}
      d={`M ${bx - 20} ${cy + dir * tilt * 0.5 + lift} Q ${bx} ${cy - 8 + lift} ${bx + 20} ${cy - dir * tilt * 0.5 + lift}`}
      stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round"
    />
  );
  return <>{brow(cx - 32, -1)}{brow(cx + 32, 1)}</>;
};

export const MouthShape: React.FC<{ mouth: Mouth; cy: number }> = ({ mouth, cy }) => {
  switch (mouth) {
    case 'open':
      return <ellipse cx={0} cy={cy} rx={13} ry={17} fill={OUTLINE} stroke={OUTLINE} strokeWidth={3} />;
    case 'half':
      return <ellipse cx={0} cy={cy + 2} rx={9} ry={8} fill={OUTLINE} stroke={OUTLINE} strokeWidth={2.5} />;
    case 'oh':
      return <circle cx={0} cy={cy + 2} r={11} fill={OUTLINE} stroke={OUTLINE} strokeWidth={3} />;
    case 'smile':
      return <path d={`M -16 ${cy - 2} Q 0 ${cy + 14} 16 ${cy - 2}`} stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" />;
    case 'frown':
      return <path d={`M -14 ${cy + 6} Q 0 ${cy - 8} 14 ${cy + 6}`} stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" />;
    default:
      return <path d={`M -14 ${cy} Q 0 ${cy + 5} 14 ${cy}`} stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" />;
  }
};

// ---------- hair systems (drawn relative to head center cx=0, cy=0, head rx=56 ry=74) ----------
export type HairKind = 'baldWhiteSide' | 'whiteSideBeard' | 'greySide' | 'curlyBlack' | 'partBraid' | 'partBraidLong' | 'scarf' | 'scarfGrey' | 'simple' | 'childTuft';

export const Hair: React.FC<{ kind: HairKind }> = ({ kind }) => {
  switch (kind) {
    case 'baldWhiteSide':
      return <SideHairPatch fill={HAIR_WHITE} />;
    case 'whiteSideBeard':
      return (
        <g>
          <SideHairPatch fill={HAIR_WHITE} />
          {/* big beard */}
          <path d="M -46 8 Q -44 78 0 84 Q 44 78 46 8 Q 30 30 0 30 Q -30 30 -46 8 Z"
            fill={HAIR_WHITE} stroke={OUTLINE} strokeWidth={4} />
        </g>
      );
    case 'greySide':
      return <SideHairPatch fill={CLOTH.grey} />;
    case 'curlyBlack': {
      // cluster of curl balls over the top
      const balls = [[-44, -52, 18], [-22, -64, 20], [2, -68, 21], [26, -62, 20], [46, -48, 18], [-8, -50, 16], [18, -48, 16]];
      return (
        <g>
          {balls.map(([bx, by, r], i) => (
            <circle key={i} cx={bx} cy={by} r={r} fill={HAIR_BLACK} stroke={OUTLINE} strokeWidth={4} />
          ))}
        </g>
      );
    }
    case 'partBraid':
    case 'partBraidLong': {
      const balls = kind === 'partBraid' ? 4 : 6;
      return (
        <g>
          {/* hair cap with center part */}
          <path d="M -57 -6 Q -62 -72 0 -76 Q 62 -72 57 -6 Q 40 -34 0 -36 Q -40 -34 -57 -6 Z"
            fill={HAIR_BLACK} stroke={OUTLINE} strokeWidth={4} />
          {/* braid balls down the back-left */}
          {Array.from({ length: balls }).map((_, i) => (
            <circle key={i} cx={-58 - 6} cy={-20 + i * 26} r={12 - i * 0.8}
              fill={HAIR_BLACK} stroke={OUTLINE} strokeWidth={4} />
          ))}
        </g>
      );
    }
    case 'scarf':
    case 'scarfGrey': {
      const sc = kind === 'scarf' ? CLOTH.cream : CLOTH.grey;
      return (
        <g>
          {/* scarf framing the face */}
          <path d="M -62 -70 Q 0 -92 62 -70 Q 76 -20 60 44 Q 46 84 0 86 Q -46 84 -60 44 Q -76 -20 -62 -70 Z"
            fill={sc} stroke={OUTLINE} strokeWidth={4} />
          {/* face opening */}
          <ellipse cx={0} cy={-8} rx={44} ry={58} fill={SKIN_LIT} stroke={OUTLINE} strokeWidth={4} />
        </g>
      );
    }
    case 'simple':
      return (
        <path d="M -57 -2 Q -60 -74 0 -76 Q 60 -74 57 -2 Q 44 -44 20 -50 Q -24 -54 -57 -2 Z"
          fill={HAIR_BLACK} stroke={OUTLINE} strokeWidth={4} />
      );
    case 'childTuft':
      return (
        <g>
          <path d="M -52 0 Q -54 -66 0 -68 Q 54 -66 52 0 Q 36 -36 0 -38 Q -36 -36 -52 0 Z"
            fill={HAIR_BLACK} stroke={OUTLINE} strokeWidth={4} />
          <circle cx={34} cy={-52} r={9} fill={HAIR_BLACK} stroke={OUTLINE} strokeWidth={3} />
        </g>
      );
  }
};


// Side-hair patch — hugs the head curve (rx=56, ry=74 head)
export const SideHairPatch: React.FC<{ fill: string }> = ({ fill }) => (
  <g>
    <ellipse cx={-46} cy={-26} rx={17} ry={30} fill={fill} stroke={OUTLINE} strokeWidth={4} transform="rotate(14 -46 -26)" />
    <ellipse cx={46} cy={-26} rx={17} ry={30} fill={fill} stroke={OUTLINE} strokeWidth={4} transform="rotate(-14 46 -26)" />
  </g>
);

// ---------- forehead wrinkles (elderly) ----------
export const Wrinkles: React.FC<{ count?: number }> = ({ count = 2 }) => (
  <g stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" opacity={0.75}>
    {count >= 1 && <path d="M -26 -44 Q 0 -50 26 -44" fill="none" />}
    {count >= 2 && <path d="M -20 -56 Q 0 -61 20 -56" fill="none" />}
    {count >= 3 && <path d="M -14 -67 Q 0 -71 14 -67" fill="none" />}
  </g>
);

// ---------- round glasses (Jaalal Master) ----------
export const Glasses: React.FC<{ cy?: number }> = ({ cy = 0 }) => (
  <g stroke={OUTLINE} strokeWidth={4} fill="none">
    <circle cx={-32} cy={cy} r={20} />
    <circle cx={32} cy={cy} r={20} />
    <path d={`M -12 ${cy} L 12 ${cy}`} />
    <path d={`M ${-52} ${cy - 6} L ${-60} ${cy - 10}`} />
    <path d={`M ${52} ${cy - 6} L ${60} ${cy - 10}`} />
  </g>
);

// ---------- moustache ----------
export const Moustache: React.FC<{ cy: number }> = ({ cy }) => (
  <path d={`M -18 ${cy} Q -9 ${cy + 7} 0 ${cy + 5} Q 9 ${cy + 7} 18 ${cy}`} stroke={OUTLINE} strokeWidth={6} fill="none" strokeLinecap="round" />
);

// ---------- arm + mitten hand ----------
export const Arm: React.FC<{ x: number; y: number; angle: number; skin?: string; len?: number }> = ({
  x, y, angle, skin = SKIN_LIT, len = 52,
}) => {
  const hx = x + Math.sin((angle * Math.PI) / 180) * len;
  const hy = y + Math.cos((angle * Math.PI) / 180) * len;
  return (
    <g>
      <line x1={x} y1={y} x2={hx} y2={hy} stroke={OUTLINE} strokeWidth={STROKE + 2} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={13} fill={skin} stroke={OUTLINE} strokeWidth={STROKE} />
    </g>
  );
};

export { SKIN_LIT, SKIN_MID, BLUSH };
