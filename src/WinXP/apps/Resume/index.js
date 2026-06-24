import React from 'react';
import styled from 'styled-components';
import disk from 'assets/windowsIcons/334(48x48).png';
import computer from 'assets/windowsIcons/676(16x16).png';

export default function Resume() {
  return (
    <Container>
      <MenuBar>
        <MenuLabel>File</MenuLabel>
        <MenuLabel>Edit</MenuLabel>
        <MenuLabel>View</MenuLabel>
        <MenuLabel>Help</MenuLabel>
      </MenuBar>
      
      <Toolbar>
        <ToolbarButton
          href="/resume.pdf"
          download="Harish_Raghavender_Resume.pdf"
          onClick={e => e.stopPropagation()}
        >
          <img src={disk} alt="save" className="toolbar-icon" />
          <span>Save a Copy</span>
        </ToolbarButton>
      </Toolbar>

      <IframeWrapper>
        <StyledIframe
          src="/resume.pdf"
          title="Harish Raghavender Resume"
          frameBorder="0"
        />
      </IframeWrapper>

      <StatusBar>
        <StatusSection style={{ flex: 1 }}>Done</StatusSection>
        <StatusSection style={{ width: 140, display: 'flex', alignItems: 'center', gap: 4 }}>
          <img src={computer} alt="computer" style={{ width: 14, height: 14 }} />
          <span>My Computer</span>
        </StatusSection>
      </StatusBar>
    </Container>
  );
}

const Container = styled.div`
  height: 100%;
  background: #ECE9D8;
  display: flex;
  flex-direction: column;
  font-family: Tahoma, sans-serif;
  font-size: 11px;
  color: #000;
  overflow: hidden;
`;

const MenuBar = styled.div`
  background: #ECE9D8;
  border-bottom: 1px solid #ACA899;
  height: 20px;
  display: flex;
  align-items: center;
  padding: 1px 4px;
`;

const MenuLabel = styled.span`
  padding: 2px 7px;
  cursor: default;
  border: 1px solid transparent;
  border-radius: 3px;

  &:hover {
    background: #316AC5;
    color: #FFF;
    border: 1px solid #316AC5;
  }
`;

const Toolbar = styled.div`
  background: #ECE9D8;
  border-bottom: 1px solid #ACA899;
  height: 36px;
  display: flex;
  align-items: center;
  padding: 2px 6px;
  box-shadow: inset 0 -1px 1px rgba(255, 255, 255, 0.5);
`;

const ToolbarButton = styled.a`
  display: flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 2px 8px;
  border: 1px solid transparent;
  border-radius: 3px;
  color: #000;
  text-decoration: none;
  cursor: default;
  box-sizing: border-box;

  .toolbar-icon {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }

  &:hover {
    border: 1px solid rgba(0, 0, 0, 0.1);
    box-shadow: inset 0 -1px 1px rgba(0, 0, 0, 0.1);
    background-color: #E5F3FF;
  }

  &:active {
    border: 1px solid rgb(185, 185, 185);
    background-color: #dedede;
    box-shadow: inset 0 -1px 1px rgba(255, 255, 255, 0.7);
    
    span, .toolbar-icon {
      transform: translate(1px, 1px);
    }
  }
`;

const IframeWrapper = styled.div`
  flex: 1;
  border-top: 1px solid #716F64;
  border-bottom: 1px solid #716F64;
  background: #FFF;
  position: relative;
  overflow: hidden;
`;

const StyledIframe = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
`;

const StatusBar = styled.div`
  height: 20px;
  background: #ECE9D8;
  display: flex;
  align-items: center;
  border-top: 1px solid #ACA899;
`;

const StatusSection = styled.div`
  height: 100%;
  padding: 3px 6px;
  font-size: 11px;
  border-right: 1px solid #ACA899;
  display: flex;
  align-items: center;
  
  &:last-child {
    border-right: none;
  }
`;
