import React from 'react';
import styled from 'styled-components';

const certs = [
  {
    icon: '👁',
    title: 'Introduction to Computer Vision',
    issuer: 'Infosys Springboard',
    year: '2024',
    skills: ['OpenCV', 'Image Processing', 'Deep Learning Basics'],
  },
  {
    icon: '🧠',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Infosys Springboard',
    year: '2024',
    skills: ['Machine Learning', 'Neural Networks', 'AI Fundamentals'],
  },
  {
    icon: '🐍',
    title: 'Python Programming',
    issuer: 'Codexia Infotech',
    year: '2023',
    skills: ['OOP', 'Data Structures', 'File Handling', 'Modules'],
  },
];

export default function Certifications() {
  return (
    <Container>
      <Toolbar>
        <ToolbarBtn>File</ToolbarBtn>
        <ToolbarBtn>View</ToolbarBtn>
        <ToolbarBtn>Help</ToolbarBtn>
      </Toolbar>
      <Body>
        <SectionBar>Industry Credentials &amp; Certifications</SectionBar>
        <Intro>
          Verified certifications from recognized industry platforms. All credentials have been
          issued by the respective organizations upon successful course completion.
        </Intro>

        <CertList>
          {certs.map((cert, i) => (
            <CertCard key={i}>
              <CertLeft>
                <CertIcon>{cert.icon}</CertIcon>
              </CertLeft>
              <CertBody>
                <CertTitle>{cert.title}</CertTitle>
                <CertMeta>
                  <MetaItem>🏫 {cert.issuer}</MetaItem>
                  <MetaItem>📅 Issued {cert.year}</MetaItem>
                </CertMeta>
                <TagRow>
                  {cert.skills.map(s => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </TagRow>
              </CertBody>
              <CertRight>
                <VerifiedBadge>✔ Verified</VerifiedBadge>
              </CertRight>
            </CertCard>
          ))}
        </CertList>

        <SectionBar style={{ marginTop: 10 }}>Issuing Organizations</SectionBar>
        <OrgRow>
          <OrgCard>
            <OrgName>Infosys Springboard</OrgName>
            <OrgCount>2 certificates</OrgCount>
          </OrgCard>
          <OrgCard>
            <OrgName>Codexia Infotech</OrgName>
            <OrgCount>1 certificate</OrgCount>
          </OrgCard>
        </OrgRow>
      </Body>
      <StatusBar>
        <StatusBarItem>3 certifications | All verified</StatusBarItem>
      </StatusBar>
    </Container>
  );
}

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
  flex-shrink: 0;
`;
const ToolbarBtn = styled.span`
  padding: 3px 8px;
  cursor: default;
  &:hover { background: #C1D2EE; border: 1px solid #7592C6; padding: 2px 7px; border-radius: 3px; }
`;
const Body = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 10px;
  &::-webkit-scrollbar { width: 16px; }
  &::-webkit-scrollbar-track { background: #F0EFE7; }
  &::-webkit-scrollbar-thumb { background: linear-gradient(to right, #DCD9CC, #EAE8DD); border: 1px solid #7F7F7F; }
`;
const SectionBar = styled.div`
  background: linear-gradient(to right, #2060C0, #4A90D9);
  color: #fff;
  font-weight: bold;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 2px 2px 0 0;
`;
const Intro = styled.p`
  background: #fff;
  border: 1px solid #ACA899;
  border-top: none;
  padding: 8px 10px;
  margin: 0 0 10px;
  color: #333;
  line-height: 1.5;
`;
const CertList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;
const CertCard = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  background: #fff;
  border: 1px solid #ACA899;
  border-radius: 3px;
  padding: 10px;
  box-shadow: inset 0 1px 0 #fff;
  &:hover { border-color: #7592C6; background: #F0F6FF; }
  transition: all 0.1s;
`;
const CertLeft = styled.div`
  flex-shrink: 0;
`;
const CertIcon = styled.div`
  width: 40px;
  height: 40px;
  background: #DFF0FF;
  border: 1px solid #7592C6;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
`;
const CertBody = styled.div`
  flex: 1;
`;
const CertTitle = styled.div`
  font-weight: bold;
  font-size: 12px;
  color: #003399;
  margin-bottom: 3px;
`;
const CertMeta = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 5px;
`;
const MetaItem = styled.span`
  font-size: 10px;
  color: #585858;
`;
const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
`;
const Tag = styled.span`
  font-size: 9px;
  background: #DFF0FF;
  border: 1px solid #7592C6;
  border-radius: 2px;
  padding: 1px 4px;
  color: #003399;
`;
const CertRight = styled.div`
  flex-shrink: 0;
`;
const VerifiedBadge = styled.div`
  background: #4CAF50;
  color: #fff;
  font-size: 9px;
  padding: 3px 8px;
  border-radius: 2px;
  font-weight: bold;
`;
const OrgRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 1px solid #ACA899;
  border-top: none;
  background: #fff;
`;
const OrgCard = styled.div`
  padding: 10px;
  border-right: 1px solid #D4D0C8;
  &:last-child { border-right: none; }
`;
const OrgName = styled.div`
  font-weight: bold;
  color: #003399;
  font-size: 11px;
`;
const OrgCount = styled.div`
  font-size: 10px;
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
`;
