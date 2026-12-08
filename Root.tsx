import React from 'react';
import {Composition} from 'remotion';
import {ShortsVideo} from './Video';

export const FPS = 30;
export const DURATION_SECONDS = 180; // 3 menit

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ShortsVideo"
      component={ShortsVideo}
      durationInFrames={FPS * DURATION_SECONDS}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
