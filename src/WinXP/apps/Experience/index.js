import React, { useState } from 'react';
import styled from 'styled-components';

const timeline = [
  {
    type: 'work',
    icon: '💼',
    title: 'Python Developer Intern',
    org: 'Developers Arena',
    period: 'Jun 2026 — Present',
    desc: 'Developed Python applications using OOP and modular architecture. Built a Personal Productivity Suite and implemented PostgreSQL backend with SQLAlchemy ORM.',
    badge: 'Active',
    badgeColor: '#4CAF50',
  },
  {
    type: 'edu',
    icon: '🎓',
    title: 'MCA — Master of Computer Applications',
    org: 'Sathyabama Institute of Science & Technology, Chennai',
    period: '2024 — 2026',
    desc: 'Focused on advanced software engineering, database systems, AI/ML, and full-stack web development.',
    badge: 'CGPA: 7.65',
    badgeColor: '#2060C0',
  },
  {
    type: 'edu',
    icon: '🎓',
    title: 'BCA — Bachelor of Computer Applications',
    org: 'Asan Memorial College of Arts & Science, Chennai',
    period: '2021 — 2024',
    desc: 'Foundation in computer science, data structures, algorithms, web technologies, and programming fundamentals.',
    badge: 'CGPA: 8.00',
    badgeColor: '#2060C0',
  },
];

export default function Experience() {
  const [expanded, setExpanded] = useState(null);
  return (
    <Container>
      <Toolbar>
        <ToolbarBtn>File</ToolbarBtn>
        <ToolbarBtn>View</ToolbarBtn>
        <ToolbarBtn>Help</ToolbarBtn>
      </Toolbar>
      <Body>
        <SectionBar>Academic Path &amp; Experience</SectionBar>
        <Panel>
          {timeline.map((item, i) => (
            <TimelineRow key={i}>
              <IconCol>
                <IconBubble>{item.icon}</IconBubble>
                {i < timeline.length - 1 && <ConnectorLine />}
              </IconCol>
              <Card onClick={() => setExpanded(expanded === i ? null : i)} active={expanded === i}>
                <CardTop>
                  <CardLeft>
                    <CardTitle>{item.title}</CardTitle>
                    <CardOrg>{item.org}</CardOrg>
                  </CardLeft>
                  <CardRight>
                    <Period>{item.period}</Period>
                    <Badge color={item.badgeColor}>{item.badge}</Badge>
                  </CardRight>
                </CardTop>
                {expanded === i && (
                  <>
                    <CardDivider />
                    <CardDesc>{item.desc}</CardDesc>
                  </>
                )}
                <ExpandBtn>{expanded === i ? '▲ Collapse' : '▼ Details'}</ExpandBtn>
              </Card>
            </TimelineRow>
          ))}
        </Panel>

        <SectionBar style={{ marginTop: 10 }}>Statistics</SectionBar>
        <StatsRow>
          {[
            { n: '3+', l: 'Years of Study' },
            { n: '5+', l: 'Projects Built' },
            { n: '3',  l: 'Certifications' },
            { n: '∞',  l: 'Lines of Code' },
          ].map(s => (
            <StatBox key={s.l}>
              <StatNum>{s.n}</StatNum>
              <StatLabel>{s.l}</StatLabel>
            </StatBox>
          ))}
        </StatsRow>
      </Body>
      <StatusBar>
        <StatusBarItem>3 entries | Click any card to expand details</StatusBarItem>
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
  border-radius: 3px;
  &:hover { background: #C1D2EE; border: 1px solid #7592C6; padding: 2px 7px; }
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
const Panel = styled.div`
  background: #fff;
  border: 1px solid #ACA899;
  border-top: none;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 0;
`;
const TimelineRow = styled.div`
  display: flex;
  gap: 10px;
  position: relative;
`;
const IconCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
  width: 28px;
`;
const IconBubble = styled.div`
  width: 28px;
  height: 28px;
  border: 2px solid #7592C6;
  border-radius: 50%;
  background: #DFF0FF;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  flex-shrink: 0;
  z-index: 1;
`;
const ConnectorLine = styled.div`
  width: 2px;
  flex: 1;
  background: #C1D2EE;
  margin: 2px 0;
  min-height: 20px;
`;
const Card = styled.div`
  flex: 1;
  border: 1px solid ${p => p.active ? '#7592C6' : '#D4D0C8'};
  border-radius: 3px;
  padding: 7px 10px;
  margin-bottom: 10px;
  background: ${p => p.active ? '#EEF4FF' : '#FAFAF8'};
  cursor: pointer;
  &:hover { border-color: #7592C6; background: #F0F6FF; }
  transition: all 0.1s;
`;
const CardTop = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
  align-items: flex-start;
`;
const CardLeft = styled.div``;
const CardRight = styled.div`
  text-align: right;
  flex-shrink: 0;
`;
const CardTitle = styled.div`
  font-weight: bold;
  font-size: 11px;
  color: #003399;
`;
const CardOrg = styled.div`
  font-size: 10px;
  color: #585858;
  margin-top: 2px;
`;
const Period = styled.div`
  font-size: 10px;
  color: #585858;
  margin-bottom: 3px;
`;
const Badge = styled.div`
  display: inline-block;
  font-size: 9px;
  padding: 1px 5px;
  border-radius: 2px;
  color: #fff;
  background: ${p => p.color};
`;
const CardDivider = styled.hr`
  border: none;
  border-top: 1px solid #D4D0C8;
  margin: 5px 0;
`;
const CardDesc = styled.p`
  font-size: 11px;
  color: #333;
  line-height: 1.5;
  margin: 0 0 3px;
`;
const ExpandBtn = styled.div`
  font-size: 9px;
  color: #7592C6;
  text-align: right;
  margin-top: 3px;
`;
const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid #ACA899;
  border-top: none;
  background: #fff;
`;
const StatBox = styled.div`
  text-align: center;
  padding: 10px 4px;
  border-right: 1px solid #D4D0C8;
  &:last-child { border-right: none; }
`;
const StatNum = styled.div`
  font-size: 22px;
  font-weight: bold;
  color: #003399;
`;
const StatLabel = styled.div`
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
`;
