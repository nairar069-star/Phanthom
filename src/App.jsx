import { useState } from 'react'
import Menu from './pages/Menu'
import Game from './components/Game'
import Settings from './pages/Settings'
import About from './pages/About'
import WhatIs from './pages/WhatIs'


function App() {
  const [screen, setScreen] = useState('menu')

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
