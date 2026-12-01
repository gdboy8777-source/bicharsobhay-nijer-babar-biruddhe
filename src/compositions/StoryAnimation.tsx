import React from 'react';
import { AbsoluteFill, useCurrentFrame, Audio, staticFile, interpolate, Easing } from 'remotion';
import timing from '../production/shot_timing.json';
import {
  TribunalCourtyard_G, HomeExterior_G, HomeInterior_G, KuddusLand_G, KuddusHome_G,
  TeaShop_G, NilaRoom_G, Kitchen_G, NightLand_G, SpotlightFrame_G,
} from '../environments/Backgrounds';
import { Character, CHARACTERS, CharacterSpec } from '../characters/Character';

const charHeight = (id: string, sc: number): number => ((CHARACTERS as Record<string, CharacterSpec>)[id]?.height ?? 420) * sc;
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

// v2: scenes where the narrator names an object the plan missed → show it
const EXTRA_PROPS: Record<string, string[]> = {
  S007: ['map_open'],     // "Amin unrolls old map (map prop)" — plan gap
  S114: ['guava_fruit'],  // "Cutting guava again"
  S123: ['guava_fruit'],  // "Cutting guava again; not all words ever end"
};

// ---------------- texture defs (fabric + surfaces; style-flat, low contrast) ----------------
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

// ---------------- props (scene-specific SVG objects) ----------------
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

// ---------------- v2 camera: subtle push-ins + hard-cut reframes (user-directed) ----------------
interface Cam { s: number; px: number; py: number }
const IDENTITY_CAM: Cam = { s: 1, px: 960, py: 540 };
const camTransform = (c: Cam) =>
  c.s === 1 ? undefined : `translate(${c.px}, ${c.py}) scale(${c.s}) translate(${-c.px}, ${-c.py})`;
const camApply = (c: Cam, x: number, y: number): [number, number] =>
  [(x - c.px) * c.s + c.px, (y - c.py) * c.s + c.py];

const getCam = (scene: any, fis: number, speakerXNow: number | null): Cam => {
  const dur = scene.endFrame - scene.startFrame;
  if (scene.props.title || scene.props.caption) return IDENTITY_CAM;
  if (dur >= 600) {
    // long scene: hard-cut reframe wide → medium (speaker) → wide; keeps hard-cut grammar
    const t = fis / dur;
    if (t > 0.38 && t < 0.72) {
      const px = speakerXNow !== null ? Math.min(Math.max(speakerXNow * 0.55 + 960 * 0.45, 780), 1140) : 960;
      return { s: 1.30, px, py: 580 };
    }
    return IDENTITY_CAM;
  }
  if (dur >= 300 && (scene.bubbles?.length ?? 0) > 0) {
    // dialogue scene: slow eased push toward the conversation
    const p = Math.min(1, Math.max(0, fis / dur));
    const s = 1 + 0.05 * (0.5 - 0.5 * Math.cos(Math.PI * p));
    const xs = (scene.mouths || [])
      .map((w: any) => scene.chars.find((c: any) => c[0] === w.char)?.[1])
      .filter((v: any): v is number => typeof v === 'number');
    const focus = xs.length ? xs.reduce((a: number, b: number) => a + b, 0) / xs.length : 960;
    const px = Math.min(Math.max(focus * 0.4 + 960 * 0.6, 700), 1220);
    return { s, px, py: 660 };
  }
  return IDENTITY_CAM;
};

// ---------------- v2 character-on-scene: walk-in, visemes, blink, eye contact, gestures ----------------
const WALK_DUR = 70;
const seedOf = (id: string) => id.split('').reduce((a, c) => a + c.charCodeAt(0) * 7, 0);

const CharacterInScene: React.FC<{
  spec: any[]; scene: any; prevIds: Set<string>; charIndex: number; frame: number;
}> = ({ spec, scene, prevIds, charIndex, frame }) => {
  const [id, x, y, scale, expr, facing, arms] = spec;
  const fis = frame - scene.startFrame;
  const absF = frame;
  const seed = seedOf(id as string);

  // --- entrance: real walk cycle from off-screen edge (v2) ---
  const isNew = !prevIds.has(id) && scene.startFrame > 0;
  const walking = isNew && fis < WALK_DUR;
  const dir: 1 | -1 = x < 960 ? 1 : -1;
  const startX = x < 960 ? -140 : 2060;
  const wt = walking
    ? interpolate(fis, [0, WALK_DUR], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) })
    : 1;
  const wx = walking ? startX + (x - startX) * wt : x;
  const facingEff = walking ? (dir === 1 ? 'right' : 'left') : facing;

  // --- dialogue windows ---
  const wins = scene.mouths || [];
  const myWin = wins.find((w: any) => w.char === id && absF >= w.startFrame && absF <= w.endFrame);
  const speaking = !!myWin;
  const speakerWin = wins.find((w: any) => absF >= w.startFrame && absF <= w.endFrame);
  const speaker = speakerWin?.char ?? null;
  const spPos = speaker ? scene.chars.find((c: any) => c[0] === speaker) : null;

  // --- natural lip-sync: 4-phase viseme cycle (wide → half → closed → half) ---
  let mouth: 'closed' | 'open' | 'half' = 'closed';
  if (myWin) {
    const ph = (absF - myWin.startFrame) % 24;
    mouth = ph < 8 ? 'open' : ph < 13 ? 'half' : ph < 18 ? 'closed' : 'half';
  }

  // --- natural blinking: two independent irregular cycles + occasional double blink ---
  const p1 = 150 + (seed % 90);
  const p2 = 310 + (seed % 140);
  const blinking = ((absF + seed) % p1) < 3 || ((absF + seed * 3) % p2) < 2;
  const effExpr = blinking ? 'calm' : expr;

  // --- eye contact: listeners look at the speaker; speaker glances at partner ---
  let pupilShift = 0;
  if (spPos && speaker !== id) {
    pupilShift = Math.sign(spPos[1] - x) * 3.4;
  } else if (speaking && scene.chars.length === 2) {
    const other = scene.chars.find((c: any) => c[0] !== id);
    if (other) pupilShift = Math.sign(other[1] - x) * 2.6;
  }
  const headNod = myWin ? Math.sin((absF - myWin.startFrame) / 10) * 1.8 : 0;

  // --- speaking hand gestures (pose-to-pose bursts; only on idle/front base pose) ---
  let armsEff = arms;
  if (myWin && !walking && (arms === 'idle' || arms === 'front')) {
    const g = (absF - myWin.startFrame) % 66;
    armsEff = g < 24 ? 'gesture' : g < 38 ? arms : g < 56 ? 'gesture' : arms;
  }

  return (
    <Character
      id={id} x={wx} y={y} scale={scale} expr={effExpr as any} mouth={mouth}
      facing={facingEff} arms={armsEff as any}
      t={fis} walkFrame={walking ? fis : undefined}
      pupilShift={pupilShift} headNod={headNod}
    />
  );
};

// ---------------- scene rendering ----------------
const BUBBLE_W = 620;
const bubbleH = (t: string) => Math.max(120, Math.ceil(t.length / 22) * 66 + 40);

const SceneView: React.FC<{ scene: any; prevScene: any }> = ({ scene, prevScene }) => {
  const frame = useCurrentFrame();
  const BG = SET_MAP[scene.bg];
  const prevIds = new Set<string>((prevScene?.chars || []).map((c: any) => c[0] as string));

  const wins = scene.mouths || [];
  const speakerWin = wins.find((w: any) => frame >= w.startFrame && frame <= w.endFrame);
  const speakerXNow = speakerWin ? scene.chars.find((c: any) => c[0] === speakerWin.char)?.[1] ?? null : null;
  const cam = getCam(scene, frame - scene.startFrame, speakerXNow);

  // head bounding boxes in screen space (bubble must never cover a face)
  const heads = (scene.chars || []).map((c: any) => {
    const [id, cx, cy, sc] = c;
    const H = charHeight(id, sc);
    const [sx0, sy0] = camApply(cam, cx - H * 0.16, cy - H * 1.0);
    const [sx1, sy1] = camApply(cam, cx + H * 0.16, cy - H * 0.58);
    return { x0: Math.min(sx0, sx1), x1: Math.max(sx0, sx1), y0: Math.min(sy0, sy1), y1: Math.max(sy0, sy1) };
  });
  const overlapsFace = (bx: number, by: number, w: number, h: number) =>
    heads.some((hb: any) => bx < hb.x1 + 26 && bx + w > hb.x0 - 26 && by < hb.y1 + 20 && by + h > hb.y0 - 20);

  // props: plan props + v2 narrator-visual extras
  const cardKeys = ['banner', 'title', 'caption', 'sub'];
  const propNames = [
    ...new Set([
      ...Object.keys(scene.props).filter((k) => !cardKeys.includes(k)),
      ...(EXTRA_PROPS[scene.id] || []),
    ]),
  ];

  return (
    <g>
      <g transform={camTransform(cam)}>
        {BG ? <BG frame={frame - scene.startFrame} /> : null}
        {(scene.chars || []).map((c: any, i: number) => (
          <CharacterInScene key={`${scene.id}-${c[0]}-${i}`} spec={c} scene={scene}
            prevIds={prevIds} charIndex={i} frame={frame} />
        ))}
        {propNames.map((p) => (
          <Props key={p} name={p} frame={frame - scene.startFrame} />
        ))}
      </g>

      {scene.overlay === 'night' && <NightOverlaySVG />}
      {scene.overlay === 'spotlight' && <SpotlightOverlaySVG />}
      {scene.overlay === 'rain' && <RainOverlaySVG />}
      {scene.overlay === 'vignette' && <VignetteSVG />}

      {/* dialogue bubbles — placed by solver, tail always toward speaker, never on a face */}
      {(scene.bubbles || []).map((b: any, i: number) => {
        const relStart = b.startFrame - scene.startFrame;
        const relEnd = b.endFrame - scene.startFrame;
        const h = bubbleH(b.text);
        const anchor = (scene.chars || []).find((c: any) => c[0] === b.char);
        let bx = 650, by = 86, tailX = BUBBLE_W / 2, tailH = 40;
        if (anchor) {
          const [id, ax0, ay0, sc] = anchor;
          const H = charHeight(id, sc);
          const [ax, ayTop] = camApply(cam, ax0, ay0 - H * 0.99);
          const cands: Array<[number, number]> = [
            [Math.min(Math.max(ax - BUBBLE_W / 2, 40), 1920 - BUBBLE_W - 40), ayTop - h - 60],
            [Math.min(Math.max(ax - BUBBLE_W / 2, 40), 1920 - BUBBLE_W - 40), 86],
            [40, Math.min(Math.max(ayTop - h * 0.5, 86), 900)],
            [1920 - BUBBLE_W - 40, Math.min(Math.max(ayTop - h * 0.5, 86), 900)],
            [Math.min(Math.max(ax - BUBBLE_W / 2, 40), 1920 - BUBBLE_W - 40), ayTop - h - 150],
          ];
          const pick = cands.find(([cx0, cy0]) => !overlapsFace(cx0, cy0, BUBBLE_W, h)) ?? cands[4];
          bx = pick[0]; by = pick[1];
          tailX = Math.min(BUBBLE_W - 70, Math.max(70, ax - bx));
          tailH = Math.min(180, Math.max(30, ayTop + 26 - (by + h)));
        } else if (b.from === 'right') {
          bx = 1920 - BUBBLE_W - 60; by = 400;
        }
        return (
          <SpeechBubbleSVG key={i} text={b.text} x={bx} y={by} width={BUBBLE_W}
            tailX={tailX} tailH={tailH}
            delay={Math.max(0, relStart)} hideAfter={relEnd > 0 ? relEnd : undefined} />
        );
      })}

      {scene.props.banner && <BannerSVG text={scene.props.banner} />}
      {scene.props.title && <TitleCardSVG text={scene.props.title} sub={scene.props.sub} variant="yellow" />}
      {scene.props.caption && <CaptionCardSVG text={scene.props.caption} />}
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
    </AbsoluteFill>
  );
};
