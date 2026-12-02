import { useState } from "react";

function About({onBack}) {
  return(
    <div>
      <h1>About The People Behind This</h1>

      <h2>Hello, I'am nairar069!</h2>
      <p>I'm currently made this website because I really want to approach different style on making website, and I want to start with mix media artstyle and gothics </p>

      <h3>Why Phantom of the Opera?</h3>
      <p>why do I choose those theme its mainly because their celebrating 40 years in this 2026 (which is right now), and I'm proud to declared that I'm in to musical especially phantom of the opera!

      Ohh yeahh I also realize, i used this project to shipped to event called Phantom from Hack Club! 
      </p>

      <h3>What Tech Stack Do I use?</h3>
      <p></p>

      <h3>Networks</h3>
      <p>GitHub: </p>
      <p>Email: </p>
      <p>Instagram: </p>
      <p>Slack: </p>
      <p>Discord: </p>

      <p>--nairar069</p>
      
      <button
      onClick={onBack}
      >Back to Menu</button>
    </div>
  )
}

export default About