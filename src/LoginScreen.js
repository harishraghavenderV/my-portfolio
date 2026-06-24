import React, { useState, useRef, useEffect } from 'react';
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
const slideUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const tileGlow = keyframes`
  0%, 100% { box-shadow: 0 0 0 rgba(255,255,255,0); }
  50%       { box-shadow: 0 0 18px rgba(255,255,255,0.25); }
`;
const logginIn = keyframes`
  0%   { width: 0; }
  100% { width: 100%; }
`;
const dotBlink = keyframes`
  0%, 80%, 100% { opacity: 0.2; transform: scale(0.8); }
  40%           { opacity: 1;   transform: scale(1.2); }
`;

/* ── Component ──────────────────────────────── */
export default function LoginScreen({ onComplete, onTurnOff }) {
  const [phase, setPhase] = useState('idle'); // idle | logging | fadeout
  const audioRef = useRef(null);

  useEffect(() => {
    // Pre-load the audio so it plays instantly on click
    audioRef.current = new Audio('/windows-xp-startup.mp3');
    audioRef.current.volume = 0.9;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  function handleUserClick() {
    if (phase !== 'idle') return;
    setPhase('logging');
    // Play the XP startup sound — it will play as the desktop fades in
    // The logging animation is 2.2s, then fadeout 0.7s — sound at ~1.8s
    // so it crescendos right as the desktop appears
    setTimeout(() => {
      const audio = new Audio('/windows-xp-startup.mp3');
      audio.volume = 0.9;
      audio.play().catch(() => {});
    }, 1800);
    setTimeout(() => setPhase('fadeout'), 2200);
  }

  function handleAnimEnd(e) {
    if (phase === 'fadeout' && e.animationName === fadeOut.name) {
      onComplete();
    }
  }

  return (
    <Screen phase={phase} onAnimationEnd={handleAnimEnd}>
      {/* ── Top Space ── */}
      <TopSpace />

      {/* ── Middle Band ── */}
      <MiddleBand>
        <CenterContainer>
          {/* Left brand logo area */}
          <LeftSection>
            <BrandBlock>
              <FlagWrap>
                <svg width="48" height="44" viewBox="0 0 74 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 8 L34 3 L34 34 L0 34 Z" fill="url(#r2)" />
                  <path d="M36 2.5 L74 0 L74 34 L36 34 Z" fill="url(#g2)" />
                  <path d="M0 36 L34 36 L34 67 L0 62 Z" fill="url(#b2)" />
                  <path d="M36 36 L74 36 L74 70 L36 67.5 Z" fill="url(#y2)" />
                  <defs>
                    <linearGradient id="r2" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#e8382a" /><stop offset="100%" stopColor="#c0291d" />
                    </linearGradient>
                    <linearGradient id="g2" x1="36" y1="0" x2="74" y2="34" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#7fba00" /><stop offset="100%" stopColor="#5a8800" />
                    </linearGradient>
                    <linearGradient id="b2" x1="0" y1="36" x2="34" y2="70" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#00a1f1" /><stop offset="100%" stopColor="#007ac1" />
                    </linearGradient>
                    <linearGradient id="y2" x1="36" y1="36" x2="74" y2="70" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ffb900" /><stop offset="100%" stopColor="#e08e00" />
                    </linearGradient>
                  </defs>
                </svg>
              </FlagWrap>
              <BrandText>
                <BrandName>
                  Harish Raghav<span style={{ fontSize: 24, fontStyle: 'italic', fontWeight: 'bold', color: '#f90', marginLeft: 4 }}>xp</span>
                </BrandName>
                <BrandSubtitle>Python Developer</BrandSubtitle>
              </BrandText>
            </BrandBlock>
            <InstructionText>To begin, click on Harish Raghavender to log in</InstructionText>
          </LeftSection>

          {/* Vertical Divider */}
          <MiddleDivider />

          {/* Right login/user tile area */}
          <RightSection>
            {phase !== 'logging' && phase !== 'fadeout' && (
              <UserTile onClick={handleUserClick}>
                <AvatarBorder className="avatar-border">
                  <AvatarImg
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIOgo9V-L8l728qlfdw-axD558ooD5__nmRZD8qH0VeJQyRN4bIafIaE25ke6R55G8xvZudXOM3LHyVIEN3N72_b1dlSlVbFTa0LQCiCWAYCB0J1KCvCEqhZD7qrna_U0F-KMk7DE_fVQfvU4GxjQUvrSm-aIq0olzqdgxgRxRRweDlmqkYD7R8eoyEaZ3PkMkc78ODQCZ6NOMrAartohSW9mbTmiOm74z6bMRzWBdTL0AQVqmDcGIADrm7MM0RvR8Y_6Oze84A4O7"
                    alt="Harish"
                  />
                </AvatarBorder>
                <UserTextContainer>
                  <UserNameText>Harish Raghavender</UserNameText>
                  <UserSubtitleText>Python Developer</UserSubtitleText>
                </UserTextContainer>
              </UserTile>
            )}

            {phase === 'logging' && (
              <LoggingBox>
                <LoggingAvatar>
                  <AvatarImg
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIOgo9V-L8l728qlfdw-axD558ooD5__nmRZD8qH0VeJQyRN4bIafIaE25ke6R55G8xvZudXOM3LHyVIEN3N72_b1dlSlVbFTa0LQCiCWAYCB0J1KCvCEqhZD7qrna_U0F-KMk7DE_fVQfvU4GxjQUvrSm-aIq0olzqdgxgRxRRweDlmqkYD7R8eoyEaZ3PkMkc78ODQCZ6NOMrAartohSW9mbTmiOm74z6bMRzWBdTL0AQVqmDcGIADrm7MM0RvR8Y_6Oze84A4O7"
                    alt="Harish"
                  />
                </LoggingAvatar>
                <UserTextContainer style={{ alignItems: 'center' }}>
                  <LoggingName>Harish Raghavender</LoggingName>
                  <LoggingMsg>Logging on...</LoggingMsg>
                </UserTextContainer>
                <LoadBar>
                  <LoadBarFill />
                </LoadBar>
                <Dots>
                  <Dot delay="0s" />
                  <Dot delay="0.16s" />
                  <Dot delay="0.32s" />
                </Dots>
              </LoggingBox>
            )}
          </RightSection>
        </CenterContainer>
      </MiddleBand>

      {/* ── Bottom Bar ── */}
      <BottomBar>
        <RestartBtn onClick={onTurnOff}>
          <RestartIcon>⏻</RestartIcon>
          <span>Restart Harish Raghav XP</span>
        </RestartBtn>
        <BottomRightText>
          After you log on, the system's yours to explore.
          <br />
          Every detail has been designed with a purpose.
        </BottomRightText>
      </BottomBar>
    </Screen>
  );
}

/* ── Styled Components ─────────────────────── */
const Screen = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9998;
  display: flex;
  flex-direction: column;
  background-color: #002e99;
  animation: ${p =>
    p.phase === 'fadeout'
      ? css`${fadeOut} 0.7s ease forwards`
      : css`${fadeIn} 0.5s ease forwards`};
`;

const TopSpace = styled.div`
  height: 80px;
  background: #002080;
  border-bottom: 2px solid rgba(255, 255, 255, 0.15);
  flex-shrink: 0;
`;

const MiddleBand = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #5587dc;
  background-image: 
    linear-gradient(45deg, #4676cb 25%, transparent 25%), 
    linear-gradient(-45deg, #4676cb 25%, transparent 25%), 
    linear-gradient(45deg, transparent 75%, #4676cb 75%), 
    linear-gradient(-45deg, transparent 75%, #4676cb 75%);
  background-size: 10px 10px;
  background-position: 0 0, 0 5px, 5px -5px, -5px 0px;
  
  border-top: 4px solid #fff;
  border-bottom: 4px solid #fff;
  box-shadow: inset 0 10px 10px -10px rgba(0,0,0,0.5), inset 0 -10px 10px -10px rgba(0,0,0,0.5);
  position: relative;
`;

const CenterContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 800px;
  padding: 0 20px;
  animation: ${slideUp} 0.6s ease 0.1s both;
`;

const LeftSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  width: 340px;
  flex-shrink: 0;
`;

const BrandBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const FlagWrap = styled.div`
  flex-shrink: 0;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
`;

const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1;
  text-align: left;
`;

const BrandName = styled.span`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 30px;
  font-weight: bold;
  color: #fff;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
`;

const BrandSubtitle = styled.span`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 12px;
  color: #fff;
  font-style: italic;
  margin-top: 4px;
  letter-spacing: 0.05em;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
`;

const InstructionText = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 13px;
  color: #fff;
  margin-top: 18px;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.6);
  opacity: 0.9;
`;

const MiddleDivider = styled.div`
  width: 1px;
  height: 150px;
  background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.25) 20%, rgba(255, 255, 255, 0.25) 80%, transparent);
  margin: 0 32px;
  flex-shrink: 0;
`;

const RightSection = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 340px;
  flex-shrink: 0;
`;

/* User tile */
const UserTile = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 4px;
  background: transparent;
  border: 1px solid transparent;
  transition: all 0.15s;
  animation: ${tileGlow} 2.5s ease-in-out 1s infinite;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.25);
    
    .avatar-border {
      border-color: #ff9900;
      box-shadow: 0 0 10px rgba(255, 153, 0, 0.5);
    }
  }
`;

const AvatarBorder = styled.div`
  width: 48px;
  height: 48px;
  border: 2px solid rgba(255, 255, 255, 0.6);
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 1px 1px 4px rgba(0,0,0,0.3);
  transition: border-color 0.15s, box-shadow 0.15s;
  flex-shrink: 0;
`;

const AvatarImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const UserTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  color: #fff;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.6);
`;

const UserNameText = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 15px;
  font-weight: bold;
`;

const UserSubtitleText = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 11px;
  opacity: 0.85;
  margin-top: 1px;
`;

/* Logging in state */
const LoggingBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  animation: ${fadeIn} 0.3s ease;
`;

const LoggingAvatar = styled.div`
  width: 48px;
  height: 48px;
  border: 2px solid rgba(255, 255, 255, 0.6);
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 1px 1px 4px rgba(0,0,0,0.3);
`;

const LoggingName = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 14px;
  font-weight: bold;
`;

const LoggingMsg = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.8);
  font-style: italic;
  margin-top: 2px;
`;

const LoadBar = styled.div`
  width: 140px;
  height: 6px;
  background: rgba(0,0,0,0.3);
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const LoadBarFill = styled.div`
  height: 100%;
  background: linear-gradient(to right, #42a5f5, #90caf9, #42a5f5);
  border-radius: 4px;
  animation: ${logginIn} 2s ease forwards;
`;

const Dots = styled.div`
  display: flex;
  gap: 6px;
`;

const Dot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.7);
  animation: ${dotBlink} 1.2s ${p => p.delay} infinite;
`;

/* Bottom bar */
const BottomBar = styled.div`
  height: 80px;
  background: #002080;
  border-top: 2px solid #da884a;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  flex-shrink: 0;
`;

const RestartBtn = styled.button`
  background: transparent;
  border: none;
  color: #fff;
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  outline: none;
  
  span {
    color: rgba(255, 255, 255, 0.75);
    text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
    transition: color 0.15s;
  }
  
  &:hover {
    span {
      color: #fff;
      text-decoration: underline;
    }
    div {
      filter: brightness(1.2);
    }
  }
  
  &:active {
    span {
      transform: translateY(1px);
    }
  }
`;

const RestartIcon = styled.div`
  width: 22px;
  height: 22px;
  border-radius: 4px;
  background: linear-gradient(to bottom, #76c076, #2d8a2d);
  border: 1px solid rgba(255, 255, 255, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 14px;
  font-weight: bold;
  box-shadow: 1px 1px 2px rgba(0,0,0,0.4);
  text-shadow: none;
  line-height: 22px;
  transition: filter 0.15s;
`;

const BottomRightText = styled.div`
  font-family: 'Trebuchet MS', Arial, sans-serif;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
  text-align: right;
  line-height: 1.5;
`;
