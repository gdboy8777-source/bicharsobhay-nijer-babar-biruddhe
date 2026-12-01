import React from 'react';
import { AbsoluteFill, useCurrentFrame, Audio, staticFile, interpolate, Easing } from 'remotion';
import timing from '../production/shot_timing.json';
import {
  TribunalCourtyard_G, HomeExterior_G, HomeInterior_G, KuddusLand_G, KuddusHome_G,
  TeaShop_G, NilaRoom_G, Kitchen_G, NightLand_G, SpotlightFrame_G,
} from '../environments/Backgrounds';
import { Character } from '../characters/Character';
import {
  SpeechBubbleSVG, TitleCardSVG, BannerSVG, CaptionCardSVG,
  NightOverlaySVG, SpotlightOverlaySVG, VignetteSVG, RainOverlaySVG,
} from '../ui/Overlay';
import { OUTLINE, CLOTH, WARM_GLOW, PLAQUE_DARK, CAPTION_TEXT, PLAQUE_BORDER } from '../style/tokens';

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
    {/* bamboo posts */}
    <line x1={-160} y1={0} x2={-160} y2={-150} stroke="#8A7A5A" strokeWidth={13} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={-165} stroke="#8A7A5A" strokeWidth={13} strokeLinecap="round" />
    {!half && <line x1={160} y1={0} x2={160} y2={-150} stroke="#8A7A5A" strokeWidth={13} strokeLinecap="round" />}
    {/* tin roof */}
    <path d={half ? "M -195 -150 L 25 -168 L 45 -128 L -175 -112 Z" : "M -195 -150 L 0 -168 L 195 -150 L 175 -112 L -175 -112 Z"}
      fill="#8A8578" stroke={OUTLINE} strokeWidth={4.5} strokeLinejoin="round" />
    {/* bamboo rails */}
    <line x1={-160} y1={-60} x2={160} y2={-60} stroke="#8A7A5A" strokeWidth={7} />
    <line x1={-160} y1={-20} x2={160} y2={-20} stroke="#8A7A5A" strokeWidth={7} />
    <ellipse cx={0} cy={8} rx={210} ry={14} fill="#3A2A1E22" />
  </g>
);

const Props: React.FC<{ name: string; frame: number; x?: number; y?: number }> = ({ name, frame }) => {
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
      return null; // already in HomeInterior_G
    default:
      return null;
  }
};

// ---------------- scene rendering ----------------
const CharacterInScene: React.FC<{
  spec: any[]; frameInScene: number; scene: any; entering: boolean; charIndex: number;
}> = ({ spec, frameInScene, scene, entering, charIndex }) => {
  const [id, x, y, scale, expr, facing, arms] = spec;
  // eased entrance (audit: ~25f ease-out slide from nearest edge)
  const enterT = entering
    ? interpolate(frameInScene, [0, 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })
    : 1;
  const dx = entering ? (x < 960 ? (1 - enterT) * -320 : (1 - enterT) * 320) : 0;
  const opacity = entering ? Math.max(enterT, 0.01) : 1;

  // mouth state: swap every 8 frames within dialogue windows (audit §4.4)
  let mouth: 'closed' | 'open' | 'oh' = 'closed';
  const mwin = (scene.mouths || []).find((m: any) => m.char === id);
  if (mwin && frameInScene + scene.startFrame >= mwin.startFrame && frameInScene + scene.startFrame <= mwin.endFrame) {
    mouth = Math.floor(frameInScene / 8) % 2 === 0 ? 'open' : 'closed';
  }

  // deterministic blink every ~4.7s, closed for 2 frames
  const blinkPhase = (frameInScene + charIndex * 61) % 141;
  const effExpr = blinkPhase < 2 ? 'calm' : expr;

  return (
    <g opacity={opacity} transform={`translate(${dx}, 0)`}>
      <Character id={id} x={x} y={y} scale={scale} expr={effExpr as any} mouth={mouth} facing={facing} arms={arms as any} />
    </g>
  );
};

const SceneView: React.FC<{ scene: any; prevScene: any }> = ({ scene, prevScene }) => {
  const frame = useCurrentFrame();
  const frameInScene = frame - scene.startFrame;
  const BG = SET_MAP[scene.bg];
  const prevIds = new Set((prevScene?.chars || []).map((c: any) => c[0]));

  return (
    <g>
      {BG ? <BG /> : null}
      {/* land scenes: red-string stakes controlled by props, so suppress bg's default */}
      {scene.props.guava ? null : null}
      {scene.chars.map((c: any, i: number) => (
        <CharacterInScene key={`${scene.id}-${c[0]}-${i}`} spec={c} frameInScene={frameInScene}
          scene={scene} entering={!prevIds.has(c[0]) && frameInScene < 30 && scene.startFrame > 0} charIndex={i} />
      ))}
      {Object.keys(scene.props).map((p) => (
        ['banner', 'title', 'caption', 'sub'].includes(p) ? null : (
          <Props key={p} name={p} frame={frameInScene} />
        )
      ))}
      {scene.overlay === 'night' && <NightOverlaySVG />}
      {scene.overlay === 'spotlight' && <SpotlightOverlaySVG />}
      {scene.overlay === 'rain' && <RainOverlaySVG />}
      {scene.overlay === 'vignette' && <VignetteSVG />}
      {/* bubbles (pop in at their dialogue start) */}
      {scene.bubbles.map((b: any, i: number) => {
        const relStart = b.startFrame - scene.startFrame;
        const relEnd = b.endFrame - scene.startFrame;
        const anchor = scene.chars.find((c: any) => c[0] === b.char);
        let bx = 240, by = 430;
        if (anchor) {
          bx = b.from === 'left' ? Math.max(140, anchor[1] - 480) : Math.min(1920 - 660, anchor[1] + 40);
          by = Math.max(300, anchor[2] - 420 - anchor[3] * 60);
        } else if (b.from === 'right') {
          bx = 1250; by = 400;
        }
        return (
          <SpeechBubbleSVG key={i} text={b.text} from={b.from as any}
            x={b.from === 'left' ? bx : bx + 620} y={by + 190} width={620}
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
        <SceneView scene={scene} prevScene={prev} />
      </svg>
      <Audio src={staticFile('audio/Narration.wav')} />
    </AbsoluteFill>
  );
};
