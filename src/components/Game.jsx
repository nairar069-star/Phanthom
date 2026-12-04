import { useState } from 'react'
import Loader from '../hooks/Loader'

function Game({ onBack }) {
  const [loading, setLoading] = useState(true)

  return (
    <div className='m-0 p-0 overflow-hidden'>
      {loading && <Loader onDone={() => setLoading(false)} />}

      <section className='min-h-screen relative overflow-hidden flex flex-col items-center justify-center gap-4'>
          <h1 className='font-playfair text-6xl italic'>Prologue</h1>  
      </section>

      <section>
        <div>
        <img src='opera.jpg'
        className='grayscale'
        ></img>
        </div>

        <div className='letter'>

        </div>
      </section>

      <section>
        <h1>The Auction</h1>
      </section>
      <button onClick={onBack}>
        Back to Menu
      </button>
    </div>
  )
}

export default Game