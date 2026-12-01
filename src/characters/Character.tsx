import React from 'react';
import {
  OUTLINE, STROKE, SKIN_LIT, SKIN_MID, CLOTH,
} from '../style/tokens';
import {
  Arm, Brows, Eyes, Glasses, Hair, HairKind, MouthShape, Moustache, Wrinkles,
  Expr, Facing, ArmPose, Mouth,
} from './parts';

export type CharacterId =
  | 'majid_present' | 'majid_young'
  | 'nila_14' | 'nila_present'
  | 'kuddus' | 'rowshan' | 'amena'
  | 'shahin' | 'shafik'
  | 'jaalal' | 'amin'
  | 'nila_daughter' | 'villager_a' | 'villager_b' | 'villager_c';

export interface CharacterSpec {
  id: CharacterId;
  hair: HairKind;
  wrinkles?: number;
  glasses?: boolean;
  moustache?: boolean;
  blush?: boolean;
  top: string;
  bottom?: string;
  skin?: string;
  height: number;
  female?: boolean;
  fabric?: 'weave' | 'check' | 'stripe';
}

export const CHARACTERS: Record<CharacterId, CharacterSpec> = {
  majid_present: { id: 'majid_present', hair: 'baldWhiteSide', wrinkles: 2, top: CLOTH.olive, skin: SKIN_LIT, height: 440, fabric: 'weave' },
  majid_young:   { id: 'majid_young',   hair: 'simple', wrinkles: 0, top: CLOTH.olive, skin: SKIN_LIT, height: 440, fabric: 'weave' },
  nila_14:       { id: 'nila_14',       hair: 'partBraid', top: CLOTH.teal, bottom: CLOTH.cream, skin: SKIN_LIT, height: 330, female: true, fabric: 'stripe' },
  nila_present:  { id: 'nila_present',  hair: 'partBraidLong', top: CLOTH.maroon, bottom: CLOTH.teal, skin: SKIN_LIT, height: 420, female: true, fabric: 'check' },
  kuddus:        { id: 'kuddus',        hair: 'greySide', moustache: true, top: CLOTH.cream, skin: SKIN_MID, height: 435, fabric: 'weave' },
  rowshan:       { id: 'rowshan',       hair: 'scarfGrey', top: CLOTH.maroon, bottom: CLOTH.cream, skin: SKIN_LIT, height: 400, female: true, fabric: 'check' },
  amena:         { id: 'amena',         hair: 'scarf', top: CLOTH.rust, bottom: CLOTH.olive, skin: SKIN_LIT, height: 400, female: true, fabric: 'stripe' },
  shahin:        { id: 'shahin',        hair: 'curlyBlack', top: CLOTH.navy, skin: SKIN_LIT, height: 430, fabric: 'stripe' },
  shafik:        { id: 'shafik',        hair: 'simple', top: CLOTH.navy, skin: SKIN_LIT, height: 430, fabric: 'weave' },
  jaalal:        { id: 'jaalal',        hair: 'whiteSideBeard', glasses: true, wrinkles: 2, top: CLOTH.cream, skin: SKIN_LIT, height: 445, fabric: 'weave' },
  amin:          { id: 'amin',          hair: 'simple', moustache: true, top: CLOTH.slate, skin: SKIN_MID, height: 425, fabric: 'stripe' },
  nila_daughter: { id: 'nila_daughter', hair: 'childTuft', top: CLOTH.mustard, bottom: CLOTH.cream, skin: SKIN_LIT, height: 250, female: true, fabric: 'check' },
  villager_a:    { id: 'villager_a',    hair: 'curlyBlack', top: CLOTH.brick, skin: SKIN_MID, height: 420, fabric: 'weave' },
  villager_b:    { id: 'villager_b',    hair: 'greySide', top: CLOTH.mustard, skin: SKIN_LIT, height: 415, fabric: 'stripe' },
  villager_c:    { id: 'villager_c',    hair: 'scarf', top: CLOTH.purple, bottom: CLOTH.cream, skin: SKIN_LIT, height: 395, female: true, fabric: 'check' },
};

export interface CharacterPoseProps {
  id: CharacterId;
  x: number;
  y: number;
  scale?: number;
  expr?: Expr;
  mouth?: Mouth;
  facing?: Facing;
  arms?: ArmPose;
  t?: number;
  walkFrame?: number;
  pupilShift?: number;
  headNod?: number;
  action?: string;        // v3: sit|tea|cook|eat|laugh|cry|nod|tie|point|dig|worry|walk
}

export const Character: React.FC<CharacterPoseProps> = ({
  id, x, y, scale = 1, expr = 'neutral', mouth = 'closed', facing = 'right', arms = 'idle',
  t = 0, walkFrame, pupilShift = 0, headNod = 0, action,
}) => {
  const s = CHARACTERS[id];
  const H = s.height;
  const headH = H * 0.36;
  const headRx = (headH / 1.25) / 2;
  const headRy = headH / 2;
  const legH = H * 0.24;
  const torsoH = H * 0.30;
  const faceDir = facing === 'left' ? -1 : 1;
  const shirt = s.top;
  const skin = s.skin ?? SKIN_LIT;
  const fab = s.fabric;
  const seed = id.split('').reduce((a, c) => a + c.charCodeAt(0) * 7, 0);

  // ---------- action state ----------
  const sitting = action === 'sit';
  const walking = walkFrame !== undefined || action === 'walk';

  // vertical geometry depends on sitting
  const hipY = sitting ? -6 : -legH;
  const shoulderY = hipY - torsoH;
  const headCy = shoulderY - headRy + 10;

  // idle life: per-char breathing amplitude + rhythm (audit: no uniform robots)
  const breathAmp = 1.6 + (seed % 4) * 0.55;
  const breathY = Math.sin(t / (34 + (seed % 12)) + seed) * breathAmp;
  const tiltAmp = 0.55 + (seed % 3) * 0.3;
  const idleTilt = Math.sin(t / (88 + (seed % 20)) + seed * 1.7) * tiltAmp;
  // weight shift every ~200 frames (audit P2)
  const shiftPhase = Math.floor(t / 200) % 2 === 0 ? 0 : 1;
  const weightShift = Math.sin((t % 200) / 200 * Math.PI) * (shiftPhase ? 0.8 : -0.8);

  // walk cycle
  const wph = walking ? (t / 8) * Math.PI : 0;
  const swing = walking ? Math.sin(wph) : 0;
  const liftA = walking ? Math.max(0, swing) * 13 : 0;
  const liftB = walking ? Math.max(0, -swing) * 13 : 0;
  const stepX = walking ? swing * 15 : 0;
  const bob = walking ? -5 * Math.abs(Math.sin(wph)) : 0;
  const armSwing = walking ? swing * 11 : 0;

  // laugh: bounce; cry: shiver
  const laughBob = action === 'laugh' ? -Math.abs(Math.sin(t / 9)) * 4 : 0;
  const cryShiver = action === 'cry' ? Math.sin(t / 3.2) * 1.1 : 0;

  // nod action (slow agreement loop, stronger than speaking nod)
  const nodAct = action === 'nod' ? Math.sin(t / 12) * 5 : 0;
  const headTilt = idleTilt + weightShift + (action === 'laugh' ? -3.5 : 0) + (action === 'cry' ? 4 : 0) + (action === 'worry' ? 3 : 0);

  // arm angles
  const armAngle = (pose: ArmPose): number =>
    pose === 'front' ? 38 : pose === 'gesture' ? 62 : pose === 'holdUp' ? 95 : pose === 'carry' ? 26 : 8;
  let armL = -armAngle(arms) - armSwing;
  let armR = armAngle(arms) + armSwing;
  // action-driven arms
  if (action === 'tea' || action === 'eat') {
    const sip = Math.sin(t / 26 + seed);
    armR = facing === 'left' ? -(96 + sip * 12) : (96 + sip * 12);  // cup to mouth
    armL = -12;
  } else if (action === 'cook') {
    const stir = Math.sin(t / 14 + seed) * 16;
    armR = facing === 'left' ? -(58 + stir) : (58 + stir);
    armL = -14;
  } else if (action === 'dig') {
    const sw = Math.sin(t / 30 + seed);
    armR = facing === 'left' ? -(50 + sw * 26) : (50 + sw * 26);
    armL = -40 + sw * 10;
  } else if (action === 'worry') {
    armL = -30; armR = 30; // hands clasped-ish
  } else if (action === 'point') {
    const pulse = (t % 90) < 30 ? 18 : 0;
    armR = facing === 'left' ? -(62 + pulse) : (62 + pulse);
    armL = -10;
  } else if (action === 'tie') {
    const p = Math.sin(t / 20 + seed) * 10;
    armL = -(40 + p); armR = 40 + p;
  } else if (action === 'cry') {
    armL = -22; armR = 22;
  }

  const pupil = pupilShift * faceDir;

  const legs = sitting ? (
    // ground-sit: bent legs forward, feet on ground
    <g>
      <path d={`M -13 -2 Q ${-13 + 20 * faceDir} -14 ${-13 + 30 * faceDir} -2`} stroke={OUTLINE} strokeWidth={STROKE + 2} fill="none" strokeLinecap="round" />
      <path d={`M 13 -2 Q ${13 + 22 * faceDir} -16 ${13 + 32 * faceDir} -2`} stroke={OUTLINE} strokeWidth={STROKE + 2} fill="none" strokeLinecap="round" />
      <ellipse cx={-13 + 30 * faceDir} cy={0} rx={13} ry={5.5} fill={OUTLINE} />
      <ellipse cx={13 + 32 * faceDir} cy={0} rx={13} ry={5.5} fill={OUTLINE} />
    </g>
  ) : (
    <g>
      <line x1={-13} y1={hipY + 4} x2={-13 + stepX} y2={-liftA} stroke={OUTLINE} strokeWidth={STROKE + 2} strokeLinecap="round" />
      <line x1={13} y1={hipY + 4} x2={13 - stepX} y2={-liftB} stroke={OUTLINE} strokeWidth={STROKE + 2} strokeLinecap="round" />
      <ellipse cx={-13 + stepX + faceDir * 8} cy={-liftA - 2} rx={14} ry={6} fill={OUTLINE} />
      <ellipse cx={13 - stepX + faceDir * 8} cy={-liftB - 2} rx={14} ry={6} fill={OUTLINE} />
    </g>
  );

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {legs}
      <g transform={`translate(0, ${bob + laughBob + cryShiver})`}>
        {/* torso */}
        {s.female ? (
          <>
            <path d={`M ${-headRx * 0.62} ${shoulderY} L ${headRx * 0.62} ${shoulderY} L ${headRx * 0.95} ${hipY + 10} L ${-headRx * 0.95} ${hipY + 10} Z`}
              fill={shirt} stroke={OUTLINE} strokeWidth={STROKE} strokeLinejoin="round" />
            {fab && (
              <path d={`M ${-headRx * 0.62} ${shoulderY} L ${headRx * 0.62} ${shoulderY} L ${headRx * 0.95} ${hipY + 10} L ${-headRx * 0.95} ${hipY + 10} Z`}
                fill={`url(#p_${fab})`} stroke="none" />
            )}
          </>
        ) : (
          <>
            <rect x={-headRx * 0.78} y={shoulderY} width={headRx * 1.56} height={torsoH + (sitting ? 20 : 26)} rx={16}
              fill={shirt} stroke={OUTLINE} strokeWidth={STROKE} />
            {fab && (
              <rect x={-headRx * 0.78} y={shoulderY} width={headRx * 1.56} height={torsoH + (sitting ? 20 : 26)} rx={16}
                fill={`url(#p_${fab})`} stroke="none" />
            )}
          </>
        )}
        {!s.female && (
          <line x1={0} y1={shoulderY + 6} x2={0} y2={shoulderY + torsoH + (sitting ? 12 : 18)} stroke={OUTLINE} strokeWidth={3} opacity={0.6} />
        )}
        {s.female && s.bottom && (
          <rect x={-headRx * 0.95} y={hipY - 12} width={headRx * 1.9} height={14} fill={s.bottom} stroke={OUTLINE} strokeWidth={3} />
        )}

        <Arm x={-headRx * 0.78 + 2} y={shoulderY + 12} angle={armL} skin={skin} />
        <Arm x={headRx * 0.78 - 2} y={shoulderY + 12} angle={armR} skin={skin} />

        {/* tea cup in right hand when drinking */}
        {(action === 'tea' || action === 'eat') && (() => {
          const ang = (armR * Math.PI) / 180;
          const hx = headRx * 0.78 - 2 + Math.sin(ang) * 52;
          const hy = shoulderY + 12 + Math.cos(ang) * 52;
          return (
            <g transform={`translate(${hx}, ${hy})`}>
              <path d="M -11 -10 L 11 -10 L 8 4 Q 0 8 -8 4 Z" fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={3} />
              <ellipse cx={0} cy={5} rx={10} ry={3} fill={CLOTH.cream} stroke={OUTLINE} strokeWidth={2.5} />
            </g>
          );
        })()}
        {/* stirring spoon */}
        {action === 'cook' && (() => {
          const ang = (armR * Math.PI) / 180;
          const hx = headRx * 0.78 - 2 + Math.sin(ang) * 52;
          const hy = shoulderY + 12 + Math.cos(ang) * 52;
          return <line x1={hx} y1={hy} x2={hx + 6 * faceDir} y2={hy + 34} stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />;
        })()}
      </g>

      {/* head */}
      <g transform={`translate(0, ${headCy + breathY + bob * 0.5 + laughBob * 0.6}) rotate(${headTilt + nodAct + headNod}) scale(${faceDir}, 1)`}>
        <ellipse cx={0} cy={0} rx={headRx} ry={headRy} fill={skin} stroke={OUTLINE} strokeWidth={STROKE} />
        <Hair kind={s.hair} />
        {s.wrinkles ? <Wrinkles count={s.wrinkles} /> : null}
        {s.blush && <ellipse cx={-headRx * 0.52} cy={14} rx={12} ry={7} fill="#E8A0A0" opacity={0.55} />}
        <Eyes expr={expr} cy={-6} pupilShift={pupil} />
        <Brows expr={expr} cy={-34} />
        <MouthShape mouth={action === 'laugh' ? 'smile' : action === 'cry' ? 'frown' : mouth} cy={headRy * 0.52} />
        {s.glasses && <Glasses cy={-6} />}
        {s.moustache && <Moustache cy={headRy * 0.34} />}
      </g>
    </g>
  );
};
