import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

// Ganti isi daftar ini dengan subtitle video Anda.
// Setiap baris tampil selama `seconds` detik, berurutan dari atas ke bawah.
const SUBTITLES: {text: string; seconds: number}[] = [
  {text: 'Seputar Dunia', seconds: 4},
  {text: 'Ini adalah video contoh.', seconds: 4},
  {text: 'Ganti teks ini di src/Video.tsx', seconds: 5},
  {text: 'Lalu render lewat GitHub Actions.', seconds: 5},
];

const BG_COLORS = ['#1e3a8a', '#7c2d12', '#14532d', '#581c87'];

const Scene: React.FC<{text: string; color: string; duration: number}> = ({
  text,
  color,
  duration,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 10, duration - 10, duration], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(frame, [0, duration], [1, 1.08]);

  return (
    <AbsoluteFill style={{backgroundColor: color, justifyContent: 'center', alignItems: 'center'}}>
      <div
        style={{
          transform: `scale(${scale})`,
          opacity,
          color: 'white',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontWeight: 800,
          fontSize: 84,
          textAlign: 'center',
          padding: '0 80px',
          lineHeight: 1.25,
          textShadow: '0 6px 24px rgba(0,0,0,0.5)',
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const ShortsVideo: React.FC = () => {
  const {fps} = useVideoConfig();
  let cursor = 0;

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      {SUBTITLES.map((s, i) => {
        const duration = Math.round(s.seconds * fps);
        const from = cursor;
        cursor += duration;
        return (
          <Sequence key={i} from={from} durationInFrames={duration}>
            <Scene text={s.text} color={BG_COLORS[i % BG_COLORS.length]} duration={duration} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
