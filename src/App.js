import React, { useState } from 'react';

import WinXP from 'WinXP';
import BootScreen from './BootScreen';
import LoginScreen from './LoginScreen';
import TransitionScreen from './TransitionScreen';

// phase: 'boot' | 'login' | 'desktop' | 'logoff' | 'shutdown' | 'restart'
const App = () => {
  const [phase, setPhase] = useState('boot');

  const handleTransitionComplete = () => {
    if (phase === 'logoff') {
      setPhase('login');
    } else if (phase === 'restart' || phase === 'shutdown') {
      setPhase('boot');
    }
  };

  return (
    <>
      {phase === 'boot' && (
        <BootScreen onComplete={() => setPhase('login')} />
      )}
      {phase === 'login' && (
        <LoginScreen 
          onComplete={() => setPhase('desktop')} 
          onTurnOff={() => setPhase('shutdown')} 
        />
      )}
      {phase === 'desktop' && (
        <WinXP onPowerAction={(action) => setPhase(action)} />
      )}
      {(phase === 'logoff' || phase === 'restart' || phase === 'shutdown') && (
        <TransitionScreen action={phase} onComplete={handleTransitionComplete} />
      )}
    </>
  );
};

export default App;
