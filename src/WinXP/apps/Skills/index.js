import React from 'react';
import styled from 'styled-components';

const skills = [
  {
    category: 'Languages',
    icon: '📝',
    items: ['Python', 'JavaScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frameworks & Libraries',
    icon: '⚙️',
    items: ['Flask', 'FastAPI', 'React', 'SQLAlchemy', 'Tkinter'],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    items: ['Git', 'GitHub', 'CI/CD', 'Docker (basics)', 'REST APIs'],
  },
  {
    category: 'AI & Specializations',
    icon: '🤖',
    items: ['Gemini API', 'GPT API', 'Computer Vision', 'Blockchain'],
  },
];

export default function Skills() {
  return (
    <Container>
      <Toolbar>
        <ToolbarBtn>File</ToolbarBtn>
        <ToolbarBtn>View</ToolbarBtn>
        <ToolbarBtn>Help</ToolbarBtn>
      </Toolbar>
      <Body>
        <SectionBar>Competency Network — Tech Stack</SectionBar>
        <Intro>
          A comprehensive overview of languages, frameworks, databases, and tools I use
          to build robust digital solutions.
        </Intro>

        <SkillsGrid>
          {skills.map(cat => (
            <SkillCard key={cat.category}>
              <CardTitle>
                <span>{cat.icon}</span> {cat.category}
              </CardTitle>
              <TagList>
                {cat.items.map(item => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </TagList>
            </SkillCard>
          ))}
        </SkillsGrid>

        <SectionBar style={{ marginTop: 10 }}>Node Map</SectionBar>
        <SvgBox>
          <svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" width="100%">
            <defs>
              <radialGradient id="ngXP" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4A90D9" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#4A90D9" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g stroke="#7592C6" strokeWidth="1" opacity="0.5">
              <line x1="210" y1="90" x2="80" y2="40"><animate attributeName="opacity" dur="3s" repeatCount="indefinite" values="0.2;0.7;0.2" /></line>
              <line x1="210" y1="90" x2="340" y2="40"><animate attributeName="opacity" dur="2.5s" repeatCount="indefinite" values="0.2;0.7;0.2" /></line>
              <line x1="210" y1="90" x2="80" y2="140"><animate attributeName="opacity" dur="4s" repeatCount="indefinite" values="0.2;0.7;0.2" /></line>
              <line x1="210" y1="90" x2="340" y2="140"><animate attributeName="opacity" dur="3.5s" repeatCount="indefinite" values="0.2;0.7;0.2" /></line>
              <line x1="210" y1="90" x2="210" y2="25"><animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="0.2;0.7;0.2" /></line>
              <line x1="210" y1="90" x2="210" y2="160"><animate attributeName="opacity" dur="5s" repeatCount="indefinite" values="0.2;0.7;0.2" /></line>
            </g>
            <circle cx="210" cy="90" fill="#2060C0" r="10">
              <animate attributeName="r" dur="2s" repeatCount="indefinite" values="8;13;8" />
            </circle>
            {[
              { cx: 80,  cy: 40,  label: 'Python' },
              { cx: 340, cy: 40,  label: 'Flask' },
              { cx: 80,  cy: 140, label: 'React' },
              { cx: 340, cy: 140, label: 'PostgreSQL' },
              { cx: 210, cy: 25,  label: 'AI/ML' },
              { cx: 210, cy: 160, label: 'Git' },
            ].map(n => (
              <g key={n.label}>
                <circle cx={n.cx} cy={n.cy} fill="#4A90D9" r="6" />
                <text x={n.cx} y={n.cy + 18} textAnchor="middle" fill="#003399" fontSize="9" fontFamily="Tahoma, sans-serif" fontWeight="bold">
                  {n.label}
                </text>
              </g>
            ))}
          </svg>
        </SvgBox>
      </Body>
      <StatusBar>
        <StatusBarItem>5 skill categories | 22 technologies</StatusBarItem>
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
  padding: 10px;
  &::-webkit-scrollbar { width: 16px; }
  &::-webkit-scrollbar-track { background: #F0EFE7; border-left: 1px solid #ACA899; }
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
  font-size: 11px;
`;
const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
`;
const SkillCard = styled.div`
  background: #fff;
  border: 1px solid #ACA899;
  border-radius: 3px;
  padding: 8px;
  box-shadow: inset 0 1px 0 #fff;
`;
const CardTitle = styled.div`
  font-weight: bold;
  color: #003399;
  font-size: 11px;
  padding-bottom: 5px;
  border-bottom: 1px solid #D4D0C8;
  margin-bottom: 6px;
`;
const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`;
const Tag = styled.span`
  font-size: 10px;
  background: #DFF0FF;
  border: 1px solid #7592C6;
  border-radius: 2px;
  padding: 1px 5px;
  color: #003399;
`;
const SvgBox = styled.div`
  background: #fff;
  border: 1px solid #ACA899;
  border-top: none;
  padding: 8px;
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
  &:last-child { border-right: none; }
`;
