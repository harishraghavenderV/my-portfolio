import React, { useState } from 'react';
import styled from 'styled-components';

const projects = [
  {
    id: 'trenzia',
    icon: '🛒',
    title: 'Trenzia: AI-Powered E-Commerce Platform',
    desc: 'Full-stack e-commerce platform using Flask, SQLAlchemy, and PostgreSQL. Integrated Google Gemini API for AI chatbot and personalized recommendations. Implemented AR/3D product visualization and real-time AJAX-powered cart.',
    stack: ['Flask', 'SQLAlchemy', 'PostgreSQL', 'Gemini API', 'JavaScript'],
    status: 'Deployed',
  },
  {
    id: 'blockchain',
    icon: '🔗',
    title: 'Digital Certificate Validation Using Blockchain',
    desc: 'Certificate verification system using Python and Tkinter. Implemented hash-based validation to ensure document authenticity and prevent tampering using blockchain concepts.',
    stack: ['Python', 'Tkinter', 'Blockchain', 'SHA-256'],
    status: 'Completed',
  },
  {
    id: 'jarvis',
    icon: '🎙️',
    title: 'Personal Assistant (J.A.R.V.I.S)',
    desc: 'Voice-controlled personal assistant in Python to automate desktop tasks, web browsing, and GPT-powered interactions. Supports natural language commands, system automation, and real-time information lookup.',
    stack: ['Python', 'SpeechRecognition', 'GPT API', 'Automation', 'pyttsx3'],
    status: 'Active',
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <Container>
      <Toolbar>
        <ToolbarBtn>File</ToolbarBtn>
        <ToolbarBtn>View</ToolbarBtn>
        <ToolbarBtn>Help</ToolbarBtn>
      </Toolbar>
      <Main>
        <Sidebar>
          <SidebarLabel>Projects</SidebarLabel>
          {projects.map((p, i) => (
            <SidebarItem
              key={p.id}
              active={selected === i}
              onClick={() => setSelected(i)}
            >
              <span>{p.icon}</span> {p.title.split(':')[0].trim()}
            </SidebarItem>
          ))}
          <SidebarDivider />
          <SidebarNote>Double-click to open</SidebarNote>
        </Sidebar>
        <DetailPane>
          {selected === null ? (
            <Placeholder>
              <PlaceholderIcon>📁</PlaceholderIcon>
              <PlaceholderText>Select a project from the list to view details.</PlaceholderText>
            </Placeholder>
          ) : (
            <Detail>
              <DetailHeader>
                <DetailIcon>{projects[selected].icon}</DetailIcon>
                <div>
                  <DetailTitle>{projects[selected].title}</DetailTitle>
                  <StatusBadge>{projects[selected].status}</StatusBadge>
                </div>
              </DetailHeader>
              <Divider />
              <DetailSection>Description</DetailSection>
              <DetailDesc>{projects[selected].desc}</DetailDesc>
              <DetailSection>Tech Stack</DetailSection>
              <TagRow>
                {projects[selected].stack.map(s => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </TagRow>
              <BtnRow>
                <XPButton>🔗 View Source</XPButton>
                <XPButton>▶ Run Project</XPButton>
              </BtnRow>
            </Detail>
          )}
        </DetailPane>
      </Main>
      <StatusBar>
        <StatusBarItem>{projects.length} projects | {selected !== null ? projects[selected].title.split(':')[0] : 'No selection'}</StatusBarItem>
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
const Main = styled.div`
  flex: 1;
  display: flex;
  overflow: hidden;
`;
const Sidebar = styled.div`
  width: 160px;
  flex-shrink: 0;
  background: #fff;
  border-right: 1px solid #ACA899;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
`;
const SidebarLabel = styled.div`
  background: linear-gradient(to right, #2060C0, #4A90D9);
  color: #fff;
  font-weight: bold;
  padding: 4px 8px;
  font-size: 11px;
`;
const SidebarItem = styled.div`
  padding: 5px 8px;
  cursor: pointer;
  background: ${p => p.active ? '#2060C0' : 'transparent'};
  color: ${p => p.active ? '#fff' : '#000'};
  border-bottom: 1px solid #F0EFE7;
  display: flex;
  gap: 5px;
  align-items: center;
  font-size: 11px;
  &:hover { background: ${p => p.active ? '#2060C0' : '#DFF0FF'}; }
`;
const SidebarDivider = styled.hr`
  border: none;
  border-top: 1px solid #D4D0C8;
  margin: 4px 0;
`;
const SidebarNote = styled.div`
  font-size: 9px;
  color: #999;
  padding: 4px 8px;
  font-style: italic;
`;
const DetailPane = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  background: #FAFAF8;
  &::-webkit-scrollbar { width: 16px; }
  &::-webkit-scrollbar-track { background: #F0EFE7; }
  &::-webkit-scrollbar-thumb { background: linear-gradient(to right, #DCD9CC, #EAE8DD); border: 1px solid #7F7F7F; }
`;
const Placeholder = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #999;
`;
const PlaceholderIcon = styled.div`
  font-size: 48px;
  opacity: 0.5;
`;
const PlaceholderText = styled.div`
  font-size: 11px;
`;
const Detail = styled.div``;
const DetailHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
`;
const DetailIcon = styled.div`
  font-size: 32px;
`;
const DetailTitle = styled.div`
  font-size: 13px;
  font-weight: bold;
  color: #003399;
`;
const StatusBadge = styled.div`
  display: inline-block;
  margin-top: 3px;
  font-size: 9px;
  background: #4CAF50;
  color: #fff;
  padding: 1px 6px;
  border-radius: 2px;
`;
const Divider = styled.hr`
  border: none;
  border-top: 1px solid #D4D0C8;
  margin: 8px 0;
`;
const DetailSection = styled.div`
  font-weight: bold;
  color: #2060C0;
  font-size: 11px;
  margin: 8px 0 4px;
  border-bottom: 1px solid #D4D0C8;
  padding-bottom: 2px;
`;
const DetailDesc = styled.p`
  font-size: 11px;
  color: #333;
  line-height: 1.6;
  margin: 0 0 6px;
`;
const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 10px;
`;
const Tag = styled.span`
  font-size: 10px;
  background: #DFF0FF;
  border: 1px solid #7592C6;
  border-radius: 2px;
  padding: 1px 5px;
  color: #003399;
`;
const BtnRow = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 6px;
`;
const XPButton = styled.button`
  padding: 3px 12px;
  font-family: Tahoma, sans-serif;
  font-size: 11px;
  cursor: pointer;
  border-radius: 3px;
  border: 1px solid #7F7F7F;
  background: linear-gradient(to bottom, #FAFAFA, #E0DDD4);
  box-shadow: inset 0 1px 0 #fff, inset 0 -1px 0 #ACA899;
  &:hover { background: linear-gradient(to bottom, #ECF4FF, #C1D2EE); border-color: #7592C6; }
  &:active { box-shadow: inset 1px 1px 2px rgba(0,0,0,0.2); transform: translateY(1px); }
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
  border-right: 1px solid #ACA899;
  &:last-child { border-right: none; }
`;
