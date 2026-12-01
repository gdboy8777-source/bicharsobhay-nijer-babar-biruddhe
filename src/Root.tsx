import React from 'react';
import { Composition, staticFile, Audio } from 'remotion';
import { loadFont } from '@remotion/google-fonts/HindSiliguri';
import timing from './production/shot_timing.json';
import { StoryAnimation } from './compositions/StoryAnimation';
import { CharacterSheet } from './approvals/CharacterSheet';
import { EnvironmentSheet } from './approvals/EnvironmentSheet';
import { KeySceneBoard } from './approvals/KeySceneBoard';
import { fps } from './style/tokens';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '600', '700'],
  subsets: ['bengali', 'latin'],
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StoryAnimation"
        component={(props: any) => (
          <>
            <StoryAnimation {...props} />
            {/* Narration is embedded only in final renders; preview comps render silent */}
          </>
        )}
        durationInFrames={timing.totalFrames}
        fps={fps}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
      {/* Approval-gate sheets (Stage 4/5/6) */}
      <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={30} fps={fps} width={1920} height={2400} />
      <Composition id="EnvironmentSheet" component={EnvironmentSheet} durationInFrames={30} fps={fps} width={1920} height={2900} />
      <Composition id="KeySceneBoard" component={KeySceneBoard} durationInFrames={30} fps={fps} width={1920} height={4480} />
    </>
  );
};

export { fontFamily as BengaliFont };
