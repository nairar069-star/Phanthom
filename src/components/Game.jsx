import { useState } from 'react'

function Game({ onBack }) {
  return(
    <div>
      <h1>Game</h1>
      <button
      onClick={onBack}
      >
        Back to Menu
      </button>
    </div>
  )
}

export default Game