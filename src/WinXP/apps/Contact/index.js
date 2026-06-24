import React, { useState } from 'react';
import styled from 'styled-components';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:harishraghav2k4@gmail.com?subject=${subject}&body=${body}`;
    setStatus('Opening your email client...');
  }

  return (
    <Container>
      <Toolbar>
        <ToolbarBtn>File</ToolbarBtn>
        <ToolbarBtn>Edit</ToolbarBtn>
        <ToolbarBtn>Help</ToolbarBtn>
      </Toolbar>
      <Body>
        <Row>
          {/* Left: Contact Info */}
          <InfoPane>
            <SectionBar>Contact Information</SectionBar>
            <InfoBox>
              <InfoItem>
                <InfoIcon>📧</InfoIcon>
                <div>
                  <InfoLabel>Email</InfoLabel>
                  <InfoValue><a href="mailto:harishraghav2k4@gmail.com">harishraghav2k4@gmail.com</a></InfoValue>
                </div>
              </InfoItem>
              <InfoDivider />
              <InfoItem>
                <InfoIcon>📞</InfoIcon>
                <div>
                  <InfoLabel>Phone</InfoLabel>
                  <InfoValue>+91-9791041772</InfoValue>
                </div>
              </InfoItem>
              <InfoDivider />
              <InfoItem>
                <InfoIcon>📍</InfoIcon>
                <div>
                  <InfoLabel>Location</InfoLabel>
                  <InfoValue>Chennai, India</InfoValue>
                </div>
              </InfoItem>
              <InfoDivider />
              <InfoItem>
                <InfoIcon>💼</InfoIcon>
                <div>
                  <InfoLabel>Status</InfoLabel>
                  <InfoValue style={{ color: '#2E7D22', fontWeight: 'bold' }}>Open to opportunities</InfoValue>
                </div>
              </InfoItem>
            </InfoBox>
            <SectionBar style={{ marginTop: 8 }}>Links</SectionBar>
            <LinksBox>
              <LinkBtn href="https://github.com" target="_blank" rel="noopener noreferrer">🔗 GitHub Profile</LinkBtn>
              <LinkBtn href="https://linkedin.com" target="_blank" rel="noopener noreferrer">🔗 LinkedIn Profile</LinkBtn>
            </LinksBox>
          </InfoPane>

          {/* Right: Form */}
          <FormPane>
            <SectionBar>Send a Message</SectionBar>
            <FormBox onSubmit={handleSubmit}>
              <FieldRow>
                <FieldLabel htmlFor="cf_name">Full Name:</FieldLabel>
                <FieldInput
                  id="cf_name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </FieldRow>
              <FieldRow>
                <FieldLabel htmlFor="cf_email">Email Address:</FieldLabel>
                <FieldInput
                  id="cf_email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </FieldRow>
              <FieldRow column>
                <FieldLabel htmlFor="cf_message">Message:</FieldLabel>
                <FieldTextarea
                  id="cf_message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe your project or inquiry..."
                  rows={5}
                  required
                />
              </FieldRow>
              <BtnRow>
                <XPButton type="submit" primary>✉ Send Message</XPButton>
                <XPButton type="button" onClick={() => setForm({ name: '', email: '', message: '' })}>
                  Clear
                </XPButton>
              </BtnRow>
              {status && <StatusMsg>{status}</StatusMsg>}
            </FormBox>
          </FormPane>
        </Row>
      </Body>
      <StatusBar>
        <StatusBarItem>harishraghav2k4@gmail.com | +91-9791041772 | Chennai, India</StatusBarItem>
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
const Row = styled.div`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 10px;
  height: 100%;
`;
const InfoPane = styled.div`
  display: flex;
  flex-direction: column;
`;
const FormPane = styled.div`
  display: flex;
  flex-direction: column;
`;
const SectionBar = styled.div`
  background: linear-gradient(to right, #2060C0, #4A90D9);
  color: #fff;
  font-weight: bold;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 2px 2px 0 0;
`;
const InfoBox = styled.div`
  background: #fff;
  border: 1px solid #ACA899;
  border-top: none;
  padding: 8px;
`;
const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 4px 0;
`;
const InfoIcon = styled.div`
  font-size: 14px;
  flex-shrink: 0;
  width: 20px;
`;
const InfoLabel = styled.div`
  font-size: 9px;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;
const InfoValue = styled.div`
  font-size: 11px;
  color: #000;
  a { color: #003399; text-decoration: underline; }
`;
const InfoDivider = styled.hr`
  border: none;
  border-top: 1px solid #F0EFE7;
  margin: 2px 0;
`;
const LinksBox = styled.div`
  background: #fff;
  border: 1px solid #ACA899;
  border-top: none;
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
const LinkBtn = styled.a`
  display: block;
  font-size: 11px;
  color: #003399;
  text-decoration: underline;
  cursor: pointer;
  &:hover { color: #0060cc; }
`;
const FormBox = styled.form`
  background: #fff;
  border: 1px solid #ACA899;
  border-top: none;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;
const FieldRow = styled.div`
  display: ${p => p.column ? 'flex' : 'grid'};
  flex-direction: ${p => p.column ? 'column' : undefined};
  grid-template-columns: ${p => p.column ? undefined : '90px 1fr'};
  align-items: ${p => p.column ? 'flex-start' : 'center'};
  gap: 4px;
`;
const FieldLabel = styled.label`
  font-size: 11px;
  color: #000;
  white-space: nowrap;
`;
const FieldInput = styled.input`
  padding: 3px 4px;
  border: 2px inset #7F7F7F;
  background: #fff;
  font-family: Tahoma, sans-serif;
  font-size: 11px;
  outline: none;
  width: 100%;
  box-sizing: border-box;
  &:focus { border-color: #7592C6; }
`;
const FieldTextarea = styled.textarea`
  padding: 3px 4px;
  border: 2px inset #7F7F7F;
  background: #fff;
  font-family: Tahoma, sans-serif;
  font-size: 11px;
  outline: none;
  resize: vertical;
  width: 100%;
  box-sizing: border-box;
  &:focus { border-color: #7592C6; }
`;
const BtnRow = styled.div`
  display: flex;
  gap: 6px;
`;
const XPButton = styled.button`
  padding: 4px 14px;
  font-family: Tahoma, sans-serif;
  font-size: 11px;
  cursor: pointer;
  border-radius: 3px;
  border: 1px solid;
  color: ${p => p.primary ? '#fff' : '#000'};
  background: ${p => p.primary
    ? 'linear-gradient(to bottom, #4A90D9, #2060C0)'
    : 'linear-gradient(to bottom, #FAFAFA, #E0DDD4)'};
  border-color: ${p => p.primary ? '#1A56A8' : '#7F7F7F'};
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.4);
  &:hover { filter: brightness(1.08); }
  &:active { box-shadow: inset 1px 1px 2px rgba(0,0,0,0.25); transform: translateY(1px); }
`;
const StatusMsg = styled.div`
  font-size: 10px;
  color: #2E7D22;
  background: #F0F8E8;
  border: 1px solid #6AAB26;
  padding: 3px 6px;
  border-radius: 2px;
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
