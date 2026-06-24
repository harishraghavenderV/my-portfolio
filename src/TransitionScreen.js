import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';

/* ── Animations ─────────────────────────────── */
const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;
const fadeOut = keyframes`
  from { opacity: 1; }
  to   { opacity: 0; }
`;
const pulseText = keyframes`
  0%, 100% { opacity: 0.8; }
  50%      { opacity: 1; }
`;
const spinner = keyframes`
  0%   { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

/* ── Component ──────────────────────────────── */
export default function TransitionScreen({ action, onComplete }) {
  const [phase, setPhase] = useState('entering'); // entering | active | fading | black (for shutdown)
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Configure text and sound based on the action
    let soundFile = '';
    let duration = 2500;

    if (action === 'logoff') {
      setMessage('Logging off...');
      soundFile = '/windows-xp-logoff.wav';
    } else if (action === 'restart') {
      setMessage('Restarting...');
      soundFile = '/windows-xp-shutdown.wav';
      duration = 3500;
    } else if (action === 'shutdown') {
      setMessage('Saving your settings...');
      soundFile = '/windows-xp-shutdown.wav';
      duration = 4500;
    }

    // Play the sound
    if (soundFile) {
      const audio = new Audio(soundFile);
      audio.volume = 0.9;
      audio.play().catch(() => {});
    }

    // For shutdown, change message halfway through
    let msgTimeout;
    if (action === 'shutdown') {
      msgTimeout = setTimeout(() => {
        setMessage('Windows is shutting down...');
      }, 2000);
    }

    // Handle sequence completion
    const timer = setTimeout(() => {
      if (action === 'shutdown') {
        setPhase('black');
      } else {
        setPhase('fading');
      }
    }, duration);

    return () => {
      clearTimeout(timer);
      if (msgTimeout) clearTimeout(msgTimeout);
    };
  }, [action]);

  function handleAnimEnd(e) {
    if (phase === 'fading' && e.animationName === fadeOut.name) {
      onComplete();
    }
  }

  if (phase === 'black') {
    return (
      <BlackScreen>
        <PowerButton onClick={onComplete}>
          <PowerIcon>⏻</PowerIcon>
          <PowerText>Turn on computer</PowerText>
        </PowerButton>
        <PowerSafeMsg>It is now safe to turn off your computer.</PowerSafeMsg>
      </BlackScreen>
    );
  }

  return (
    <Screen phase={phase} onAnimationEnd={handleAnimEnd}>
      <CenterPanel>
        <Left>
          <LogoWrapper>
            <svg width="42" height="38" viewBox="0 0 74 70" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 8 L34 3 L34 34 L0 34 Z" fill="url(#r3)" />
              <path d="M36 2.5 L74 0 L74 34 L36 34 Z" fill="url(#g3)" />
              <path d="M0 36 L34 36 L34 67 L0 62 Z" fill="url(#b3)" />
              <path d="M36 36 L74 36 L74 70 L36 67.5 Z" fill="url(#y3)" />
              <defs>
                <linearGradient id="r3" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#e8382a" /><stop offset="100%" stopColor="#c0291d" />
                </linearGradient>
                <linearGradient id="g3" x1="36" y1="0" x2="74" y2="34" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7fba00" /><stop offset="100%" stopColor="#5a8800" />
                </linearGradient>
                <linearGradient id="b3" x1="0" y1="36" x2="34" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00a1f1" /><stop offset="100%" stopColor="#007ac1" />
                </linearGradient>
                <linearGradient id="y3" x1="36" y1="36" x2="74" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffb900" /><stop offset="100%" stopColor="#e08e00" />
                </linearGradient>
              </defs>
            </svg>
            <LogoText>
              <Brand>Microsoft</Brand>
              <Product>Windows<sub style={{fontSize: 8, bottom: '0.2em'}}>®</sub></Product>
            </LogoText>
          </LogoWrapper>
        </Left>
        <Right>
          <StatusArea>
            <Spinner />
            <StatusText>{message}</StatusText>
          </StatusArea>
        </Right>
      </CenterPanel>
    </Screen>
  );
}

/* ── Styled Components ─────────────────────── */
const Screen = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(ellipse 80% 60% at 50% 40%, #1a6ab1 0%, #0e4a8a 40%, #072f62 80%, #041e42 100%);
  animation: ${p =>
    p.phase === 'fading'
      ? css`${fadeOut} 0.6s ease forwards`
      : css`${fadeIn} 0.5s ease forwards`};
`;

const CenterPanel = styled.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px;
`;

const Left = styled.div`
  flex: 1.2;
  display: flex;
  justify-content: flex-end;
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  padding-right: 40px;
`;

const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const LogoText = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1;
`;

const Brand = styled.span`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 10px;
  font-weight: bold;
  color: rgba(255, 255, 255, 0.7);
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;

const Product = styled.span`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 26px;
  font-weight: bold;
  color: #fff;
`;

const Right = styled.div`
  flex: 1.5;
  padding-left: 40px;
`;

const StatusArea = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Spinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-top-color: #fff;
  border-radius: 50%;
  animation: ${spinner} 1s linear infinite;
`;

const StatusText = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 18px;
  font-weight: 300;
  color: #fff;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
  animation: ${pulseText} 2s infinite ease-in-out;
`;

/* Black screen for power-off */
const BlackScreen = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10000;
  background-color: #000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  animation: ${fadeIn} 1.5s ease-in;
`;

const PowerButton = styled.button`
  background: transparent;
  border: 2px solid #555;
  border-radius: 50%;
  width: 100px;
  height: 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  outline: none;
  transition: all 0.3s;
  
  &:hover {
    border-color: #f90;
    box-shadow: 0 0 15px rgba(255, 153, 0, 0.4);
    
    span {
      color: #f90;
    }
  }
`;

const PowerIcon = styled.span`
  font-size: 32px;
  color: #888;
  transition: color 0.3s;
`;

const PowerText = styled.span`
  font-family: Tahoma, sans-serif;
  font-size: 9px;
  color: #888;
  margin-top: 4px;
  text-transform: uppercase;
  transition: color 0.3s;
`;

const PowerSafeMsg = styled.div`
  font-family: 'Courier New', Courier, monospace;
  font-size: 14px;
  color: #c63;
  margin-top: 40px;
  text-shadow: 0 0 5px rgba(200, 100, 50, 0.5);
  text-align: center;
`;
