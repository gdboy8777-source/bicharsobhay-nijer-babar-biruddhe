import React from 'react';
import { AbsoluteFill, useCurrentFrame, Audio, staticFile, interpolate, Easing } from 'remotion';
import timing from '../production/shot_timing.json';
import {
  TribunalCourtyard_G, HomeExterior_G, HomeInterior_G, KuddusLand_G, KuddusHome_G,
  TeaShop_G, NilaRoom_G, Kitchen_G, NightLand_G, SpotlightFrame_G,
} from '../environments/Backgrounds';
import { Character, CHARACTERS, CharacterSpec } from '../characters/Character';
import {
  SpeechBubbleSVG, TitleCardSVG, BannerSVG, CaptionCardSVG,
  NightOverlaySVG, SpotlightOverlaySVG, VignetteSVG, RainOverlaySVG,
} from '../ui/Overlay';
import { OUTLINE, CLOTH, WARM_GLOW, PLAQUE_DARK } from '../style/tokens';

const SET_MAP: Record<string, React.FC<any>> = {
  tribunal: TribunalCourtyard_G,
  home_ext: HomeExterior_G,
  home_int: HomeInterior_G,
  land: KuddusLand_G,
  kuddus_home: KuddusHome_G,
  tea_shop: TeaShop_G,
  nila_room: NilaRoom_G,
  kitchen: Kitchen_G,
  night_land: NightLand_G,
  spotlight: SpotlightFrame_G,
};

const charHeight = (id: string, sc: number): number =>
  ((CHARACTERS as Record<string, CharacterSpec>)[id]?.height ?? 420) * sc;

// ---------------- texture defs ----------------
export const TextureDefs: React.FC = () => (
  <defs>
    <pattern id="p_weave" width={14} height={14} patternUnits="userSpaceOnUse">
      <path d="M 0 7 H 14" stroke={OUTLINE} strokeWidth={1.2} opacity={0.16} />
      <path d="M 7 0 V 14" stroke={OUTLINE} strokeWidth={1.2} opacity={0.12} />
    </pattern>
    <pattern id="p_check" width={26} height={26} patternUnits="userSpaceOnUse">
      <path d="M 0 0 L 26 26" stroke={OUTLINE} strokeWidth={1.6} opacity={0.15} />
      <path d="M 26 0 L 0 26" stroke={OUTLINE} strokeWidth={1.6} opacity={0.15} />
    </pattern>
    <pattern id="p_stripe" width={18} height={18} patternUnits="userSpaceOnUse">
      <path d="M 9 0 V 18" stroke={OUTLINE} strokeWidth={1.4} opacity={0.14} />
    </pattern>
  </defs>
);

// ---------------- props ----------------
const Stake: React.FC<{ x: number; y?: number; h?: number; notch?: boolean; red?: boolean; sway?: boolean; frame?: number }> = ({ x, y = 950, h = 170, notch, red, sway, frame = 0 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <g transform={sway ? `rotate(${Math.sin(frame / 26) * 2.2}, 0, -${h})` : undefined}>
      <line x1={0} y1={-h} x2={0} y2={0} stroke="#8A7A5A" strokeWidth={16} strokeLinecap="round" />
      {notch && <line x1={-9} y1={-h + 36} x2={9} y2={-h + 28} stroke="#6E5334" strokeWidth={6} strokeLinecap="round" />}
      {red && (
        <>
          <circle cx={0} cy={-h + 40} r={7} fill="#C04030" stroke={OUTLINE} strokeWidth={2.5} />
          <path d={`M 0 ${-h + 46} Q -70 ${-h + 110} -180 ${-h + 130}`} stroke="#C04030" strokeWidth={5} fill="none" />
        </>
      )}
    </g>
    <ellipse cx={0} cy={4} rx={26} ry={8} fill="#3A2A1E40" />
  </g>
);

const Lantern: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <circle cx={0} cy={10} r={130} fill={WARM_GLOW} opacity={0.16} />
    <circle cx={0} cy={10} r={72} fill={WARM_GLOW} opacity={0.2} />
    <path d="M -30 -28 Q 0 -54 30 -28 L 30 28 Q 0 54 -30 28 Z" fill={WARM_GLOW} stroke={OUTLINE} strokeWidth={4.5} opacity={0.95} />
    <path d="M -30 -28 L 30 28 M 30 -28 L -30 28" stroke={OUTLINE} strokeWidth={2.5} opacity={0.5} />
    <rect x={-24} y={-52} width={48} height={22} rx={6} fill={CLOTH.mustard} stroke={OUTLINE} strokeWidth={4} />
    <path d="M -12 -52 Q 0 -74 12 -52" stroke={OUTLINE} strokeWidth={4} fill="none" />
    <ellipse cx={0} cy={30} rx={16} ry={7} fill={CLOTH.mustard} stroke={OUTLINE} strokeWidth={3} />
  </g>
);

const Spade: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s}) rotate(18)`}>
    <line x1={0} y1={-110} x2={0} y2={10} stroke="#6E5334" strokeWidth={9} strokeLinecap="round" />
    <path d="M -22 8 L 22 8 L 12 52 Q 0 64 -12 52 Z" fill="#7A8288" stroke={OUTLINE} strokeWidth={4} />
  </g>
);

const MoneyTable: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-150} y={-160} width={300} height={30} rx={6} fill="#B08A5A" stroke={OUTLINE} strokeWidth={4.5} />
    <line x1={-115} y1={-130} x2={-115} y2={0} stroke={OUTLINE} strokeWidth={8} strokeLinecap="round" />
    <line x1={115} y1={-130} x2={115} y2={0} stroke={OUTLINE} strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-70 + i * 38} y={-180 - i * 3} width={44} height={14} rx={3}
        fill="#8FA06A" stroke={OUTLINE} strokeWidth={3} />
    ))}
    <ellipse cx={0} cy={6} rx={190} ry={14} fill="#3A2A1E22" />
  </g>
);

const MapOpen: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-120} y={-90} width={240} height={170} rx={6} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={4.5} />
    <path d="M -85 -55 L -20 -70 L 70 -50 L 90 10 L 30 55 L -60 40 Z"
      fill="#E4D6A8" stroke={OUTLINE} strokeWidth={3.5} />
    <path d="M -40 -60 L -30 10 L 20 45" stroke="#B5432E" strokeWidth={4} fill="none" />
    <circle cx={60} cy={-30} r={5} fill="#B5432E" />
    <rect x={-95} y={48} width={70} height={16} rx={3} fill="none" stroke={OUTLINE} strokeWidth={2} opacity={0.5} />
    <circle cx={-70} cy={-72} r={13} fill="#B5432E" opacity={0.75} stroke={OUTLINE} strokeWidth={2} />
  </g>
);

const Phone: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-16} y={-34} width={32} height={58} rx={7} fill={PLAQUE_DARK} stroke={OUTLINE} strokeWidth={4} />
    <rect x={-10} y={-26} width={20} height={34} rx={3} fill={WARM_GLOW} opacity={0.7} />
    {frame % 40 < 22 && (
      <path d="M 22 -20 Q 34 -8 22 4" stroke={OUTLINE} strokeWidth={3.5} fill="none" opacity={0.65} />
    )}
  </g>
);

const Cowshed: React.FC<{ x: number; y: number; s?: number; half?: boolean }> = ({ x, y, s = 1, half }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <line x1={-160} y1={0} x2={-160} y2={-150} stroke="#8A7A5A" strokeWidth={13} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={-165} stroke="#8A7A5A" strokeWidth={13} strokeLinecap="round" />
    {!half && <line x1={160} y1={0} x2={160} y2={-150} stroke="#8A7A5A" strokeWidth={13} strokeLinecap="round" />}
    <path d={half ? "M -195 -150 L 25 -168 L 45 -128 L -175 -112 Z" : "M -195 -150 L 0 -168 L 195 -150 L 175 -112 L -175 -112 Z"}
      fill="#8A8578" stroke={OUTLINE} strokeWidth={4.5} strokeLinejoin="round" />
    <line x1={-160} y1={-60} x2={160} y2={-60} stroke="#8A7A5A" strokeWidth={7} />
    <line x1={-160} y1={-20} x2={160} y2={-20} stroke="#8A7A5A" strokeWidth={7} />
    <ellipse cx={0} cy={8} rx={210} ry={14} fill="#3A2A1E22" />
  </g>
);

// dig mound (fresh soil where digging happens)
const DigMound: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <path d="M -34 0 Q -20 -18 0 -20 Q 20 -18 34 0 Z" fill="#8A6A45" stroke={OUTLINE} strokeWidth={3} />
    <ellipse cx={-14} cy={-8} rx={5} ry={2.5} fill="#6E5334" opacity={0.7} />
    <ellipse cx={8} cy={-12} rx={4} ry={2} fill="#6E5334" opacity={0.7} />
  </g>
);

const Props: React.FC<{ name: string; frame: number }> = ({ name, frame }) => {
  switch (name) {
    case 'stakes_red':
      return <g><Stake x={920} h={175} red sway frame={frame} /><Stake x={700} h={165} red /><Stake x={1300} h={170} red /></g>;
    case 'stake_old':
      return <Stake x={1120} h={175} notch />;
    case 'stake_new_pos':
      return <g><Stake x={790} h={170} notch /><ellipse cx={1120} cy={952} rx={30} ry={9} fill="#3A2A1E55" /></g>;
    case 'stake_gone':
      return <g><ellipse cx={980} cy={948} rx={32} ry={10} fill="#3A2A1E55" /><ellipse cx={700} cy={946} rx={28} ry={9} fill="#3A2A1E44" /></g>;
    case 'guava':
      return <g><circle cx={1580} cy={640} r={11} fill="#9CC25A" stroke={OUTLINE} strokeWidth={3} /><circle cx={1650} cy={660} r={10} fill="#9CC25A" stroke={OUTLINE} strokeWidth={3} /></g>;
    case 'lantern':
      return <Lantern x={1160} y={620} s={1.1} />;
    case 'lantern_nila':
      return <Lantern x={740} y={640} s={0.95} />;
    case 'spade':
      return <Spade x={1180} y={950} />;
    case 'money_table':
      return <MoneyTable x={960} y={950} />;
    case 'map_open':
      return <MapOpen x={1150} y={800} />;
    case 'phone':
      return <Phone x={960} y={770} frame={frame} />;
    case 'cowshed':
      return <Cowshed x={1450} y={900} s={0.9} />;
    case 'cowshed_big':
      return <Cowshed x={1420} y={905} s={1.1} />;
    case 'cowshed_half':
      return <Cowshed x={1430} y={905} s={1.0} half />;
    case 'guava_fruit':
      return <g><circle cx={1010} cy={880} r={12} fill="#9CC25A" stroke={OUTLINE} strokeWidth={3} /></g>;
    case 'meds':
      return null;
    default:
      return null;
  }
};

// ---------------- v3 SHOT ENGINE: dialogue-driven cutting ----------------
interface Cam { s: number; px: number; py: number }
interface Shot { f0: number; f1: number; cam: Cam; kind: string }
const IDENTITY_CAM: Cam = { s: 1, px: 960, py: 540 };

const camApply = (c: Cam, x: number, y: number): [number, number] =>
  [(x - c.px) * c.s + c.px, (y - c.py) * c.s + c.py];

// cutaway focus points per bg (props/detail regions)
const CUTAWAY_POINTS: Record<string, Array<[number, number]>> = {
  tribunal: [[1290, 830], [420, 420], [260, 480], [1520, 900]],
  home_ext: [[900, 560], [1510, 600], [140, 640], [1290, 640]],
  home_int: [[1390, 590], [900, 360], [400, 620], [1230, 740]],
  land: [[1620, 560], [240, 700], [980, 700]],
  kuddus_home: [[700, 400], [1170, 740], [1560, 340]],
  tea_shop: [[430, 430], [1200, 620], [1550, 260]],
  nila_room: [[1400, 320], [900, 550], [380, 320]],
  kitchen: [[1250, 580], [350, 260], [1560, 240]],
  night_land: [[920, 660]],
  spotlight: [[960, 520]],
};

const computeShots = (scene: any): Shot[] => {
  const s0 = scene.startFrame, s1 = scene.endFrame;
  const dur = s1 - s0;
  const shots: Shot[] = [];
  const bub = [...(scene.bubbles || [])].sort((a, b) => a.startFrame - b.startFrame);
  const chars = scene.chars || [];

  const focusOf = (cid: string): { x: number; y: number; H: number } | null => {
    const c = chars.find((c: any) => c[0] === cid);
    if (!c) return null;
    const [id, x, y, sc] = c;
    return { x, y, H: charHeight(id, sc) };
  };
  const listenerOf = (cid: string): { x: number; y: number; H: number } | null => {
    const others = chars.filter((c: any) => c[0] !== cid);
    if (!others.length) return null;
    const sp = focusOf(cid);
    if (!sp) return null;
    others.sort((a: any, b: any) => Math.abs(a[1] - sp.x) - Math.abs(b[1] - sp.x));
    const [id, x, y, sc] = others[0];
    return { x, y, H: charHeight(id, sc) };
  };
  const camMS = (f: { x: number; y: number; H: number }): Cam => ({ s: 1.5, px: f.x, py: f.y - f.H * 0.52 });
  const camCU = (f: { x: number; y: number; H: number }): Cam => ({ s: 2.0, px: f.x, py: f.y - f.H * 0.80 });
  const camOS = (f: { x: number; y: number; H: number }, l: { x: number; y: number; H: number }): Cam => ({
    s: 1.7, px: (f.x + l.x * 1.6) / 2.6, py: l.y - l.H * 0.42,
  });

  let cursor = s0;
  let di = 0;
  const nextGap = (): number => (di < bub.length ? bub[di].startFrame - cursor : s1 - cursor);

  // establishing wide (min 55f)
  const est = Math.min(55, Math.max(30, Math.floor(dur * 0.15)));
  if (cursor + est < (bub[0]?.startFrame ?? s1)) {
    shots.push({ f0: cursor, f1: cursor + est, cam: IDENTITY_CAM, kind: 'WIDE' });
    cursor += est;
  }

  while (cursor < s1) {
    if (di < bub.length && bub[di].startFrame <= cursor + 4) {
      // dialogue shot(s)
      const b = bub[di];
      const sp = focusOf(b.char);
      const ls = listenerOf(b.char);
      const bEnd = Math.min(b.endFrame, s1);
      const kind = di % 3 === 2 && ls ? 'CU' : ls && di % 2 === 1 ? 'OS' : 'MS';
      let cam = IDENTITY_CAM;
      if (sp) {
        if (kind === 'CU') cam = camCU(sp);
        else if (kind === 'OS' && ls) cam = camOS(sp, ls);
        else cam = camMS(sp);
      }
      const f0 = Math.max(cursor, b.startFrame - 3);
      let f1 = Math.min(bEnd - 2, s1);
      if (f1 - f0 < 30) f1 = Math.min(f0 + 30, s1);
      shots.push({ f0, f1, cam, kind });
      cursor = f1;
      di++;
    } else {
      const gap = nextGap();
      if (gap >= 240 && gap < 1200) {
        // silent stretch: cutaway 90–120f at middle
        const cLen = Math.min(110, Math.max(80, gap - 120));
        const mid = cursor + gap / 2 - cLen / 2;
        if (mid > cursor + 40) {
          shots.push({ f0: cursor, f1: mid, cam: IDENTITY_CAM, kind: 'WIDE' });
          const pts = CUTAWAY_POINTS[scene.bg] || [[960, 560]];
          const charXs = chars.map((c: any) => c[1]);
          const pt = pts.filter((pt: any) => charXs.every((cx: number) => Math.abs(cx - pt[0]) > 260))
            [(di + Math.floor(cursor / 37)) % Math.max(1, pts.filter((pt: any) => charXs.every((cx: number) => Math.abs(cx - pt[0]) > 260)).length)] || pts[pts.length - 1];
          shots.push({ f0: mid, f1: mid + cLen, cam: { s: 1.75, px: pt[0], py: pt[1] }, kind: 'CUTAWAY' });
          cursor = mid + cLen;
        } else {
          shots.push({ f0: cursor, f1: Math.min(s1, cursor + gap), cam: IDENTITY_CAM, kind: 'WIDE' });
          cursor += gap;
        }
      } else if (gap >= 1200) {
        // very long narration: WIDE → CUTAWAY → WIDE
        const pts = CUTAWAY_POINTS[scene.bg] || [[960, 560]];
        const charXs2 = chars.map((c: any) => c[1]);
        const freePts = pts.filter((pt: any) => charXs2.every((cx: number) => Math.abs(cx - pt[0]) > 260));
        const pt = (freePts.length ? freePts : pts)[(di + Math.floor(cursor / 53)) % (freePts.length || pts.length)];
        const c0 = cursor + gap * 0.3, c1 = cursor + gap * 0.3 + 150;
        shots.push({ f0: cursor, f1: c0, cam: IDENTITY_CAM, kind: 'WIDE' });
        shots.push({ f0: c0, f1: c1, cam: { s: 1.75, px: pt[0], py: pt[1] }, kind: 'CUTAWAY' });
        shots.push({ f0: c1, f1: Math.min(s1, c1 + Math.min(gap * 0.4, 900)), cam: IDENTITY_CAM, kind: 'WIDE' });
        cursor = Math.min(s1, c1 + Math.min(gap * 0.4, 900));
      } else {
        shots.push({ f0: cursor, f1: Math.min(s1, cursor + Math.max(gap, 30)), cam: IDENTITY_CAM, kind: 'WIDE' });
        cursor += Math.max(gap, 30);
      }
    }
  }
  // merge degenerate + fill to s1
  const merged: Shot[] = [];
  for (const sh of shots) {
    if (sh.f1 - sh.f0 < 22 && merged.length) {
      merged[merged.length - 1].f1 = sh.f1;
    } else merged.push(sh);
  }
  if (merged.length) merged[merged.length - 1].f1 = s1;
  return merged;
};

const camTransform = (c: Cam) =>
  c.s === 1 ? undefined : `translate(${c.px}, ${c.py}) scale(${c.s}) translate(${-c.px}, ${-c.py})`;

// ---------------- character-on-scene v3 ----------------
const WALK_DUR = 70;
const seedOf = (id: string) => id.split('').reduce((a, c) => a + c.charCodeAt(0) * 7, 0);

const CharacterInScene: React.FC<{
  spec: any[]; scene: any; prevIds: Set<string>; charIndex: number; frame: number;
}> = ({ spec, scene, prevIds, charIndex, frame }) => {
  const [id, x, y, scale, expr, facing, arms] = spec;
  const fis = frame - scene.startFrame;
  const absF = frame;
  const seed = seedOf(id as string);

  const isNew = !prevIds.has(id) && scene.startFrame > 0;
  const walking = isNew && fis < WALK_DUR;
  const dir: 1 | -1 = x < 960 ? 1 : -1;
  const startX = x < 960 ? -140 : 2060;
  const wt = walking
    ? interpolate(fis, [0, WALK_DUR], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) })
    : 1;
  const wx = walking ? startX + (x - startX) * wt : x;
  const facingEff = walking ? (dir === 1 ? 'right' : 'left') : facing;

  const wins = scene.mouths || [];
  const myWin = wins.find((w: any) => w.char === id && absF >= w.startFrame && absF <= w.endFrame);
  const speaking = !!myWin;
  const speakerWin = wins.find((w: any) => absF >= w.startFrame && absF <= w.endFrame);
  const speaker = speakerWin?.char ?? null;
  const spPos = speaker ? scene.chars.find((c: any) => c[0] === speaker) : null;

  let mouth: 'closed' | 'open' | 'half' = 'closed';
  if (myWin) {
    const ph = (absF - myWin.startFrame) % 24;
    mouth = ph < 8 ? 'open' : ph < 13 ? 'half' : ph < 18 ? 'closed' : 'half';
  }

  const p1 = 150 + (seed % 90);
  const p2 = 310 + (seed % 140);
  const blinking = ((absF + seed) % p1) < 3 || ((absF + seed * 3) % p2) < 2;

  // expression: exprAt beats override plan expr
  let effExpr: string = expr;
  const beat = (scene.exprAt || []).find((e: any) => e.char === id && absF >= e.startFrame && absF <= e.endFrame);
  if (beat) effExpr = beat.expr;
  if (blinking) effExpr = 'calm';

  // eye contact
  let pupilShift = 0;
  if (spPos && speaker !== id) {
    pupilShift = Math.sign(spPos[1] - x) * 3.4;
  } else if (speaking && scene.chars.length === 2) {
    const other = scene.chars.find((c: any) => c[0] !== id);
    if (other) pupilShift = Math.sign(other[1] - x) * 2.6;
  }
  const headNod = myWin ? Math.sin((absF - myWin.startFrame) / 10) * 1.8 : 0;

  // gestures during speech (unless a full-body action owns the arms)
  let armsEff = arms;
  const act = (scene.actions || {})[id as string];
  if (myWin && !walking && !act && (arms === 'idle' || arms === 'front')) {
    const g = (absF - myWin.startFrame) % 66;
    armsEff = g < 24 ? 'gesture' : g < 38 ? arms : g < 56 ? 'gesture' : arms;
  }

  return (
    <Character
      id={id} x={wx} y={y} scale={scale} expr={effExpr as any} mouth={mouth}
      facing={facingEff} arms={armsEff as any}
      t={fis} walkFrame={walking ? fis : undefined}
      pupilShift={pupilShift} headNod={headNod}
      action={act}
    />
  );
};

// ---------------- v3 FX layer (subtle, style-flat) ----------------
const EmotionFX: React.FC<{ scene: any; frame: number }> = ({ scene, frame }) => {
  const fis = frame - scene.startFrame;
  const els: React.ReactNode[] = [];
  (scene.chars || []).forEach((c: any, i: number) => {
    const [id, x, y, sc] = c;
    const act = (scene.actions || {})[id];
    if (!act) return;
    const H = charHeight(id, sc);
    const hx = x; const hy = y - H * 0.92;
    if (act === 'cry') {
      const ph = (fis + i * 13) % 42;
      const dy = ph * 1.5;
      els.push(
        <g key={`cry${i}`} opacity={Math.max(0, 1 - ph / 42) * 0.85}>
          <ellipse cx={hx - 9} cy={hy + dy} rx={3.4} ry={5} fill="#9FB8C8" stroke={OUTLINE} strokeWidth={1.5} />
          <ellipse cx={hx + 9} cy={hy + dy * 0.8 + 8} rx={3} ry={4.4} fill="#9FB8C8" stroke={OUTLINE} strokeWidth={1.5} />
        </g>
      );
    }
    if (act === 'anger') {
      const pulse = 1 + Math.sin(fis / 9) * 0.08;
      els.push(
        <g key={`ang${i}`} transform={`translate(${hx + 34}, ${hy - 26}) scale(${pulse})`} opacity={0.9}>
          {[-8, 0, 8].map((o, k) => (
            <path key={k} d={`M ${o - 4} 0 L ${o} -11 L ${o + 4} 0 M ${o - 4} 2 L ${o + 4} 2`} stroke="#B5432E" strokeWidth={3.5} fill="none" strokeLinecap="round" />
          ))}
        </g>
      );
    }
    if (act === 'surprise') {
      const pop = interpolate(fis % 50, [0, 8, 30, 50], [0, 1.15, 1, 0.6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
      els.push(
        <g key={`sup${i}`} transform={`translate(${hx + 36}, ${hy - 34}) scale(${pop})`} opacity={0.92}>
          <rect x={-5} y={-24} width={10} height={26} rx={5} fill="#B5432E" stroke={OUTLINE} strokeWidth={2.5} />
          <circle cx={0} cy={14} r={6} fill="#B5432E" stroke={OUTLINE} strokeWidth={2.5} />
        </g>
      );
    }
    if (act === 'dig') {
      // soil flecks while digging
      const ph = (fis + i * 7) % 34;
      if (ph < 16) {
        els.push(
          <g key={`dig${i}`} opacity={Math.max(0, 1 - ph / 16) * 0.7}>
            <circle cx={x + 26 + ph * 2} cy={y - 20 - ph * 2.4} r={3.4} fill="#8A6A45" stroke={OUTLINE} strokeWidth={1.5} />
            <circle cx={x + 40 + ph * 1.4} cy={y - 26 - ph * 1.6} r={2.6} fill="#8A6A45" stroke={OUTLINE} strokeWidth={1.2} />
          </g>
        );
      }
    }
  });
  return <>{els}</>;
};

// dig mound + spade attach for dig actions (position next to digger)
const ActionProps: React.FC<{ scene: any }> = ({ scene }) => {
  const els: React.ReactNode[] = [];
  (scene.chars || []).forEach((c: any, i: number) => {
    const [id, x, y] = c;
    const act = (scene.actions || {})[id];
    if (act === 'dig') {
      els.push(
        <g key={`ap${i}`}>
          <Spade x={x + 42} y={y} s={0.95} />
          <DigMound x={x + 70} y={y - 2} />
        </g>
      );
    }
  });
  return <>{els}</>;
};

// ---------------- scene rendering ----------------
const BUBBLE_W = 620;
const bubbleH = (t: string) => Math.max(120, Math.ceil(t.length / 22) * 66 + 40);

const SceneView: React.FC<{ scene: any; prevScene: any }> = ({ scene, prevScene }) => {
  const frame = useCurrentFrame();
  const BG = SET_MAP[scene.bg];
  const prevIds = new Set<string>((prevScene?.chars || []).map((c: any) => c[0] as string));

  // v3 shot engine
  const shots = React.useMemo(() => computeShots(scene), [scene]);
  const shot = shots.find((sh) => frame >= sh.f0 && frame < sh.f1) || shots[0] || { f0: scene.startFrame, f1: scene.endFrame, cam: IDENTITY_CAM, kind: 'WIDE' };
  const cam = shot.cam;

  // head bboxes in screen space (bubble safety)
  const heads = (scene.chars || []).map((c: any) => {
    const [id, cx, cy, sc] = c;
    const H = charHeight(id, sc);
    const sit = (scene.actions || {})[id] === 'sit';
    const topY = sit ? cy - H * 0.62 : cy - H * 1.0;
    const botY = sit ? cy - H * 0.16 : cy - H * 0.58;
    const [sx0, sy0] = camApply(cam, cx - H * 0.17, topY);
    const [sx1, sy1] = camApply(cam, cx + H * 0.17, botY);
    return { x0: Math.min(sx0, sx1), x1: Math.max(sx0, sx1), y0: Math.min(sy0, sy1), y1: Math.max(sy0, sy1) };
  });
  // v3: baked bench crowd (tribunal bg) also protects its heads
  if (scene.bg === 'tribunal') {
    for (const [bx0, by0] of [[1100, 838], [1240, 838], [1480, 888], [1610, 888]]) {
      const bh = 415 * 0.62;
      const [sx0, sy0] = camApply(cam, bx0 - bh * 0.17, by0 - bh * 0.62);
      const [sx1, sy1] = camApply(cam, bx0 + bh * 0.17, by0 - bh * 0.16);
      heads.push({ x0: Math.min(sx0, sx1), x1: Math.max(sx0, sx1), y0: Math.min(sy0, sy1), y1: Math.max(sy0, sy1) });
    }
  }
  const overlapsFace = (bx: number, by: number, w: number, h: number) =>
    heads.some((hb: any) => bx < hb.x1 + 26 && bx + w > hb.x0 - 26 && by < hb.y1 + 20 && by + h > hb.y0 - 20);

  const cardKeys = ['banner', 'title', 'caption', 'sub', 'title_window', 'caption_window'];
  const propNames = [...new Set(Object.keys(scene.props).filter((k) => !cardKeys.includes(k)))];

  // bubble visibility window inside current shot is absolute (frame-based)
  const bubVisible = (scene.bubbles || []).filter((b: any) => frame >= b.startFrame && frame < b.endFrame);

  // title/caption windows (v3: short, non-blocking)
  const tw = scene.props.title_window;
  const cw = scene.props.caption_window;
  const showTitle = scene.props.title && (!tw || (frame >= tw[0] && frame < tw[1]));
  const showCaption = scene.props.caption && (!cw || (frame >= cw[0] && frame < cw[1]));

  return (
    <g>
      <g transform={camTransform(cam)}>
        {BG ? <BG frame={frame - scene.startFrame} /> : null}
        {propNames.map((p) => (
          <Props key={p} name={p} frame={frame - scene.startFrame} />
        ))}
        <ActionProps scene={scene} />
        {(scene.chars || []).map((c: any, i: number) => (
          <CharacterInScene key={`${scene.id}-${c[0]}-${i}`} spec={c} scene={scene}
            prevIds={prevIds} charIndex={i} frame={frame} />
        ))}
        <EmotionFX scene={scene} frame={frame} />
      </g>

      {scene.overlay === 'night' && <NightOverlaySVG />}
      {scene.overlay === 'spotlight' && <SpotlightOverlaySVG />}
      {scene.overlay === 'rain' && <RainOverlaySVG />}
      {scene.overlay === 'vignette' && <VignetteSVG />}

      {/* bubbles — one at a time, solver-placed, tail to speaker */}
      {bubVisible.map((b: any, i: number) => {
        const h = bubbleH(b.text);
        const anchor = (scene.chars || []).find((c: any) => c[0] === b.char);
        let bx = 650, by = 86, tailX = BUBBLE_W / 2, tailH = 40;
        if (anchor) {
          const [id, ax0, ay0, sc] = anchor;
          const H = charHeight(id, sc);
          const sit = (scene.actions || {})[id] === 'sit';
          const headTop = sit ? ay0 - H * 0.62 : ay0 - H * 0.99;
          const [ax, ayTop] = camApply(cam, ax0, headTop);
          const cands: Array<[number, number]> = [
            [Math.min(Math.max(ax - BUBBLE_W / 2, 40), 1920 - BUBBLE_W - 40), Math.max(86, ayTop - h - 60)],
            [Math.min(Math.max(ax - BUBBLE_W / 2, 40), 1920 - BUBBLE_W - 40), 86],
            [40, Math.min(Math.max(ayTop - h * 0.5, 86), 900)],
            [1920 - BUBBLE_W - 40, Math.min(Math.max(ayTop - h * 0.5, 86), 900)],
            [Math.min(Math.max(ax - BUBBLE_W / 2, 40), 1920 - BUBBLE_W - 40), 940 - h],
          ];
          const pick = cands.find(([cx0, cy0]) => !overlapsFace(cx0, cy0, BUBBLE_W, h)) ?? cands[4];
          bx = pick[0]; by = pick[1];
          tailX = Math.min(BUBBLE_W - 70, Math.max(70, ax - bx));
          tailH = Math.min(190, Math.max(30, ayTop + 26 - (by + h)));
        } else if (b.from === 'right') {
          bx = 1920 - BUBBLE_W - 60; by = 400;
        }
        return (
          <SpeechBubbleSVG key={i} text={b.text} x={bx} y={by} width={BUBBLE_W}
            tailX={tailX} tailH={tailH}
            delay={Math.max(0, b.startFrame)}
            hideAfter={b.endFrame} />
        );
      })}

      {scene.props.banner && <BannerSVG text={scene.props.banner} />}
      {showTitle && <TitleCardSVG text={scene.props.title} sub={scene.props.sub} variant="yellow" />}
      {showCaption && <CaptionCardSVG text={scene.props.caption} />}
    </g>
  );
};

export const StoryAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const scenes = timing.scenes;
  let idx = scenes.findIndex((s) => frame >= s.startFrame && frame < s.endFrame);
  if (idx < 0) idx = scenes.length - 1;
  const scene = scenes[idx];
  const prev = idx > 0 ? scenes[idx - 1] : null;

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TextureDefs />
        <SceneView scene={scene} prevScene={prev} />
      </svg>
      <Audio src={staticFile('audio/Narration.wav')} />
      <Audio src={staticFile('audio/ambience.mp3')} volume={0.85} />
    </AbsoluteFill>
  );
};
