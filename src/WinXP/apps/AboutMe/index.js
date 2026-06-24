import React from 'react';
import styled, { keyframes } from 'styled-components';

export default function AboutMe() {
  return (
    <Container>
      <Toolbar>
        <ToolbarBtn>File</ToolbarBtn>
        <ToolbarBtn>Edit</ToolbarBtn>
        <ToolbarBtn>View</ToolbarBtn>
        <ToolbarBtn>Favorites</ToolbarBtn>
        <ToolbarBtn>Help</ToolbarBtn>
      </Toolbar>
      <Body>
        <ProfileCard>
          <PhotoCol>
            <PhotoFrame>
              <Photo
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIOgo9V-L8l728qlfdw-axD558ooD5__nmRZD8qH0VeJQyRN4bIafIaE25ke6R55G8xvZudXOM3LHyVIEN3N72_b1dlSlVbFTa0LQCiCWAYCB0J1KCvCEqhZD7qrna_U0F-KMk7DE_fVQfvU4GxjQUvrSm-aIq0olzqdgxgRxRRweDlmqkYD7R8eoyEaZ3PkMkc78ODQCZ6NOMrAartohSW9mbTmiOm74z6bMRzWBdTL0AQVqmDcGIADrm7MM0RvR8Y_6Oze84A4O7"
                alt="Harish Raghavender"
              />
            </PhotoFrame>
            <StatusBox>
              <StatusDot />
              <StatusLabel>Available for hire</StatusLabel>
            </StatusBox>
          </PhotoCol>
          <InfoCol>
            <NameRow>
              <Name>Harish Raghavender</Name>
            </NameRow>
            <TitleRow>Full Stack Architect</TitleRow>
            <Divider />
            <Bio>
              Detail-oriented Computer Science post-graduate with strong fundamentals in software
              development and database design. Skilled in building AI-powered web applications
              and secure validation systems.
            </Bio>
            <MetaGrid>
              <MetaRow><MetaKey>📍 Location</MetaKey><MetaVal>Chennai, India</MetaVal></MetaRow>
              <MetaRow><MetaKey>📧 Email</MetaKey><MetaVal><a href="mailto:harishraghav2k4@gmail.com">harishraghav2k4@gmail.com</a></MetaVal></MetaRow>
              <MetaRow><MetaKey>📞 Phone</MetaKey><MetaVal>+91-9791041772</MetaVal></MetaRow>
              <MetaRow><MetaKey>🎓 Education</MetaKey><MetaVal>MCA — Sathyabama Institute</MetaVal></MetaRow>
            </MetaGrid>
            <BtnRow>
              <XPButton primary href="mailto:harishraghav2k4@gmail.com">
                ✉ Contact Me
              </XPButton>
              <XPButton href="https://github.com" target="_blank" rel="noopener noreferrer">
                GitHub
              </XPButton>
              <XPButton href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </XPButton>
            </BtnRow>
          </InfoCol>
        </ProfileCard>

        <SectionBar>Quick Info</SectionBar>
        <QuickInfo>
          <QuickItem>
            <QuickNum>3+</QuickNum>
            <QuickLabel>Years of Study</QuickLabel>
          </QuickItem>
          <QuickItem>
            <QuickNum>5+</QuickNum>
            <QuickLabel>Projects Built</QuickLabel>
          </QuickItem>
          <QuickItem>
            <QuickNum>3</QuickNum>
            <QuickLabel>Certifications</QuickLabel>
          </QuickItem>
          <QuickItem>
            <QuickNum>2</QuickNum>
            <QuickLabel>Internships</QuickLabel>
          </QuickItem>
        </QuickInfo>
      </Body>
      <StatusBar>
        <StatusBarItem>Harish Raghavender | Full Stack Architect</StatusBarItem>
        <StatusBarItem>Chennai, India</StatusBarItem>
      </StatusBar>
    </Container>
  );
}

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
`;

const Container = styled.div`
  height: 100%;
  background: #ECE9D8;
  display: flex;
  flex-direction: column;
  font-family: Tahoma, 'MS Sans Serif', sans-serif;
  font-size: 11px;
  color: #000;
`;
const Toolbar = styled.div`
  background: #ECE9D8;
  border-bottom: 1px solid #ACA899;
  padding: 2px 4px;
  display: flex;
  gap: 0;
  flex-shrink: 0;
`;
const ToolbarBtn = styled.span`
  padding: 3px 8px;
  cursor: default;
  border-radius: 3px;
  &:hover { background: #C1D2EE; border: 1px solid #7592C6; padding: 2px 7px; }
`;
const Body = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  &::-webkit-scrollbar { width: 16px; }
  &::-webkit-scrollbar-track { background: #F0EFE7; border-left: 1px solid #ACA899; }
  &::-webkit-scrollbar-thumb {
    background: linear-gradient(to right, #DCD9CC, #EAE8DD);
    border: 1px solid #7F7F7F;
  }
`;
const ProfileCard = styled.div`
  display: flex;
  gap: 14px;
  background: #fff;
  border: 1px solid #ACA899;
  border-radius: 3px;
  padding: 14px;
  margin-bottom: 10px;
  box-shadow: inset 0 0 0 1px #fff;
`;
const PhotoCol = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
`;
const PhotoFrame = styled.div`
  border: 2px solid #7592C6;
  box-shadow: 1px 1px 3px rgba(0,0,0,0.3);
  border-radius: 2px;
  overflow: hidden;
  width: 110px;
  height: 120px;
`;
const Photo = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
const StatusBox = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  background: #F0F8E8;
  border: 1px solid #6AAB26;
  border-radius: 8px;
  padding: 2px 6px;
`;
const StatusDot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4CAF50;
  animation: ${pulse} 2s infinite;
`;
const StatusLabel = styled.span`
  font-size: 9px;
  color: #2E7D22;
`;
const InfoCol = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;
const NameRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 8px;
`;
const Name = styled.h2`
  font-family: Tahoma, sans-serif;
  font-size: 18px;
  font-weight: bold;
  color: #003399;
  margin: 0;
`;
const TitleRow = styled.div`
  font-size: 11px;
  color: #585858;
  font-style: italic;
`;
const Divider = styled.hr`
  border: none;
  border-top: 1px solid #ACA899;
  margin: 4px 0;
`;
const Bio = styled.p`
  font-size: 11px;
  color: #333;
  line-height: 1.5;
  margin: 0;
`;
const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px 10px;
  background: #F4F2EA;
  border: 1px solid #D4D0C8;
  border-radius: 2px;
  padding: 6px 8px;
`;
const MetaRow = styled.div`
  display: flex;
  gap: 5px;
  align-items: baseline;
`;
const MetaKey = styled.span`
  font-size: 10px;
  color: #666;
  white-space: nowrap;
  flex-shrink: 0;
`;
const MetaVal = styled.span`
  font-size: 10px;
  color: #000;
  a { color: #003399; text-decoration: underline; }
`;
const BtnRow = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 4px;
`;
const XPButton = styled.a`
  display: inline-block;
  padding: 3px 10px;
  font-family: Tahoma, sans-serif;
  font-size: 11px;
  text-decoration: none;
  cursor: pointer;
  border-radius: 3px;
  border: 1px solid;
  color: ${p => p.primary ? '#fff' : '#000'};
  background: ${p => p.primary
    ? 'linear-gradient(to bottom, #4A90D9, #2060C0)'
    : 'linear-gradient(to bottom, #FAFAFA, #E0DDD4)'};
  border-color: ${p => p.primary ? '#1A56A8' : '#7F7F7F'};
  box-shadow: ${p => p.primary
    ? 'inset 0 1px 0 rgba(255,255,255,0.3)'
    : 'inset 0 1px 0 #fff, inset 0 -1px 0 #ACA899'};
  &:hover {
    filter: brightness(1.1);
  }
  &:active {
    box-shadow: inset 1px 1px 2px rgba(0,0,0,0.3);
    transform: translateY(1px);
  }
`;
const SectionBar = styled.div`
  background: linear-gradient(to right, #2060C0, #4A90D9);
  color: #fff;
  font-weight: bold;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 2px 2px 0 0;
  margin-bottom: 0;
`;
const QuickInfo = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: #fff;
  border: 1px solid #ACA899;
  border-top: none;
  margin-bottom: 10px;
`;
const QuickItem = styled.div`
  text-align: center;
  padding: 10px 4px;
  border-right: 1px solid #D4D0C8;
  &:last-child { border-right: none; }
`;
const QuickNum = styled.div`
  font-size: 22px;
  font-weight: bold;
  color: #003399;
  font-family: Tahoma, sans-serif;
`;
const QuickLabel = styled.div`
  font-size: 9px;
  color: #666;
  margin-top: 2px;
`;
const StatusBar = styled.div`
  height: 20px;
  background: #ECE9D8;
  border-top: 1px solid #ACA899;
  display: flex;
  flex-shrink: 0;
`;
const StatusBarItem = styled.div`
  flex: 1;
  padding: 2px 6px;
  font-size: 10px;
  color: #000;
  border-right: 1px solid #ACA899;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  &:last-child { border-right: none; }
`;
