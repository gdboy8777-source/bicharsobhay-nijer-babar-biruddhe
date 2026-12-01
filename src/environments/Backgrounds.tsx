import React from 'react';
import {
  OUTLINE, STROKE, GROUND, GROUND_DEEP, HOUSE_WALL, DOOR_MAROON, FOLIAGE, FOLIAGE_DEEP,
  WALL_TAN, WALL_TAN_DEEP, WALL_SAGE, WALL_STRIPE_A, WALL_STRIPE_B, HAIR_WHITE, NIGHT_BASE,
  WARM_GLOW, ROOF_TIN, CLOTH, SKIN_LIT, HAIR_BLACK,
} from '../style/tokens';
import { Character, CharacterId } from '../characters/Character';

// Ground line for characters in most exterior/interior scenes
export const BASE_Y = 950;

// ---------- helpers ----------
const CrossHatchDefs: React.FC = () => (
  <defs>
    <pattern id="hatch" width={56} height={56} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width={56} height={56} fill="none" />
      <path d="M 0 0 H 56" stroke={OUTLINE} strokeWidth={1.4} opacity={0.14} />
      <path d="M 0 28 H 56" stroke={OUTLINE} strokeWidth={1.4} opacity={0.10} />
    </pattern>
    <pattern id="straw" width={40} height={40} patternUnits="userSpaceOnUse" patternTransform="rotate(60)">
      <path d="M 0 0 H 40" stroke={OUTLINE} strokeWidth={1.6} opacity={0.18} />
    </pattern>
    <pattern id="tiles" width={120} height={120} patternUnits="userSpaceOnUse">
      <rect width={120} height={120} fill={CLOTH.cream} />
      <rect width={120} height={120} fill="none" stroke={OUTLINE} strokeWidth={1.5} opacity={0.25} />
      <path d="M 60 0 V 120 M 0 60 H 120" stroke={OUTLINE} strokeWidth={1} opacity={0.18} />
    </pattern>
    <pattern id="stripes" width={64} height={64} patternUnits="userSpaceOnUse">
      <rect width={64} height={64} fill={WALL_STRIPE_A} />
      <rect width={32} height={64} fill={WALL_STRIPE_B} />
    </pattern>
    <pattern id="plaster" width={110} height={110} patternUnits="userSpaceOnUse">
      <circle cx={18} cy={22} r={2.4} fill={OUTLINE} opacity={0.10} />
      <circle cx={72} cy={58} r={3} fill={OUTLINE} opacity={0.08} />
      <circle cx={46} cy={88} r={2} fill={OUTLINE} opacity={0.10} />
      <circle cx={94} cy={18} r={2.2} fill={OUTLINE} opacity={0.09} />
      <path d="M 30 64 l 12 8" stroke={OUTLINE} strokeWidth={1.5} opacity={0.10} />
    </pattern>
    <pattern id="matp" width={14} height={14} patternUnits="userSpaceOnUse">
      <path d="M 0 3.5 H 14 M 0 10.5 H 14" stroke={OUTLINE} strokeWidth={1.6} opacity={0.22} />
      <path d="M 3.5 0 V 14 M 10.5 0 V 14" stroke={OUTLINE} strokeWidth={1.2} opacity={0.14} />
    </pattern>
  </defs>
);

const MangoTree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path d="M -20 0 C -30 -120 -60 -200 -90 -300 L -30 -320 C -10 -220 10 -140 22 0 Z"
      fill="#6E5334" stroke={OUTLINE} strokeWidth={STROKE} />
    {/* low sweeping branch */}
    <path d="M -60 -230 C -140 -260 -230 -250 -320 -200" fill="none" stroke="#6E5334" strokeWidth={22} strokeLinecap="round" />
    {/* canopy blobs */}
    <ellipse cx={-140} cy={-360} rx={230} ry={120} fill={FOLIAGE_DEEP} stroke={OUTLINE} strokeWidth={STROKE} />
    <ellipse cx={60} cy={-420} rx={220} ry={130} fill={FOLIAGE} stroke={OUTLINE} strokeWidth={STROKE} />
    <ellipse cx={-40} cy={-300} rx={180} ry={100} fill={FOLIAGE} stroke={OUTLINE} strokeWidth={STROKE} />
    <ellipse cx={-250} cy={-260} rx={120} ry={70} fill={FOLIAGE} stroke={OUTLINE} strokeWidth={4} />
  </g>
);

const GuavaTree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path d="M -12 0 C -18 -60 -24 -120 -30 -170 L 26 -172 C 16 -110 12 -50 14 0 Z" fill="#8A7A5A" stroke={OUTLINE} strokeWidth={4} />
    <ellipse cx={0} cy={-230} rx={150} ry={90} fill={FOLIAGE} stroke={OUTLINE} strokeWidth={STROKE} />
    <ellipse cx={-70} cy={-180} rx={90} ry={55} fill={FOLIAGE_DEEP} stroke={OUTLINE} strokeWidth={4} />
    {[[-90, -210], [-40, -180], [30, -200], [80, -170], [10, -250], [60, -240]].map(([gx, gy], i) => (
      <circle key={i} cx={gx} cy={gy} r={11} fill="#9CC25A" stroke={OUTLINE} strokeWidth={3} />
    ))}
  </g>
);

const BananaPlant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path d="M 0 0 C -2 -40 -2 -80 0 -120" stroke="#5A6B3A" strokeWidth={14} fill="none" strokeLinecap="round" />
    {[-70, -40, 0, 40, 70].map((a, i) => (
      <path key={i}
        d={`M 0 -118 Q ${a * 1.4} ${-160 - Math.abs(a) * 0.4} ${a * 2.1} ${-130 - Math.abs(a) * 0.9}`}
        stroke={FOLIAGE_DEEP} strokeWidth={12} fill="none" strokeLinecap="round" />
    ))}
  </g>
);

const House: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    {/* wall */}
    <rect x={-260} y={-320} width={520} height={320} fill={HOUSE_WALL} stroke={OUTLINE} strokeWidth={STROKE} />
    {/* roof */}
    <path d="M -300 -320 L 0 -430 L 300 -320 Z" fill={ROOF_TIN} stroke={OUTLINE} strokeWidth={STROKE} strokeLinejoin="round" />
    {[-280, -230, -180, -130, -80, -30, 20, 70, 120, 170, 220, 270].map((rx, i) => (
      <path key={i} d={`M ${rx * 0.94} ${-326 - (1 - Math.abs(rx) / 300) * 20} L ${rx} -320`} stroke={OUTLINE} strokeWidth={2.5} opacity={0.35} />
    ))}
    {/* fascia stripe band */}
    <rect x={-300} y={-330} width={600} height={14} fill={CLOTH.grey} stroke={OUTLINE} strokeWidth={3} />
    {/* maroon double door */}
    <rect x={-70} y={-190} width={140} height={190} rx={6} fill={DOOR_MAROON} stroke={OUTLINE} strokeWidth={STROKE} />
    <line x1={0} y1={-190} x2={0} y2={0} stroke={OUTLINE} strokeWidth={3} />
    <circle cx={-14} cy={-96} r={5} fill={CLOTH.mustard} stroke={OUTLINE} strokeWidth={2} />
    <circle cx={14} cy={-96} r={5} fill={CLOTH.mustard} stroke={OUTLINE} strokeWidth={2} />
    {/* barred window */}
    <rect x={-220} y={-260} width={100} height={80} rx={4} fill="#3A2A1E22" stroke={OUTLINE} strokeWidth={STROKE} />
    <line x1={-195} y1={-260} x2={-195} y2={-180} stroke={OUTLINE} strokeWidth={4} />
    <line x1={-170} y1={-260} x2={-170} y2={-180} stroke={OUTLINE} strokeWidth={4} />
    <line x1={-145} y1={-260} x2={-145} y2={-180} stroke={OUTLINE} strokeWidth={4} />
  </g>
);

const Bench: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <rect x={-110} y={-46} width={220} height={16} rx={4} fill="#B08A5A" stroke={OUTLINE} strokeWidth={4} />
    <rect x={-90} y={-30} width={180} height={12} rx={3} fill="#B08A5A" stroke={OUTLINE} strokeWidth={4} />
    <line x1={-80} y1={-30} x2={-80} y2={0} stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
    <line x1={80} y1={-30} x2={80} y2={0} stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
  </g>
);

const TeaCup: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path d="M -16 -22 L 16 -22 L 12 0 Q 0 6 -12 0 Z" fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={3} />
    <ellipse cx={0} cy={2} rx={16} ry={4} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={3} />
  </g>
);


// ---------- v2 ambient / enrichment helpers ----------
const Chatai: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 340 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-w / 2} y={-12} width={w} height={26} rx={8} fill="#C7A96A" stroke={OUTLINE} strokeWidth={3.5} />
    <rect x={-w / 2} y={-12} width={w} height={26} rx={8} fill="url(#matp)" />
  </g>
);

const FlagLine: React.FC<{ x1: number; x2: number; y: number; frame: number }> = ({ x1, x2, y, frame }) => {
  const n = 9; const dx = (x2 - x1) / (n - 1);
  const cols = [CLOTH.rust, CLOTH.mustard, CLOTH.teal, CLOTH.cream, CLOTH.brick];
  return (
    <g>
      <path d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + 18} ${x2} ${y}`} stroke={OUTLINE} strokeWidth={3} fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const fx = x1 + i * dx; const sag = Math.sin((i / (n - 1)) * Math.PI) * 14;
        const fl = Math.sin(frame / 28 + i * 1.3) * 4;
        return <path key={i} d={`M ${fx - 14} ${y + sag} L ${fx + 14} ${y + sag} L ${fx + fl} ${y + sag + 34} Z`}
          fill={cols[i % cols.length]} stroke={OUTLINE} strokeWidth={2.5} />;
      })}
    </g>
  );
};

const Steam: React.FC<{ x: number; y: number; frame: number; dark?: boolean; s?: number }> = ({ x, y, frame, dark, s = 1 }) => {
  const col = dark ? '#5A5248' : '#FFFFFF';
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={dark ? 0.5 : 0.55}>
      {[0, 1, 2].map((i) => {
        const ph = ((frame + i * 30) % 90) / 90;
        const py = -ph * 70; const px = Math.sin(ph * 6 + i) * 12; const r = 8 + ph * 14;
        return <circle key={i} cx={px} cy={py} r={r} fill={col} opacity={0.55 * (1 - ph)} />;
      })}
    </g>
  );
};

const Stars: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    {[[160, 140], [420, 90], [760, 150], [1100, 100], [1380, 160], [1700, 110], [600, 220], [1250, 230]].map(([sx, sy], i) => {
      const op = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(frame / 22 + i * 2.1));
      return <circle key={i} cx={sx} cy={sy} r={2.6} fill="#E8E4DC" opacity={op} />;
    })}
  </g>
);

const Moon: React.FC = () => (
  <g transform="translate(1520, 190)">
    <circle r={150} fill={WARM_GLOW} opacity={0.07} />
    <circle r={46} fill="#E8E4DC" opacity={0.92} />
    <circle cx={20} cy={-10} r={40} fill={NIGHT_BASE} />
  </g>
);

const Fireflies: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    {[[380, 600], [700, 660], [980, 580], [1240, 690], [1500, 620], [560, 720]].map(([fx, fy], i) => {
      const op = Math.max(0, Math.sin(frame / 14 + i * 2.6)) * 0.9;
      const dx = Math.sin(frame / 40 + i) * 26; const dy = Math.cos(frame / 33 + i * 2) * 14;
      return (
        <g key={i}>
          <circle cx={fx + dx} cy={fy + dy} r={5} fill={WARM_GLOW} opacity={op} />
          <circle cx={fx + dx} cy={fy + dy} r={2} fill="#FFF2C0" opacity={op} />
        </g>
      );
    })}
  </g>
);

const GrassTuft: React.FC<{ x: number; y: number; s?: number; frame?: number }> = ({ x, y, s = 1, frame = 0 }) => {
  const sw = Math.sin(frame / 55 + x) * 2;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={0.85}>
      {[-8, 0, 8].map((o, i) => (
        <path key={i} d={`M ${o} 0 Q ${o + sw} -10 ${o * 1.6 + sw} -20`} stroke={i === 1 ? '#5E7A48' : '#6E8A52'} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      ))}
    </g>
  );
};

const HayStack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path d="M -70 0 Q -60 -60 0 -74 Q 60 -60 70 0 Z" fill="#D8B96A" stroke={OUTLINE} strokeWidth={4} />
    <path d="M -50 -18 Q 0 -40 50 -18 M -38 -40 Q 0 -56 38 -40" stroke={OUTLINE} strokeWidth={2} fill="none" opacity={0.35} />
    <ellipse cx={0} cy={2} rx={76} ry={10} fill="#3A2A1E22" />
  </g>
);

const Kolshi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path d="M -20 -46 Q -30 -46 -28 -30 L -24 0 L 24 0 L 28 -30 Q 30 -46 20 -46 Z" fill="#B5764A" stroke={OUTLINE} strokeWidth={3.5} />
    <ellipse cx={0} cy={-48} rx={14} ry={5} fill="#8A5A36" stroke={OUTLINE} strokeWidth={3} />
    <ellipse cx={0} cy={2} rx={26} ry={6} fill="#3A2A1E22" />
  </g>
);

const Hen: React.FC<{ x: number; y: number; s?: number; frame?: number }> = ({ x, y, s = 1, frame = 0 }) => {
  const peck = frame % 90 < 12 ? 6 : 0;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-14} rx={22} ry={14} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={3.5} />
      <circle cx={16} cy={-30 - peck} r={9} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={3.5} />
      <path d={`M 24 ${-34 - peck} L 32 ${-32 - peck} L 24 ${-29 - peck} Z`} fill={CLOTH.mustard} stroke={OUTLINE} strokeWidth={2} />
      <path d="M 12 -44 Q 16 -50 20 -44" stroke={CLOTH.rust} strokeWidth={3} fill="none" />
      <ellipse cx={0} cy={2} rx={24} ry={5} fill="#3A2A1E22" />
    </g>
  );
};

const LeafSway: React.FC<{ x: number; y: number; frame: number; s?: number }> = ({ x, y, frame, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    {[-50, -15, 20, 55].map((o, i) => {
      const sw = Math.sin(frame / 48 + i * 1.5) * 3.5;
      return <path key={i} d={`M ${o * 0.4} -80 Q ${o + sw} -130 ${o * 2.1 + sw} -90`} stroke={FOLIAGE_DEEP} strokeWidth={11} fill="none" strokeLinecap="round" />;
    })}
  </g>
);

const Cracks: React.FC<{ pts: [number, number][] }> = ({ pts }) => (
  <g stroke={OUTLINE} strokeWidth={2.5} fill="none" opacity={0.35} strokeLinecap="round">
    {pts.map(([cx, cy], i) => <path key={i} d={`M ${cx} ${cy} l 14 22 l -10 18 l 16 26`} />)}
  </g>
);

const KanthaWall: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <path d="M -110 0 L 110 0 L 96 130 Q 0 148 -96 130 Z" fill={CLOTH.maroon} stroke={OUTLINE} strokeWidth={4} />
    <path d="M -70 40 Q 0 70 70 40 M -60 90 Q 0 118 60 90" stroke={CLOTH.cream} strokeWidth={3.5} fill="none" opacity={0.7} />
    <circle cx={0} cy={62} r={16} fill={CLOTH.mustard} stroke={OUTLINE} strokeWidth={2.5} opacity={0.9} />
  </g>
);

const Sachets: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g transform={`translate(${x}, ${y})`}>
    <line x1={-20} y1={0} x2={200} y2={0} stroke={OUTLINE} strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${i * 44}, ${Math.sin(frame / 40 + i) * 4})`}>
        <line x1={0} y1={0} x2={0} y2={40} stroke={OUTLINE} strokeWidth={2} />
        <rect x={-14} y={40} width={28} height={40} rx={4} fill={[CLOTH.rust, CLOTH.teal, CLOTH.mustard, CLOTH.brick, CLOTH.slate][i]} stroke={OUTLINE} strokeWidth={2.5} />
      </g>
    ))}
  </g>
);

const BookStack: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-46} y={-16} width={92} height={16} rx={3} fill={CLOTH.maroon} stroke={OUTLINE} strokeWidth={3} />
    <rect x={-40} y={-32} width={80} height={16} rx={3} fill={CLOTH.teal} stroke={OUTLINE} strokeWidth={3} />
    <rect x={-34} y={-46} width={68} height={14} rx={3} fill={CLOTH.mustard} stroke={OUTLINE} strokeWidth={3} />
  </g>
);

const OnionBraid: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <line x1={0} y1={0} x2={0} y2={26} stroke={OUTLINE} strokeWidth={2.5} />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={i % 2 === 0 ? -9 : 9} cy={34 + i * 15} r={11} fill={CLOTH.mustard} stroke={OUTLINE} strokeWidth={2.5} opacity={0.95} />
    ))}
  </g>
);

const DustMotes: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    {[[700, 300], [860, 420], [1020, 520], [1180, 360], [900, 610], [760, 500], [1100, 460], [1300, 560]].map(([mx, my], i) => {
      const dx = Math.sin(frame / 45 + i * 2) * 30;
      const dy = (frame * 0.6 + i * 90) % 500;
      return <circle key={i} cx={mx + dx} cy={my + dy * 0.4} r={3} fill={WARM_GLOW} opacity={0.35} />;
    })}
  </g>
);

const Birds: React.FC<{ frame: number; y?: number }> = ({ frame, y = 200 }) => {
  const t = ((frame + 200) % 640) / 640;
  const bx = -300 + t * 2600;
  const flap = Math.sin(frame / 5) * 6;
  return (
    <g transform={`translate(${bx}, ${y + Math.sin(t * 9) * 20})`} opacity={0.75}>
      {[0, 46, 96].map((o, i) => (
        <g key={i} transform={`translate(${o}, ${i * 10})`}>
          <path d={`M -12 ${-flap} Q 0 ${4} 0 0 M 12 ${-flap} Q 0 ${4} 0 0`} stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

// ---------- SET-01 Tribunal courtyard ----------
export const TribunalCourtyard_G: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <>
<CrossHatchDefs />
    {/* sky */}
    <rect width={1920} height={1080} fill="#E8DFC8" />
    {/* back house wall */}
    <rect x={330} y={210} width={1260} height={420} fill={WALL_TAN_DEEP} stroke={OUTLINE} strokeWidth={STROKE} />
    <rect x={330} y={210} width={1260} height={420} fill="url(#hatch)" />
    {/* barred windows on back wall */}
    {[520, 900, 1280].map((wx) => (
      <g key={wx}>
        <rect x={wx} y={300} width={120} height={90} rx={4} fill="#3A2A1E18" stroke={OUTLINE} strokeWidth={4} />
        <line x1={wx + 30} y1={300} x2={wx + 30} y2={390} stroke={OUTLINE} strokeWidth={3} />
        <line x1={wx + 60} y1={300} x2={wx + 60} y2={390} stroke={OUTLINE} strokeWidth={3} />
        <line x1={wx + 90} y1={300} x2={wx + 90} y2={390} stroke={OUTLINE} strokeWidth={3} />
      </g>
    ))}
    {/* ground */}
    <rect x={0} y={630} width={1920} height={450} fill={GROUND} />
    <rect x={0} y={630} width={1920} height={450} fill="url(#hatch)" opacity={0.5} />
    <line x1={0} y1={630} x2={1920} y2={630} stroke={OUTLINE} strokeWidth={4} />
    {/* mango tree left */}
    <MangoTree x={260} y={700} s={1.35} />
    {/* benches */}
    <Bench x={1150} y={880} s={1.2} />
    <Bench x={1520} y={930} s={1.0} />
    {/* v3: villagers SITTING on benches (narrator: বসেছিল, চা-পানি) with micro-loops */}
    <Character id="villager_b" x={1100} y={838} scale={0.62} expr="neutral" facing="left" arms="idle" action="sit" t={frame} />
    <Character id="villager_c" x={1240} y={838} scale={0.6} expr="neutral" facing="right" arms="idle" action="tea" t={frame + 40} />
    <Character id="villager_a" x={1480} y={888} scale={0.55} expr="neutral" facing="left" arms="idle" action="sit" t={frame + 90} />
    <Character id="villager_b" x={1610} y={888} scale={0.52} expr="neutral" facing="right" arms="idle" action="sit" t={frame + 130} />
    {/* standing villager leaning on wall */}
    <Character id="villager_a" x={760} y={760} scale={0.5} expr="neutral" facing="right" arms="idle" t={frame} />
    {/* tea cup on bench + steam (static one-off) */}
    <TeaCup x={1290} y={838} s={1.1} />
    <Steam x={1290} y={832} frame={frame} s={0.7} />
    {/* --- v2 enrichment: BD courtyard details --- */}
    <rect x={330} y={210} width={1260} height={420} fill="url(#plaster)" opacity={0.5} />
    <FlagLine x1={430} x2={1590} y={236} frame={frame} />
    <Chatai x={1155} y={898} w={360} />
    <Chatai x={1530} y={948} w={310} />
    {[[80, 644, 1.1], [500, 636, 0.9], [980, 636, 1.0], [1790, 646, 1.2]].map(([gx, gy, gs], i) => (
      <GrassTuft key={i} x={gx} y={gy} s={gs} frame={frame} />
    ))}
    <Birds frame={frame} y={150} />
  </>
);
export const TribunalCourtyard: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <TribunalCourtyard_G />
  </svg>
);

// ---------- SET-02 Majid home exterior ----------
export const HomeExterior_G: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <>
<CrossHatchDefs />
    <rect width={1920} height={1080} fill="#E8DFC8" />
    <House x={900} y={640} s={1.15} />
    {/* ground */}
    <rect x={0} y={640} width={1920} height={440} fill={GROUND} />
    <rect x={0} y={640} width={1920} height={440} fill="url(#hatch)" opacity={0.45} />
    <line x1={0} y1={640} x2={1920} y2={640} stroke={OUTLINE} strokeWidth={4} />
    {/* banana + palm */}
    <BananaPlant x={300} y={700} s={1.3} />
    <BananaPlant x={1730} y={680} s={1.1} />
    {/* clothesline */}
    <path d="M 1450 560 Q 1600 590 1760 560" stroke={OUTLINE} strokeWidth={3} fill="none" />
    <g transform={`rotate(${Math.sin(frame / 46) * 2.2}, 1560, 560)`}>
      <rect x={1510} y={575} width={70} height={90} fill={CLOTH.teal} stroke={OUTLINE} strokeWidth={3} />
      <rect x={1610} y={585} width={60} height={80} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={3} />
    </g>
    <line x1={1450} y1={560} x2={1450} y2={640} stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
    <line x1={1760} y1={560} x2={1760} y2={640} stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
    {/* --- v2 enrichment: homestead details --- */}
    <HayStack x={130} y={660} s={1.0} />
    <Kolshi x={1075} y={652} s={1.0} />
    <Kolshi x={1128} y={656} s={0.78} />
    <Hen x={1310} y={656} s={1.0} frame={frame} />
    <LeafSway x={300} y={706} frame={frame} s={0.9} />
    <LeafSway x={1730} y={686} frame={frame} s={0.8} />
    {[[420, 646], [660, 642], [1500, 648]].map(([gx, gy], i) => (
      <GrassTuft key={i} x={gx} y={gy} s={0.9} frame={frame} />
    ))}
    <Birds frame={frame} y={130} />
  </>
);
export const HomeExterior: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <HomeExterior_G />
  </svg>
);

// ---------- SET-03 Poor home interior ----------
export const HomeInterior_G: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <>
<CrossHatchDefs />
    {/* back wall */}
    <rect width={1920} height={760} fill={WALL_TAN} />
    <rect width={1920} height={760} fill="url(#hatch)" opacity={0.6} />
    {/* floor */}
    <rect y={760} width={1920} height={320} fill={GROUND_DEEP} />
    <rect y={760} width={1920} height={320} fill="url(#hatch)" />
    <line x1={0} y1={760} x2={1920} y2={760} stroke={OUTLINE} strokeWidth={4} />
    {/* bed (left) */}
    <rect x={120} y={560} width={560} height={210} rx={10} fill="#8A6A45" stroke={OUTLINE} strokeWidth={STROKE} />
    <rect x={140} y={520} width={220} height={60} rx={12} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={4} />
    <rect x={120} y={548} width={560} height={30} rx={8} fill={CLOTH.teal} stroke={OUTLINE} strokeWidth={4} />
    <line x1={140} y1={770} x2={140} y2={840} stroke={OUTLINE} strokeWidth={8} strokeLinecap="round" />
    <line x1={660} y1={770} x2={660} y2={840} stroke={OUTLINE} strokeWidth={8} strokeLinecap="round" />
    {/* small table (right) */}
    <rect x={1330} y={640} width={300} height={26} rx={6} fill="#B08A5A" stroke={OUTLINE} strokeWidth={4} />
    <line x1={1360} y1={666} x2={1360} y2={800} stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
    <line x1={1600} y1={666} x2={1600} y2={800} stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
    {/* medicine bottle + paper on table */}
    <rect x={1390} y={580} width={44} height={62} rx={8} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={3.5} />
    <rect x={1396} y={566} width={32} height={18} rx={4} fill={CLOTH.rust} stroke={OUTLINE} strokeWidth={3} />
    <rect x={1450} y={600} width={130} height={42} rx={3} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={3} />
    <line x1={1462} y1={614} x2={1568} y2={614} stroke={OUTLINE} strokeWidth={2.5} opacity={0.6} />
    <line x1={1462} y1={626} x2={1540} y2={626} stroke={OUTLINE} strokeWidth={2.5} opacity={0.6} />
    {/* rice tin on floor */}
    <rect x={1180} y={700} width={110} height={90} rx={8} fill="#9AA0A8" stroke={OUTLINE} strokeWidth={4} />
    <rect x={1180} y={700} width={110} height={22} rx={8} fill={CLOTH.slate} stroke={OUTLINE} strokeWidth={3} />
    {/* calendar on wall */}
    <rect x={900} y={300} width={120} height={160} rx={6} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={4} />
    <rect x={900} y={300} width={120} height={34} fill={CLOTH.brick} stroke={OUTLINE} strokeWidth={3} />
    <line x1={915} y1={370} x2={1005} y2={370} stroke={OUTLINE} strokeWidth={2.5} opacity={0.5} />
    <line x1={915} y1={396} x2={1005} y2={396} stroke={OUTLINE} strokeWidth={2.5} opacity={0.5} />
    <line x1={915} y1={422} x2={1005} y2={422} stroke={OUTLINE} strokeWidth={2.5} opacity={0.5} />
    {/* barred window */}
    <rect x={520} y={300} width={150} height={100} rx={4} fill="#3A2A1E18" stroke={OUTLINE} strokeWidth={4} />
    <line x1={558} y1={300} x2={558} y2={400} stroke={OUTLINE} strokeWidth={3} />
    <line x1={597} y1={300} x2={597} y2={400} stroke={OUTLINE} strokeWidth={3} />
    <line x1={636} y1={300} x2={636} y2={400} stroke={OUTLINE} strokeWidth={3} />
    {/* v3: light shaft from window */}
    <path d="M 520 300 L 670 300 L 900 760 L 640 760 Z" fill="#F0EDE5" opacity={0.10} />
    {/* --- v2 enrichment: interior life --- */}
    <KanthaWall x={1240} y={280} />
    <g transform="translate(1520, 470)">
      <rect x={-120} y={0} width={240} height={16} fill="#B08A5A" stroke={OUTLINE} strokeWidth={3.5} />
      <Kolshi x={-70} y={0} s={0.6} />
      <Kolshi x={0} y={0} s={0.5} />
      <Kolshi x={66} y={0} s={0.55} />
    </g>
    <Chatai x={430} y={828} w={520} />
    <path d="M 1700 0 Q 1680 90 1712 180 Q 1674 260 1706 330" stroke="#F0EDE5" strokeWidth={54} fill="none" opacity={0.28} strokeLinecap="round" />
  </>
);
export const HomeInterior: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <HomeInterior_G />
  </svg>
);

// ---------- SET-04 Kuddus land (day) ----------
export const KuddusLand_G: React.FC<{ showSurveyStake?: boolean; frame?: number }> = ({ showSurveyStake = false, frame = 0 }) => (
  <>
<CrossHatchDefs />
    <rect width={1920} height={1080} fill="#E8DFC8" />
    {/* distant hedge line */}
    <rect x={0} y={520} width={1920} height={110} fill={FOLIAGE_DEEP} opacity={0.5} />
    {/* ground plot */}
    <rect x={0} y={630} width={1920} height={450} fill={GROUND} />
    <rect x={0} y={630} width={1920} height={450} fill="url(#hatch)" opacity={0.4} />
    <line x1={0} y1={630} x2={1920} y2={630} stroke={OUTLINE} strokeWidth={4} />
    {/* guava tree right */}
    <GuavaTree x={1620} y={760} s={1.25} />
    {/* bamboo fence far left */}
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1={60 + i * 90} y1={640} x2={60 + i * 90} y2={800} stroke="#8A7A5A" strokeWidth={12} strokeLinecap="round" />
    ))}
    <line x1={30} y1={680} x2={420} y2={680} stroke="#8A7A5A" strokeWidth={8} />
    <line x1={30} y1={740} x2={420} y2={740} stroke="#8A7A5A" strokeWidth={8} />
    {/* original boundary stake (notch marker) */}
    <g>
      <line x1={980} y1={640} x2={980} y2={800} stroke="#8A7A5A" strokeWidth={16} strokeLinecap="round" />
      <line x1={972} y1={676} x2={988} y2={666} stroke="#6E5334" strokeWidth={6} strokeLinecap="round" />
    </g>
    {/* survey stake with red string (present day only) */}
    {showSurveyStake && (
      <g>
        <line x1={880} y1={640} x2={880} y2={800} stroke="#9A8A6A" strokeWidth={14} strokeLinecap="round" />
        <circle cx={880} cy={690} r={6} fill="#C04030" />
        <path d="M 880 690 Q 830 720 700 760" stroke="#C04030" strokeWidth={4} fill="none" />
        <line x1={700} y1={640} x2={700} y2={800} stroke="#9A8A6A" strokeWidth={14} strokeLinecap="round" />
        <circle cx={700} cy={690} r={6} fill="#C04030" />
        <path d="M 700 690 Q 560 740 420 780" stroke="#C04030" strokeWidth={4} fill="none" />
        <line x1={420} y1={640} x2={420} y2={800} stroke="#9A8A6A" strokeWidth={14} strokeLinecap="round" />
        <circle cx={420} cy={690} r={6} fill="#C04030" />
      </g>
    )}
    {/* --- v2 enrichment: field details --- */}
    {[[60, 700, 1.0], [160, 760, 0.8], [520, 700, 0.9], [700, 690, 0.85], [860, 700, 1.0], [1080, 690, 0.9], [1240, 700, 1.05], [1400, 690, 0.8], [1760, 700, 1.0]].map(([gx, gy, gs], i) => (
      <GrassTuft key={i} x={gx} y={gy} s={gs} frame={frame} />
    ))}
    <HayStack x={100} y={706} s={0.75} />
    {[[60, 680], [150, 680], [240, 680], [330, 680], [60, 740], [150, 740], [240, 740], [330, 740]].map(([fx, fy], i) => (
      <g key={i} stroke={OUTLINE} strokeWidth={3} opacity={0.5}>
        <line x1={fx - 10} y1={fy - 6} x2={fx + 10} y2={fy + 6} />
        <line x1={fx - 10} y1={fy + 6} x2={fx + 10} y2={fy - 6} />
      </g>
    ))}
    {/* v3: falling guava leaf */}
    {(() => {
      const t = (frame % 260) / 260;
      const lx = 1500 + Math.sin(t * 9) * 60 + t * 120;
      const ly = 420 + t * 380;
      const rot = t * 340;
      return t < 0.85 ? (
        <path d={`M ${lx} ${ly} q 10 -6 20 0 q -10 8 -20 0 Z`} fill={FOLIAGE}
          stroke={OUTLINE} strokeWidth={2} opacity={0.7} transform={`rotate(${rot} ${lx} ${ly})`} />
      ) : null;
    })()}
  </>
);
export const KuddusLand: React.FC<{ showSurveyStake?: boolean }> = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <KuddusLand_G showSurveyStake={true} />
  </svg>
);

// ---------- SET-05 Kuddus home interior ----------
export const KuddusHome_G: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <>
<CrossHatchDefs />
    <rect width={1920} height={760} fill={WALL_SAGE} />
    <rect y={760} width={1920} height={320} fill={GROUND_DEEP} />
    <line x1={0} y1={760} x2={1920} y2={760} stroke={OUTLINE} strokeWidth={4} />
    {/* bed */}
    <rect x={1300} y={540} width={520} height={220} rx={10} fill="#8A6A45" stroke={OUTLINE} strokeWidth={STROKE} />
    <rect x={1320} y={500} width={200} height={60} rx={12} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={4} />
    {/* curtain */}
    <path d="M 560 220 Q 700 250 840 220 L 840 640 Q 700 660 560 640 Z" fill={CLOTH.maroon} stroke={OUTLINE} strokeWidth={4} opacity={0.92} />
    <line x1={560} y1={220} x2={840} y2={220} stroke={OUTLINE} strokeWidth={6} />
    {/* medicine packet on floor */}
    <rect x={1120} y={720} width={110} height={60} rx={6} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={3.5} />
    <rect x={1134} y={736} width={82} height={28} rx={4} fill={CLOTH.rust} opacity={0.7} />
    {/* barred window */}
    <rect x={1500} y={300} width={140} height={100} rx={4} fill="#3A2A1E18" stroke={OUTLINE} strokeWidth={4} />
    <line x1={1535} y1={300} x2={1535} y2={400} stroke={OUTLINE} strokeWidth={3} />
    <line x1={1570} y1={300} x2={1570} y2={400} stroke={OUTLINE} strokeWidth={3} />
    <line x1={1605} y1={300} x2={1605} y2={400} stroke={OUTLINE} strokeWidth={3} />
    {/* --- v2 enrichment: worn-house texture --- */}
    <rect width={1920} height={760} fill="url(#plaster)" opacity={0.4} />
    <Cracks pts={[[420, 340], [960, 500]]} />
    <Chatai x={760} y={836} w={440} />
    <Kolshi x={170} y={810} s={0.9} />
  </>
);
export const KuddusHome: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <KuddusHome_G />
  </svg>
);

// ---------- SET-06 Tea shop / market ----------
export const TeaShop_G: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <>
<CrossHatchDefs />
    {/* tile wall */}
    <rect width={1920} height={700} fill="url(#tiles)" />
    {/* tin roof edge */}
    <rect x={0} y={0} width={1920} height={90} fill={ROOF_TIN} stroke={OUTLINE} strokeWidth={STROKE} />
    {/* floor */}
    <rect y={700} width={1920} height={380} fill={GROUND_DEEP} />
    <line x1={0} y1={700} x2={1920} y2={700} stroke={OUTLINE} strokeWidth={4} />
    {/* counter */}
    <rect x={220} y={480} width={620} height={200} fill="#B08A5A" stroke={OUTLINE} strokeWidth={STROKE} />
    <rect x={220} y={480} width={620} height={26} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={4} />
    {/* kettle on stove */}
    <ellipse cx={430} cy={470} rx={70} ry={14} fill={WALL_TAN_DEEP} stroke={OUTLINE} strokeWidth={3} />
    <path d="M 390 420 Q 430 380 470 420 L 470 462 Q 430 476 390 462 Z" fill="#4A4438" stroke={OUTLINE} strokeWidth={4} />
    <path d="M 390 428 Q 350 432 356 452" stroke={OUTLINE} strokeWidth={7} fill="none" strokeLinecap="round" />
    {/* cups stack */}
    {[0, 1, 2].map((i) => <TeaCup key={i} x={640 + i * 4} y={462 - i * 16} s={1.0} />)}
    {/* vegetable baskets */}
    <path d="M 1100 620 Q 1200 600 1300 620 L 1280 700 L 1120 700 Z" fill="#B08A5A" stroke={OUTLINE} strokeWidth={4} />
    <circle cx={1160} cy={612} r={16} fill={CLOTH.rust} stroke={OUTLINE} strokeWidth={3} />
    <circle cx={1200} cy={608} r={16} fill="#9CC25A" stroke={OUTLINE} strokeWidth={3} />
    <circle cx={1240} cy={612} r={16} fill={CLOTH.mustard} stroke={OUTLINE} strokeWidth={3} />
    {/* hanging scale */}
    <line x1={1550} y1={90} x2={1550} y2={220} stroke={OUTLINE} strokeWidth={4} />
    <line x1={1470} y1={220} x2={1630} y2={220} stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
    <line x1={1470} y1={220} x2={1450} y2={320} stroke={OUTLINE} strokeWidth={4} />
    <circle cx={1450} cy={340} r={26} fill={CLOTH.grey} stroke={OUTLINE} strokeWidth={4} />
    <line x1={1630} y1={220} x2={1650} y2={320} stroke={OUTLINE} strokeWidth={4} />
    <path d="M 1626 330 Q 1650 366 1674 330 Z" fill={CLOTH.grey} stroke={OUTLINE} strokeWidth={4} />
    {/* --- v2 enrichment: tea shop life --- */}
    <Sachets x={760} y={110} frame={frame} />
    <Steam x={430} y={372} frame={frame} s={0.9} />
    <ellipse cx={430} cy={466} rx={56} ry={10} fill={WARM_GLOW} opacity={0.3 + 0.12 * Math.sin(frame / 9)} />
    <g transform="translate(700, 480)">
      <rect x={-40} y={-64} width={80} height={64} rx={6} fill="#9AA0A8" stroke={OUTLINE} strokeWidth={3.5} />
      <rect x={-40} y={-64} width={80} height={14} rx={6} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={2.5} />
    </g>
    <g transform="translate(788, 480)">
      <rect x={-36} y={-52} width={72} height={52} rx={6} fill="#8FA6A0" stroke={OUTLINE} strokeWidth={3.5} />
      <rect x={-36} y={-52} width={72} height={12} rx={6} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={2.5} />
    </g>
    <Chatai x={960} y={884} w={420} />
  </>
);
export const TeaShop: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <TeaShop_G />
  </svg>
);

// ---------- SET-07 Nila-Shafiq room (urban) ----------
export const NilaRoom_G: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <>
<CrossHatchDefs />
    {/* striped wallpaper */}
    <rect width={1920} height={720} fill="url(#stripes)" />
    {/* wainscot */}
    <rect y={620} width={1920} height={140} fill="#7A5A3A" stroke={OUTLINE} strokeWidth={STROKE} />
    <line x1={0} y1={620} x2={1920} y2={620} stroke={OUTLINE} strokeWidth={3} />
    {/* floor */}
    <rect y={760} width={1920} height={320} fill="#A08A68" />
    <line x1={0} y1={760} x2={1920} y2={760} stroke={OUTLINE} strokeWidth={4} />
    {/* wooden table */}
    <rect x={760} y={560} width={420} height={30} rx={6} fill="#B08A5A" stroke={OUTLINE} strokeWidth={4} />
    <line x1={800} y1={590} x2={800} y2={760} stroke={OUTLINE} strokeWidth={8} strokeLinecap="round" />
    <line x1={1140} y1={590} x2={1140} y2={760} stroke={OUTLINE} strokeWidth={8} strokeLinecap="round" />
    {/* cups on table */}
    <TeaCup x={880} y={548} s={0.9} />
    <TeaCup x={1040} y={548} s={0.9} />
    {/* wall clock */}
    <circle cx={1400} cy={330} r={80} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={STROKE} />
    <circle cx={1400} cy={330} r={62} fill="none" stroke={OUTLINE} strokeWidth={3} opacity={0.4} />
    <line x1={1400} y1={330} x2={1400} y2={288} stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
    <line x1={1400} y1={330} x2={1432} y2={346} stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
    {/* window */}
    <rect x={300} y={280} width={160} height={120} rx={4} fill="#3A2A1E18" stroke={OUTLINE} strokeWidth={4} />
    <line x1={380} y1={280} x2={380} y2={400} stroke={OUTLINE} strokeWidth={3} />
    {/* v3: evening light shaft */}
    <path d="M 300 280 L 460 280 L 700 760 L 460 760 Z" fill="#F0EDE5" opacity={0.09} />
    {/* --- v2 enrichment: study corner --- */}
    <BookStack x={980} y={560} />
    <g transform="translate(1120, 560)">
      <ellipse cx={0} cy={-30} rx={70} ry={30} fill={WARM_GLOW} opacity={0.18} />
      <path d="M -14 0 L -10 -44 L 10 -44 L 14 0 Z" fill={CLOTH.slate} stroke={OUTLINE} strokeWidth={3} />
      <circle cx={0} cy={-50} r={9} fill={WARM_GLOW} stroke={OUTLINE} strokeWidth={3} />
    </g>
    <Chatai x={560} y={868} w={480} />
    <rect x={300} y={280} width={160} height={120} rx={4} fill="#F0EDE5" opacity={0.12} />
  </>
);
export const NilaRoom: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <NilaRoom_G />
  </svg>
);

// ---------- SET-08 Village kitchen ----------
export const Kitchen_G: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <>
<CrossHatchDefs />
    <rect width={1920} height={740} fill="#8A7048" />
    <rect width={1920} height={740} fill="url(#hatch)" opacity={0.8} />
    <rect y={740} width={1920} height={340} fill={GROUND_DEEP} />
    <line x1={0} y1={740} x2={1920} y2={740} stroke={OUTLINE} strokeWidth={4} />
    {/* wooden shelf with tin jars */}
    <rect x={200} y={300} width={520} height={22} fill="#B08A5A" stroke={OUTLINE} strokeWidth={4} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={250 + i * 150} y={220 - i * 4} width={100} height={80 - i * 4} rx={6}
          fill={[CLOTH.brick, CLOTH.teal, CLOTH.mustard][i]} stroke={OUTLINE} strokeWidth={4} />
        <rect x={250 + i * 150} y={212 - i * 4} width={100} height={18} rx={6} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={3} />
      </g>
    ))}
    {/* clay stove (unoon) */}
    <ellipse cx={1240} cy={742} rx={160} ry={26} fill={WALL_TAN_DEEP} stroke={OUTLINE} strokeWidth={3} />
    <path d="M 1120 740 Q 1108 620 1160 600 L 1320 600 Q 1372 620 1360 740 Z" fill={WALL_TAN_DEEP} stroke={OUTLINE} strokeWidth={STROKE} />
    <ellipse cx={1250} cy={604} rx={54} ry={16} fill="#2E2418" stroke={OUTLINE} strokeWidth={4} />
    <ellipse cx={1160} cy={616} rx={26} ry={10} fill="#2E2418" stroke={OUTLINE} strokeWidth={3} />
    {/* pot on stove */}
    <path d="M 1204 560 Q 1250 522 1296 560 L 1290 598 L 1210 598 Z" fill="#4A4438" stroke={OUTLINE} strokeWidth={4} />
    <path d="M 1226 604 Q 1204 622 1188 618" stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 1274 604 Q 1296 622 1312 618" stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" />
    {/* hanging lantern */}
    <line x1={1560} y1={0} x2={1560} y2={180} stroke={OUTLINE} strokeWidth={3} />
    <g transform="translate(1560, 230)">
      <path d="M -34 -34 Q 0 -66 34 -34 L 34 34 Q 0 66 -34 34 Z" fill={WARM_GLOW} stroke={OUTLINE} strokeWidth={4} opacity={0.9} />
      <rect x={-26} y={-56} width={52} height={22} rx={6} fill={CLOTH.mustard} stroke={OUTLINE} strokeWidth={4} />
    </g>
    <circle cx={1560} cy={240} r={150} fill={WARM_GLOW} opacity={0.18} />
    {/* --- v2 enrichment: cooking life --- */}
    <Steam x={1250} y={548} frame={frame} dark s={0.85} />
    <ellipse cx={1250} cy={726} rx={92} ry={13} fill={WARM_GLOW} opacity={0.26 + 0.14 * Math.sin(frame / 7)} />
    <OnionBraid x={900} y={110} />
    <OnionBraid x={986} y={130} />
    <Kolshi x={1690} y={742} s={0.95} />
    <Kolshi x={1756} y={744} s={0.75} />
    <Kolshi x={1814} y={746} s={0.6} />
  </>
);
export const Kitchen: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <Kitchen_G />
  </svg>
);

// ---------- SET-09 Night land ----------
export const NightLand_G: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <>
<CrossHatchDefs />
    <rect width={1920} height={1080} fill={NIGHT_BASE} />
    {/* silhouettes */}
    <ellipse cx={1660} cy={520} rx={190} ry={110} fill="#12100E" />
    <path d="M 1630 760 C 1622 660 1616 600 1610 540 L 1650 540 C 1646 620 1644 690 1646 760 Z" fill="#12100E" />
    {/* ground barely visible */}
    <rect y={640} width={1920} height={440} fill="#2E2418" />
    <line x1={0} y1={640} x2={1920} y2={640} stroke="#0E0C0A" strokeWidth={4} />
    {/* stake silhouette */}
    <line x1={960} y1={640} x2={960} y2={800} stroke="#0E0C0A" strokeWidth={16} strokeLinecap="round" />
    {/* lantern glow pool (v3: brighter so characters read) */}
    <circle cx={920} cy={700} r={340} fill={WARM_GLOW} opacity={0.20} />
    <circle cx={920} cy={700} r={210} fill={WARM_GLOW} opacity={0.24} />
    <circle cx={920} cy={700} r={120} fill={WARM_GLOW} opacity={0.22} />
    {/* --- v2 enrichment: night life --- */}
    <Stars frame={frame} />
    <Moon />
    <ellipse cx={260} cy={560} rx={240} ry={120} fill="#12100E" />
    <Fireflies frame={frame} />
  </>
);
export const NightLand: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <NightLand_G />
  </svg>
);

// ---------- Emotional spotlight insert (near-black + circular spotlight) ----------
export const SpotlightFrame_G: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <>
<rect width={1920} height={1080} fill="#0E0C0A" />
    <circle cx={960} cy={520} r={430} fill="#241E16" opacity={0.85} />
    <circle cx={960} cy={520} r={310} fill="#322A1E" opacity={0.9} />
    {/* --- v2 enrichment: dust in the light --- */}
    <DustMotes frame={frame} />
  </>
);
export const SpotlightFrame: React.FC = () => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
    <SpotlightFrame_G />
  </svg>
);

// ----------.SET-08b Kitchen with mother seated (variant used for conversation scenes) ----------
export const SETS: Record<string, React.FC> = {
  tribunal: TribunalCourtyard,
  home_ext: HomeExterior,
  home_int: HomeInterior,
  land: KuddusLand,
  kuddus_home: KuddusHome,
  tea_shop: TeaShop,
  nila_room: NilaRoom,
  kitchen: Kitchen,
  night_land: NightLand,
  spotlight: SpotlightFrame,
};
