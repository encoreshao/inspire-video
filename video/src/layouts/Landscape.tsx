import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThemeCtx, onDark, pickTheme} from '../Video';
import type {CoverProps} from '../Cover';
import {DEFAULT_PROFILE} from '../layout.mjs';
import {Clip, Headline, headSize} from './kit';

const BG = '#121011';

// Landscape cover (WeChat Channels 横封面, 4:3) for every layout: the headline on an accent band above the poster at
// full width, so the speaker keeps the whole 16:9 frame (only a thin top and bottom trim) and nothing sits on a face.
export const LandscapeCover: React.FC<CoverProps> = (props) => {
  const {headline, subtitle, category, speaker, speakerZh, people, theme, profile = DEFAULT_PROFILE} = props;
  const base = pickTheme(theme);
  const c = onDark(base);
  const X = profile.safeX;
  const W = profile.width - 2 * X;
  const oneLine = Math.min(84, Math.floor(W / Math.max(1, headline.length)) - 2);
  const size = oneLine >= 64 ? oneLine : headSize(headline, 72, W);
  const name = people && people.length > 1
    ? people.map((p) => p.name).join(' · ')
    : [speaker, speakerZh && speakerZh !== speaker ? speakerZh : ''].filter(Boolean).join('  ');
  return (
    <ThemeCtx.Provider value={c}>
    <AbsoluteFill style={{background: BG, color: c.ink, fontFamily: 'Arial, sans-serif', display: 'flex', flexDirection: 'column'}}>
      <div style={{flexShrink: 0, textAlign: 'center', fontSize: 26, letterSpacing: 4, fontWeight: 700, color: c.accent, padding: '26px 0 18px'}}>
        {category || 'INSPIRATION / 向上生长'}
      </div>
      <div style={{flexShrink: 0, padding: `18px ${X}px`, background: base.accent, color: '#FFF8EF', textAlign: 'center'}}>
        <Headline text={headline} size={size} width={W} style={{lineHeight: 1.2}} />
      </div>
      {subtitle ? <div style={{flexShrink: 0, textAlign: 'center', fontSize: 30, lineHeight: 1.3, color: c.muted, padding: `16px ${X}px 20px`,
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{subtitle}</div> : null}
      <div style={{position: 'relative', flex: 1, minHeight: 0, overflow: 'hidden'}}>
        <Clip media={{poster: props.poster, cropX: props.cropX, cropY: props.cropY}} />
        {name ? <div style={{position: 'absolute', left: X, bottom: 36, fontSize: 34, fontWeight: 700, color: '#FFF8EF',
          background: 'rgba(18,16,17,0.72)', borderRadius: 14, padding: '10px 22px'}}>{name}</div> : null}
      </div>
    </AbsoluteFill>
    </ThemeCtx.Provider>
  );
};
