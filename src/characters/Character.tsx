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
  top: string;         // torso fill
  bottom?: string;     // dress/sari extends (null = panjabi/lungi hem)
  skin?: string;
  height: number;      // px at scale 1
  female?: boolean;
  fabric?: 'weave' | 'check' | 'stripe';   // v2: cloth texture overlay pattern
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
  x: number;              // feet center x
  y: number;              // feet baseline y
  scale?: number;
  expr?: Expr;
  mouth?: Mouth;
  facing?: Facing;
  arms?: ArmPose;
  t?: number;             // v2: scene-local frame for idle life (breathing, tilt)
  walkFrame?: number;     // v2: while walking — drives leg/arm step cycle
  pupilShift?: number;    // v2: eye contact — world-space pupil offset (px)
  headNod?: number;       // v2: speaking head nod (degrees)
}

export const Character: React.FC<CharacterPoseProps> = ({
  id, x, y, scale = 1, expr = 'neutral', mouth = 'closed', facing = 'right', arms = 'idle',
  t = 0, walkFrame, pupilShift = 0, headNod = 0,
}) => {
  const s = CHARACTERS[id];
  const H = s.height;
  const headH = H * 0.36;
  const headRx = (headH / 1.25) / 2;
  const headRy = headH / 2;
  const legH = H * 0.24;
  const torsoH = H * 0.30;
  const hipY = -legH;
  const shoulderY = hipY - torsoH;
  const headCy = shoulderY - headRy + 10; // overlap, no neck
  const shirt = s.top;
  const skin = s.skin ?? SKIN_LIT;
  const faceDir = facing === 'left' ? -1 : 1;

  // ---- v2 idle life: breathing head bob + slow micro-tilt (deterministic per char) ----
  const seed = id.split('').reduce((a, c) => a + c.charCodeAt(0) * 7, 0);
  const breathY = Math.sin(t / 38 + seed) * 2.2;
  const idleTilt = Math.sin(t / 92 + seed * 1.7) * 0.9;

  // ---- v2 walk cycle: alternating legs, body bob, arm swing ----
  const walking = walkFrame !== undefined;
  const wph = walking ? (walkFrame / 8) * Math.PI : 0;
  const swing = walking ? Math.sin(wph) : 0;
  const liftA = walking ? Math.max(0, swing) * 13 : 0;
  const liftB = walking ? Math.max(0, -swing) * 13 : 0;
  const stepX = walking ? swing * 15 : 0;
  const bob = walking ? -5 * Math.abs(Math.sin(wph)) : 0;
  const armSwing = walking ? swing * 11 : 0;

  // arm angles by pose (degrees from straight-down)
  const armAngle = (pose: ArmPose): number =>
    pose === 'front' ? 38 : pose === 'gesture' ? 62 : pose === 'holdUp' ? 95 : pose === 'carry' ? 26 : 8;

  // world-space eye-contact shift converted to face-mirror space
  const pupil = pupilShift * faceDir;
  const fab = s.fabric;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* legs (stick) + feet — walking alternates lifts/steps */}
      <line x1={-13} y1={hipY + 4} x2={-13 + stepX} y2={-liftA} stroke={OUTLINE} strokeWidth={STROKE + 2} strokeLinecap="round" />
      <line x1={13} y1={hipY + 4} x2={13 - stepX} y2={-liftB} stroke={OUTLINE} strokeWidth={STROKE + 2} strokeLinecap="round" />
      <ellipse cx={-13 + stepX + faceDir * 8} cy={-liftA - 2} rx={14} ry={6} fill={OUTLINE} />
      <ellipse cx={13 - stepX + faceDir * 8} cy={-liftB - 2} rx={14} ry={6} fill={OUTLINE} />

      <g transform={`translate(0, ${bob})`}>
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
            <rect x={-headRx * 0.78} y={shoulderY} width={headRx * 1.56} height={torsoH + 26} rx={16}
              fill={shirt} stroke={OUTLINE} strokeWidth={STROKE} />
            {fab && (
              <rect x={-headRx * 0.78} y={shoulderY} width={headRx * 1.56} height={torsoH + 26} rx={16}
                fill={`url(#p_${fab})`} stroke="none" />
            )}
          </>
        )}
        {/* panjabi placket line */}
        {!s.female && (
          <line x1={0} y1={shoulderY + 6} x2={0} y2={shoulderY + torsoH + 18} stroke={OUTLINE} strokeWidth={3} opacity={0.6} />
        )}
        {/* kameez hem band */}
        {s.female && s.bottom && (
          <rect x={-headRx * 0.95} y={hipY - 12} width={headRx * 1.9} height={14} fill={s.bottom} stroke={OUTLINE} strokeWidth={3} />
        )}

        {/* arms — swing while walking */}
        <Arm x={-headRx * 0.78 + 2} y={shoulderY + 12} angle={-armAngle(arms) - armSwing} skin={skin} />
        <Arm x={headRx * 0.78 - 2} y={shoulderY + 12} angle={armAngle(arms) + armSwing} skin={skin} />
      </g>

      {/* head group (mirrored for facing; breath bob + nod + idle tilt) */}
      <g transform={`translate(0, ${headCy + breathY + bob * 0.5}) rotate(${idleTilt + headNod}) scale(${faceDir}, 1)`}>
        <ellipse cx={0} cy={0} rx={headRx} ry={headRy} fill={skin} stroke={OUTLINE} strokeWidth={STROKE} />
        <Hair kind={s.hair} />
        {s.wrinkles ? <Wrinkles count={s.wrinkles} /> : null}
        {s.blush && <ellipse cx={-headRx * 0.52} cy={14} rx={12} ry={7} fill="#E8A0A0" opacity={0.55} />}
        <Eyes expr={expr} cy={-6} pupilShift={pupil} />
        <Brows expr={expr} cy={-34} />
        <MouthShape mouth={mouth} cy={headRy * 0.52} />
        {s.glasses && <Glasses cy={-6} />}
        {s.moustache && <Moustache cy={headRy * 0.34} />}
      </g>
    </g>
  );
};
