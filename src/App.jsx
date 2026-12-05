import { useEffect, useState } from 'react'
import Menu from './pages/Menu'
import Game from './components/Game'
import Settings from './pages/Settings'
import About from './pages/About'
import WhatIs from './pages/WhatIs'

import {ScrollTrigger} from 'gsap/ScrollTrigger'


function App() {
  const [screen, setScreen] = useState('menu')

  useEffect(() => {
    const onFs = () => ScrollTrigger.refresh();
    const go = () => {
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) {
        el.requestFullscreen().catch(() => {});
      }
    };
    document.addEventListener('fullscreenchange', onFs);
    window.addEventListener('pointerdown', go,{ once:true});

    return () => 
      document.removeEventListener('fullscreenchange', onFs);
      window.removeEventListener('pointerdown', go);
  }, []);

  if (screen === 'game' ) {
    return <Game onBack={() => setScreen('menu')}/>
} if (screen === 'settings') {
    return <Settings onBack={() => setScreen('menu')}/>
} if (screen === 'about') {
  return <About onBack={() => setScreen('menu')}/>
} if (screen === 'whatis') {
  return <WhatIs onBack={() => setScreen('menu')}/>
}
  return (
  <>
    <Menu
      onStart={() => setScreen('game')}
      onSettings={() => setScreen('settings')}
      onAbout={() => setScreen('about')}
      onWhatIs={() => setScreen('whatis')}
    />
  </>
)
}


export default App
