import { useState } from "react";
import { useEffect } from 'react';
import gasp from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';



function WhatIs({ onBack }) {
  return (
    <div className="m-0 p-0">
      <section className="min-h-screen relative overflow-hidden p-8 flex justify-center items-center text-center">
        <h1 className="font-eb-garamond text-4xl">
          WHAT IS THE PHANTOM OF THE OPERA?
        </h1>
      </section>

      <section className="min-h-screen relative overflow-hidden">
        <div className="cards perspective-[1200px]">
          <div className="card" id="card-1"><h3>Card 1</h3></div>
          <div className="card" id="card-2"><h3>Card 2</h3></div>
          <div className="card" id="card-3"><h3>Card 3</h3></div>
          <div className="card" id="card-4"><h3>Card 4</h3></div>
          <div className="card" id="card-5"><h3>Finale Card</h3></div>
        </div>
      </section>

      <section className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p>Unfortunately, you're at the bottom of this page</p>
        <button onClick={onBack}>Done</button>
      </section>
    </div>
  )


  useEffect(() => {
    
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis ();
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => [
        lenis.raf(time * 1000)
      ]);
      gsap.ticker.lagSmoothing(0);

      const cards = document.querySelectorAll(".card");

      const totalCards = cards.length;
      const transition = totalCards - 1;
      const segmentSize = 1 / transition;

      const cardYOffset = -4;
      const cardScaleStep = 0.035;
      const cardEnterRotation = 50;
      const isMobile = window.matchMedia("(max-width: 1000px)").matches;
      const cardEnterX = isMobile ? 250 : 350; 

      function getEnterDirection(i) {
        return i % 2 == 1 ? 1 : -1;
      }

      cards.forEach((card, i) => {
        if (i == 0) {
          gsap.set(card, {
            yPercent: -50,
            ypercent: -50,
            scale: 1,
            rotation: 0,
          });
        } else {
          const dir = getEnterDirection(i);
          gsap.set(card, {
            xPercent: -50 + cardEnterX * dir,
            yPercent: -50,
            rotation: cardEnterRotation * dir,
            scale: 1,
          });
        }
      })

    return () => {
    }
  }, [])
}

export default WhatIs

