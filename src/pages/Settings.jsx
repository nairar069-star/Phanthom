import {useState} from 'react'

function Settings({ onBack }) {
  return(
    <div>
      <h1>
        Settings
      </h1>
      <button onClick={onBack}>Back to Menu</button>
    </div>
  )
}

export default Settings