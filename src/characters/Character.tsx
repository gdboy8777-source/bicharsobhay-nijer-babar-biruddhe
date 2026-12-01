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
}

export const CHARACTERS: Record<CharacterId, CharacterSpec> = {
  majid_present: { id: 'majid_present', hair: 'baldWhiteSide', wrinkles: 2, top: CLOTH.olive, skin: SKIN_LIT, height: 440 },
  majid_young:   { id: 'majid_young',   hair: 'simple', wrinkles: 0, top: CLOTH.olive, skin: SKIN_LIT, height: 440 },
  nila_14:       { id: 'nila_14',       hair: 'partBraid', top: CLOTH.teal, bottom: CLOTH.cream, skin: SKIN_LIT, height: 330, female: true },
  nila_present:  { id: 'nila_present',  hair: 'partBraidLong', top: CLOTH.maroon, bottom: CLOTH.teal, skin: SKIN_LIT, height: 420, female: true },
  kuddus:        { id: 'kuddus',        hair: 'greySide', moustache: true, top: CLOTH.cream, skin: SKIN_MID, height: 435 },
  rowshan:       { id: 'rowshan',       hair: 'scarfGrey', top: CLOTH.maroon, bottom: CLOTH.cream, skin: SKIN_LIT, height: 400, female: true },
  amena:         { id: 'amena',         hair: 'scarf', top: CLOTH.rust, bottom: CLOTH.olive, skin: SKIN_LIT, height: 400, female: true },
  shahin:        { id: 'shahin',        hair: 'curlyBlack', top: CLOTH.navy, skin: SKIN_LIT, height: 430 },
  shafik:        { id: 'shafik',        hair: 'simple', top: CLOTH.navy, skin: SKIN_LIT, height: 430 },
  jaalal:        { id: 'jaalal',        hair: 'whiteSideBeard', glasses: true, wrinkles: 2, top: CLOTH.cream, skin: SKIN_LIT, height: 445 },
  amin:          { id: 'amin',          hair: 'simple', moustache: true, top: CLOTH.slate, skin: SKIN_MID, height: 425 },
  nila_daughter: { id: 'nila_daughter', hair: 'childTuft', top: CLOTH.mustard, bottom: CLOTH.cream, skin: SKIN_LIT, height: 250, female: true },
  villager_a:    { id: 'villager_a',    hair: 'curlyBlack', top: CLOTH.brick, skin: SKIN_MID, height: 420 },
  villager_b:    { id: 'villager_b',    hair: 'greySide', top: CLOTH.mustard, skin: SKIN_LIT, height: 415 },
  villager_c:    { id: 'villager_c',    hair: 'scarf', top: CLOTH.purple, bottom: CLOTH.cream, skin: SKIN_LIT, height: 395, female: true },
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
}

export const Character: React.FC<CharacterPoseProps> = ({
  id, x, y, scale = 1, expr = 'neutral', mouth = "closed", facing = 'right', arms = 'idle',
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

  // arm angles by pose (degrees from straight-down)
  const armAngle = (pose: ArmPose): number =>
    pose === 'front' ? 38 : pose === 'gesture' ? 62 : pose === 'holdUp' ? 95 : pose === 'carry' ? 26 : 8;

  const faceDir = facing === 'left' ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* legs (stick) */}
      <line x1={-13} y1={hipY + 4} x2={-13} y2={0} stroke={OUTLINE} strokeWidth={STROKE + 2} strokeLinecap="round" />
      <line x1={13} y1={hipY + 4} x2={13} y2={0} stroke={OUTLINE} strokeWidth={STROKE + 2} strokeLinecap="round" />
      {/* feet */}
      <ellipse cx={-13 + faceDir * 8} cy={-2} rx={14} ry={6} fill={OUTLINE} />
      <ellipse cx={13 + faceDir * 8} cy={-2} rx={14} ry={6} fill={OUTLINE} />

      {/* torso */}
      {s.female ? (
        // dress / kameez trapezoid
        <path d={`M ${-headRx * 0.62} ${shoulderY} L ${headRx * 0.62} ${shoulderY} L ${headRx * 0.95} ${hipY + 10} L ${-headRx * 0.95} ${hipY + 10} Z`}
          fill={shirt} stroke={OUTLINE} strokeWidth={STROKE} strokeLinejoin="round" />
      ) : (
        // panjabi rounded rect
        <rect x={-headRx * 0.78} y={shoulderY} width={headRx * 1.56} height={torsoH + 26} rx={16}
          fill={shirt} stroke={OUTLINE} strokeWidth={STROKE} />
      )}
      {/* panjabi placket line */}
      {!s.female && (
        <line x1={0} y1={shoulderY + 6} x2={0} y2={shoulderY + torsoH + 18} stroke={OUTLINE} strokeWidth={3} opacity={0.6} />
      )}
      {/* kameez hem band */}
      {s.female && s.bottom && (
        <rect x={-headRx * 0.95} y={hipY - 12} width={headRx * 1.9} height={14} fill={s.bottom} stroke={OUTLINE} strokeWidth={3} />
      )}

      {/* arms behind torso for idle, front for poses */}
      <Arm x={-headRx * 0.78 + 2} y={shoulderY + 12} angle={-armAngle(arms)} skin={skin} />
      <Arm x={headRx * 0.78 - 2} y={shoulderY + 12} angle={armAngle(arms)} skin={skin} />

      {/* head group (mirrored for facing) */}
      <g transform={`translate(0, ${headCy}) scale(${faceDir}, 1)`}>
        <ellipse cx={0} cy={0} rx={headRx} ry={headRy} fill={skin} stroke={OUTLINE} strokeWidth={STROKE} />
        <Hair kind={s.hair} />
        {s.wrinkles ? <Wrinkles count={s.wrinkles} /> : null}
        {s.blush && <ellipse cx={-headRx * 0.52} cy={14} rx={12} ry={7} fill="#E8A0A0" opacity={0.55} />}
        <Eyes expr={expr} cy={-6} />
        <Brows expr={expr} cy={-34} />
        <MouthShape mouth={mouth} cy={headRy * 0.52} />
        {s.glasses && <Glasses cy={-6} />}
        {s.moustache && <Moustache cy={headRy * 0.34} />}
      </g>
    </g>
  );
};

