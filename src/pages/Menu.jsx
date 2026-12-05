import {useState} from 'react'

function Menu({onStart, onSettings, onAbout, onWhatIs}) {
  return(
    <div className='min-h-screen flex items-center justify-center'>
      <div className='flex flex-col items-center gap-4'>

        <h1 className='text-4xl py-3 mb-6 font-cinzel-decorative
        decoration:italic
        '
        >Phantom of the Opera</h1>

        <button 
        onClick={onStart}
        className='
        w-64 py-3 border border-primary-foreground rounded hover:bg-primary-foreground hover:text-primary transition font-cormorant cursor-pointer hover-scale-105
        '>Start the Duet</button>

        <button 
        onClick={onSettings}
        className='
        w-64 py-3 border border-primary-foreground rounded hover:bg-primary-foreground hover:text-primary transition font-cormorant cursor-pointer hover-scale-105
        '>Settings</button>

        <button 
        onClick={onAbout}
        className='
        w-64 py-3 border border-primary-foreground rounded hover:bg-primary-foreground hover:text-primary transition font-cormorant cursor-pointer hover-scale-105
        '>About</button>

        <p className='text-xl font-playfair'>
          What is the <button className='italic cursor-pointer' onClick={onWhatIs}>Phantom of the Opera?</button>
        </p>
      </div>
    </div>
  )
}

export default Menu