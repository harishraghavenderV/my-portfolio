import AboutMe from './AboutMe';
import Skills from './Skills';
import Experience from './Experience';
import Projects from './Projects';
import Certifications from './Certifications';
import Contact from './Contact';
import Resume from './Resume';
import Minesweeper from './Minesweeper';
import ErrorBox from './ErrorBox';
import Winamp from './Winamp';

import mine from 'assets/minesweeper/mine-icon.png';
import error from 'assets/windowsIcons/897(16x16).png';
import winamp from 'assets/windowsIcons/winamp.png';
import notepad from 'assets/windowsIcons/327(16x16).png';
import notepadLarge from 'assets/windowsIcons/327(32x32).png';
import computer from 'assets/windowsIcons/676(16x16).png';
import computerLarge from 'assets/windowsIcons/676(32x32).png';
import ie from 'assets/windowsIcons/ie.png';
import iePaper from 'assets/windowsIcons/ie-paper.png';
import paint from 'assets/windowsIcons/680(16x16).png';
import paintLarge from 'assets/windowsIcons/680(32x32).png';
import outlook from 'assets/windowsIcons/887(16x16).png';

// Use existing XP icons as stand-ins for portfolio apps
const aboutIcon = computerLarge;
const aboutIconSm = computer;
const skillsIcon = notepadLarge;
const skillsIconSm = notepad;
const expIcon = paintLarge;
const expIconSm = paint;
const projIcon = ie;
const projIconSm = iePaper;
const certIcon = outlook;
const certIconSm = outlook;
const contactIcon = notepadLarge;
const contactIconSm = notepad;
const resumeIcon = computerLarge;
const resumeIconSm = computer;

const gen = () => {
  let id = -1;
  return () => {
    id += 1;
    return id;
  };
};
const genId = gen();
const genIndex = gen();

export const defaultAppState = [
  {
    component: AboutMe,
    header: {
      title: 'About Me — Harish Raghavender',
      icon: aboutIconSm,
    },
    defaultSize: {
      width: 680,
      height: 480,
    },
    defaultOffset: {
      x: 150,
      y: 20,
    },
    resizable: true,
    minimized: false,
    maximized: window.innerWidth < 800,
    id: genId(),
    zIndex: genIndex(),
  },
  {
    component: Projects,
    header: {
      title: 'Projects — Selected Repositories',
      icon: projIconSm,
    },
    defaultSize: {
      width: 700,
      height: 500,
    },
    defaultOffset: {
      x: 200,
      y: 60,
    },
    resizable: true,
    minimized: true,
    maximized: window.innerWidth < 800,
    id: genId(),
    zIndex: genIndex(),
  },
];

export const defaultIconState = [
  {
    id: 0,
    icon: aboutIcon,
    title: 'About Me',
    component: AboutMe,
    isFocus: false,
  },
  {
    id: 1,
    icon: skillsIcon,
    title: 'Skills.exe',
    component: Skills,
    isFocus: false,
  },
  {
    id: 2,
    icon: expIcon,
    title: 'Experience',
    component: Experience,
    isFocus: false,
  },
  {
    id: 3,
    icon: projIcon,
    title: 'Projects',
    component: Projects,
    isFocus: false,
  },
  {
    id: 4,
    icon: certIcon,
    title: 'Certifications',
    component: Certifications,
    isFocus: false,
  },
  {
    id: 5,
    icon: contactIcon,
    title: 'Contact',
    component: Contact,
    isFocus: false,
  },
  {
    id: 6,
    icon: resumeIcon,
    title: 'Resume.pdf',
    component: Resume,
    isFocus: false,
  },
  {
    id: 7,
    icon: mine,
    title: 'Minesweeper',
    component: Minesweeper,
    isFocus: false,
  },
  {
    id: 8,
    icon: winamp,
    title: 'Winamp',
    component: Winamp,
    isFocus: false,
  },
];

export const appSettings = {
  'About Me': {
    header: {
      icon: aboutIconSm,
      title: 'About Me — Harish Raghavender',
    },
    component: AboutMe,
    defaultSize: { width: 680, height: 480 },
    defaultOffset: { x: 60, y: 20 },
    resizable: true,
    minimized: false,
    maximized: window.innerWidth < 800,
    multiInstance: false,
  },
  Skills: {
    header: {
      icon: skillsIconSm,
      title: 'Skills — Competency Network',
    },
    component: Skills,
    defaultSize: { width: 680, height: 500 },
    defaultOffset: { x: 100, y: 30 },
    resizable: true,
    minimized: false,
    maximized: window.innerWidth < 800,
    multiInstance: false,
  },
  Experience: {
    header: {
      icon: expIconSm,
      title: 'Experience — Academic Path & Career',
    },
    component: Experience,
    defaultSize: { width: 680, height: 500 },
    defaultOffset: { x: 120, y: 40 },
    resizable: true,
    minimized: false,
    maximized: window.innerWidth < 800,
    multiInstance: false,
  },
  Projects: {
    header: {
      icon: projIconSm,
      title: 'Projects — Selected Repositories',
    },
    component: Projects,
    defaultSize: { width: 700, height: 500 },
    defaultOffset: { x: 140, y: 50 },
    resizable: true,
    minimized: false,
    maximized: window.innerWidth < 800,
    multiInstance: false,
  },
  Certifications: {
    header: {
      icon: certIconSm,
      title: 'Certifications — Industry Credentials',
    },
    component: Certifications,
    defaultSize: { width: 600, height: 480 },
    defaultOffset: { x: 160, y: 60 },
    resizable: true,
    minimized: false,
    maximized: window.innerWidth < 800,
    multiInstance: false,
  },
  Contact: {
    header: {
      icon: contactIconSm,
      title: 'Contact — Initialize Connection',
    },
    component: Contact,
    defaultSize: { width: 680, height: 480 },
    defaultOffset: { x: 180, y: 70 },
    resizable: true,
    minimized: false,
    maximized: window.innerWidth < 800,
    multiInstance: false,
  },
  Resume: {
    header: {
      icon: resumeIconSm,
      title: 'Resume.pdf — Harish Raghavender',
    },
    component: Resume,
    defaultSize: { width: 700, height: 540 },
    defaultOffset: { x: 200, y: 30 },
    resizable: true,
    minimized: false,
    maximized: window.innerWidth < 800,
    multiInstance: false,
  },
  Minesweeper: {
    header: {
      icon: mine,
      title: 'Minesweeper',
    },
    component: Minesweeper,
    defaultSize: { width: 0, height: 0 },
    defaultOffset: { x: 190, y: 180 },
    resizable: false,
    minimized: false,
    maximized: false,
    multiInstance: true,
  },
  Error: {
    header: {
      icon: error,
      title: 'C:\\',
      buttons: ['close'],
      noFooterWindow: true,
    },
    component: ErrorBox,
    defaultSize: { width: 380, height: 0 },
    defaultOffset: {
      x: window.innerWidth / 2 - 190,
      y: window.innerHeight / 2 - 60,
    },
    resizable: false,
    minimized: false,
    maximized: false,
    multiInstance: true,
  },
  Winamp: {
    header: {
      icon: winamp,
      title: 'Winamp',
      invisible: true,
    },
    component: Winamp,
    defaultSize: { width: 0, height: 0 },
    defaultOffset: { x: 0, y: 0 },
    resizable: false,
    minimized: false,
    maximized: false,
    multiInstance: false,
  },
};

export { AboutMe, Skills, Experience, Projects, Certifications, Contact, Resume, Minesweeper, ErrorBox, Winamp };
