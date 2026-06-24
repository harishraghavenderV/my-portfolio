import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';

/* ─── Animations ─────────────────────────────────────────── */
const barSlide = keyframes`
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(280px); }
`;

const fadeIn = keyframes`
  0%   { opacity: 0; }
  100% { opacity: 1; }
`;

const fadeOut = keyframes`
  0%   { opacity: 1; }
  100% { opacity: 0; }
`;

const logoAppear = keyframes`
  0%   { opacity: 0; transform: scale(0.92); }
  100% { opacity: 1; transform: scale(1); }
`;

const textAppear = keyframes`
  0%   { opacity: 0; transform: translateY(6px); }
  100% { opacity: 1; transform: translateY(0); }
`;

/* ─── Component ──────────────────────────────────────────── */
export default function BootScreen({ onComplete }) {
  const [phase, setPhase] = useState('boot'); // 'boot' | 'fadeout'
  const timerRef = useRef(null);

  useEffect(() => {
    // After 3.6 s → start fade-out
    timerRef.current = setTimeout(() => setPhase('fadeout'), 3600);
    return () => clearTimeout(timerRef.current);
  }, []);

  function handleAnimEnd() {
    if (phase === 'fadeout') onComplete();
  }

  return (
    <Screen phase={phase} onAnimationEnd={handleAnimEnd}>

      {/* ── Logo area ── */}
      <LogoArea>
        {/* Four-color Windows flag */}
        <FlagWrap>
          <svg width="74" height="70" viewBox="0 0 74 70" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Red top-left */}
            <path d="M0 8 L34 3 L34 34 L0 34 Z" fill="url(#redGrad)" />
            {/* Green top-right */}
            <path d="M36 2.5 L74 0 L74 34 L36 34 Z" fill="url(#greenGrad)" />
            {/* Blue bottom-left */}
            <path d="M0 36 L34 36 L34 67 L0 62 Z" fill="url(#blueGrad)" />
            {/* Yellow bottom-right */}
            <path d="M36 36 L74 36 L74 70 L36 67.5 Z" fill="url(#yellowGrad)" />
            <defs>
              <linearGradient id="redGrad" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#e8382a" />
                <stop offset="100%" stopColor="#c0291d" />
              </linearGradient>
              <linearGradient id="greenGrad" x1="36" y1="0" x2="74" y2="34" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7fba00" />
                <stop offset="100%" stopColor="#5a8800" />
              </linearGradient>
              <linearGradient id="blueGrad" x1="0" y1="36" x2="34" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00a1f1" />
                <stop offset="100%" stopColor="#007ac1" />
              </linearGradient>
              <linearGradient id="yellowGrad" x1="36" y1="36" x2="74" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffb900" />
                <stop offset="100%" stopColor="#e08e00" />
              </linearGradient>
            </defs>
          </svg>
        </FlagWrap>

        {/* Text block */}
        <TextBlock>
          <WindowsLine>
            <WindowsWord>Harish Raghav</WindowsWord>
            <XPWord>
              <XPx>x</XPx><XPp>p</XPp>
              <TM>™</TM>
            </XPWord>
          </WindowsLine>
          <SubtitleLine>Python Developer</SubtitleLine>
        </TextBlock>
      </LogoArea>

      {/* ── Loading bar ── */}
      <BarArea>
        <BarTrack>
          <BarFill />
        </BarTrack>
      </BarArea>

      {/* ── Footer ── */}
      <Footer>
        <FooterLeft>Copyright © Microsoft Corporation</FooterLeft>
        <FooterRight>
          <MsWordmark>Microsoft</MsWordmark>
        </FooterRight>
      </Footer>

    </Screen>
  );
}

/* ─── Styled Components ──────────────────────────────────── */
const Screen = styled.div`
  position: fixed;
  inset: 0;
  background: #000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: ${p => p.phase === 'fadeout'
    ? css`${fadeOut} 0.6s ease forwards`
    : css`${fadeIn} 0.4s ease forwards`};
`;

const LogoArea = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 52px;
  animation: ${logoAppear} 0.9s ease 0.3s both;
`;

const FlagWrap = styled.div`
  flex-shrink: 0;
  filter: drop-shadow(0 0 8px rgba(255,255,255,0.15));
`;

const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
  animation: ${textAppear} 0.8s ease 0.6s both;
`;

const MicrosoftLabel = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #fff;
  letter-spacing: 0.04em;
  margin-bottom: 2px;
`;

const Reg = styled.sup`
  font-size: 8px;
  vertical-align: super;
`;

const WindowsLine = styled.div`
  display: flex;
  align-items: baseline;
  gap: 8px;
`;

const SubtitleLine = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #fff;
  font-style: italic;
  letter-spacing: 0.05em;
  margin-top: 4px;
`;

const WindowsWord = styled.span`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 42px;
  font-weight: 200;
  color: #fff;
  letter-spacing: -0.01em;
  line-height: 1;
`;

const XPWord = styled.span`
  display: flex;
  align-items: baseline;
  position: relative;
`;

const XPx = styled.span`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 36px;
  font-weight: 700;
  color: #f90;
  font-style: italic;
  line-height: 1;
`;

const XPp = styled.span`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 36px;
  font-weight: 700;
  color: #f60;
  font-style: italic;
  line-height: 1;
`;

const TM = styled.sup`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 10px;
  color: #f90;
  vertical-align: super;
  font-weight: 400;
  margin-left: 1px;
`;

/* Loading bar */
const BarArea = styled.div`
  animation: ${textAppear} 0.6s ease 1s both;
`;

const BarTrack = styled.div`
  width: 210px;
  height: 14px;
  background: #1a1a1a;
  border: 1px solid #333;
  border-radius: 2px;
  overflow: hidden;
  position: relative;
`;

const BarFill = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 58px;
  background: linear-gradient(
    to right,
    transparent 0%,
    #1565C0 8%,
    #1E88E5 20%,
    #42A5F5 35%,
    #90CAF9 50%,
    #42A5F5 65%,
    #1E88E5 80%,
    #1565C0 92%,
    transparent 100%
  );
  border-radius: 1px;
  animation: ${barSlide} 1.1s ease-in-out 1.2s infinite;
`;

/* Footer */
const Footer = styled.div`
  position: absolute;
  bottom: 20px;
  left: 0;
  right: 0;
  padding: 0 28px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  animation: ${textAppear} 0.6s ease 0.8s both;
`;

const FooterLeft = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 10px;
  color: #888;
  letter-spacing: 0.02em;
`;

const FooterRight = styled.div``;

const MsWordmark = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 15px;
  color: #bbb;
  font-weight: 300;
  letter-spacing: 0.01em;
`;
