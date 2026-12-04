import { useState } from "react";

function About({onBack}) {
  return(
    <div className="m-0 p-0 overflow-x-hidden">
      <h1 className="text-5xl m-20 text-center font-eb-garamond">About The People Behind This</h1>

      <div className="relative">
      <h2 className=" absolute text-4xl left-20 text-right font-eb-garamond">Hello, I'am nairar069!</h2>
      <p className="absolute top-15 left-20 text-xl w-240 text-justify font-eb-garamond">I'm currently made this website because I really want to approach different style on making website, and I want to start with mix media artstyle and gothics </p>
      </div>

      <h2 className="absolute text-4xl top-95 left-20 text-right font-eb-garamond">Why Phantom of the Opera?</h2>
      <p className="absolute top-110 left-20 text-xl w-240 text-justify font-eb-garamond">why do I choose those theme its mainly because their celebrating 40 years in this 2026 (which is right now), and I'm proud to declared that I'm in to musical especially phantom of the opera!
      Ohh yeahh I also realize, i used this project to shipped to event called Phantom from Hack Club! 
      </p>
      <h1 className="absolute text-4xl font-eb-garamond left-20 w-150 top-140">What Tech Stack Do I use?</h1>

      <h1 className="absolute text-4xl font-eb-garamond left-20 w-150 top-160">Networks</h1>

      <div className="relative m-100 p-0 left-20 top-30">

      <p>GitHub: </p>
      <p>Email: </p>
      <p>Instagram: </p>
      <p>Slack: </p>
      <p>Discord: </p>

      <p>--nairar069</p>
      </div>
      <button
      onClick={onBack}
      >Back to Menu</button>
    </div>
  )
}

export default About