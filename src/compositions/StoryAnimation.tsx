import React from 'react';
import { AbsoluteFill } from 'remotion';
import { SETS } from '../environments/Backgrounds';

export interface SceneDef {
  id: string;
  bg: keyof typeof SETS;
  startFrame: number;
  durationInFrames: number;
  overlay?: 'none' | 'night' | 'rain' | 'spotlight' | 'vignette';
  // scene payload filled after timing lock (characters, bubbles, props)
  render?: React.FC<{ frameInScene: number }>;
}

// Placeholder root that will be driven by production/shot_timing.json after
// whisper alignment locks (audio-first). Scene list is appended stage by stage.
export const StoryAnimation: React.FC<{ scenes?: SceneDef[] }> = ({ scenes = [] }) => {
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {scenes.map((s) => {
        const R = s.render;
        return R ? <R key={s.id} frameInScene={0} /> : null;
      })}
      <div style={{ color: '#F5F2EA', fontFamily: 'Hind Siliguri', fontSize: 40, padding: 40 }}>
        Shot timing pending audio alignment lock…
      </div>
    </AbsoluteFill>
  );
};
