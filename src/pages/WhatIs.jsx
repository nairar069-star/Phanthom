import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';



gsap.registerPlugin(ScrollTrigger);

function WhatIs({ onBack, onDone }) {

  useEffect(() => {
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);

  const tick = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const cards = document.querySelectorAll(".card");
  const totalCards = cards.length;

  const slideSegment = 3;
  const segmentSize = 1 / (totalCards + 1 + slideSegment);

  const slideSpan = segmentSize * slideSegment

  const cardYOffset = -4;
  const cardScaleStep = 0.035;
  const cardEnterRotation = 50;
  const isMobile = window.matchMedia("(max-width: 1000px)").matches;
  const cardEnterX = isMobile ? 250 : 800;

  function getEnterDirection(i) {
    return i % 2 === 0 ? -1 : 1;
  }

  function setOffscreen(card, i) {
    const dir = getEnterDirection(i);
    gsap.set(card, {
      xPercent: -50 + cardEnterX * dir,
      yPercent: -50,
      rotation: cardEnterRotation * dir,
      scale: 1,
    });
  }
  cards.forEach((card, i) => setOffscreen(card, i));

  const incard = document.querySelector(".incard");
  gsap.set(incard, { yPercent: 100, opacity: 0})

  const slidecards = document.querySelectorAll(".slidecard");
  const slideDir = (i) => (i % 2 === 0 ? -1 : 1);
  slidecards.forEach((el, i) => {
    gsap.set(el, { xPercent: 100 * slideDir(i), opacity: 0 })   
  })
  const trigger = ScrollTrigger.create({
    trigger: ".spotlight",
    start: "top top",
    end: `+=${window.innerHeight * 2.3 * (totalCards + 1 + slideSegment)}`,
    invalidateOnRefresh: true,
    pin: true,
    pinSpacing: true,
    scrub: 3,

    onUpdate: (self) => {
      const progress = self.progress;

      const slideStart = 4 * segmentSize;
      const slideProgress = gsap.utils.clamp(0, 1, (progress - slideStart) / slideSpan);

      slidecards.forEach((el, i) => {
        const local = gsap.utils.clamp(0, 1, slideProgress * slidecards.length - i);

        const eased = gsap.parseEase("power2.out")(local);
        gsap.set(el, { xPercent: 100 * slideDir(i) * (1 - eased), opacity: eased

        }); 
      });

      const cardsProgress = 
        progress < slideStart
          ? progress
          : progress < slideStart + slideSpan
          ? slideStart
          : progress - slideSpan;
      const activeTransition = Math.min(
        Math.floor(cardsProgress / segmentSize),
        totalCards - 1
      );
      const segProgress = gsap.utils.clamp(
        0,
        1,
        (cardsProgress - activeTransition * segmentSize) / segmentSize
      );

      cards.forEach((card, i) => {
        if (i < activeTransition) {
          const behind = activeTransition - 1 - i;
          const delayed = gsap.utils.clamp(0, 1, (segProgress - 0.3) / 0.7);
          const eased = gsap.parseEase("power2.out")(delayed);
          const currentBehind = behind + eased;

          gsap.set(card, {
            xPercent: -50,
            yPercent: -50 + currentBehind * cardYOffset,
            rotation: 0,
            scale: 1 - currentBehind * cardScaleStep,
          });
        } else if (i === activeTransition) {
          const dir = getEnterDirection(i);
          const eased = gsap.parseEase("power2.out")(segProgress);

          gsap.set(card, {
            xPercent: -50 + cardEnterX * dir * (1 - eased),
            yPercent: -50,
            rotation: cardEnterRotation * dir * (1 - eased),
            scale: 1,
          });
        } else {
          
          setOffscreen(card, i);
        }
      });


      const incardProgress = gsap.utils.clamp(
        0,
        1,
        (cardsProgress - totalCards * segmentSize) / segmentSize
      )
      const incardEased = gsap.parseEase('power2.out')(incardProgress);

      gsap.set(incard, {
        yPercent: 100 * (1 - incardEased),
        opacity: incardEased
      });
    },
  });

  return () => {
    trigger.kill();
    gsap.ticker.remove(tick);
    lenis.destroy();

  };
}, []);

  return (
    <div className="m-0 p-0 overflow-x-hidden">

      <section className="min-h-screen relative overflow-hidden p-8 top-70 flex-col justify-center items-center text-center">
        <h1 className="font-playfair text-5xl">
          WHAT IS THE PHANTOM OF THE OPERA?
        </h1>
        <p className="relative top-8 font-cormorant text-2xl animate-retro-blink">Step Beneath the Opera</p>
      </section>

      <section className="spotlight relative h-screen  overflow-x-clip overflow-y-visible">

        <div className="cards relative w-full h-full perspective-[1200px]">

          <div className="card absolute top-1/2 left-1/2 w-[min(88vm, 400px)] h-[min(75svh, 520px)] rounded-2xl p-5 md:p-6 flex flex-col gap-2 overflow-hidden bg-[#c8ee5a] text-black shadow-2xl" id="card-1">
          
          <h1 className='w-full text-3xl text-left font-bold font-playfair'>01 - The Story</h1>

          <h3 className='w-full text-left text-2xl font-playfair italic'>A tale of love, obsession, and mystery beneath the opera house.</h3>
          
          <p className=' font-playfair w-full text-left'>Beneath the grand palais garnier Opera House liea a story of an extraordinary love.</p>

          <p className='w-70 text-sm md:text-base font-playfair'>
            A mysterious figure known as the Phantom haunts the depths of the Opera House, secretly guiding the young and talented soprano Christine Daaé. As Christine's voice rises to fame, she finds herself caught between the Phantom's haunting devotion and the love of her childhood friend, Raoul. this story began to show a mysterious musical connection that slowly unfolds into a tale of obsession, jealousy, compassion, and tragedy.
          </p>

          </div>

          <div className="card absolute top-1/2 left-1/2 w-[320px] h-[420px] md:w-[100px] md:h-[320px] rounded-2xl p-6 bg-[#ff5592] text-white shadow-2xl" id="card-2">
          
          <h1 className='absolute text-3xl text-right top-8 left-8 font-bold font-playfair'>02 - The Original Story</h1>
          <p className='absolute font-playfair top-20 left-8 text-justify w-120'>
            Written by French journalist and novelist Gaston Leroux, Le Fantôme de l'Opéra first appeared as a serialized story in the French newspaper Le Gaulois between 1909 and 1910, before being published as a novel in 1910.

            Set within the magnificent Palais Garnier in Paris, the novel blends mystery, Gothic horror, romance, and theatrical intrigue.
          </p>

            <img className='z-10 w-30 h-45 absolute rotate-350 right-50 grayscale' src='/gaston.jpe'>
            </img>
            <img className='w-50 h-50 absolute right-10 rounded-2xl' src='/ggaston.jpe'>
            </img>

          </div>

          <div className="card absolute top-1/2 left-1/2 w-[320px] h-[420px] md:w-[100px] md:h-[450px] rounded-2xl p-6 bg-[#6c8cff] text-white shadow-2xl" id="card-3">
          <h1 className='absolute text-3xl font-playfair font-bold top-8 left-8 text-right'>03 - The Music that Haunts Us</h1>

          <p className='absolute top-26 font-playfair right-8 text-justify w-95'>
          In 1986, Gaston Leroux's found a new life on stage through Andrew Lloyd Webber's musical adaptation, The Phantom of the Opera.

          With music by Andrew Lloyd Webber, lyrics by Charles Hart, and additional lyrics by Richard Stilgoe, the production transformed the mysterious beneath the Paris Opera House into a spectracular theatrical experience.
         </p>

         
         <p className='absolute font-playfair text-justify w-95 left-10 top-80'>
           After its West End premiere at Her Majesty's Theatre in London, the musical made its Broadway debut at the Majestic Theatre in New York on January 26, 1988.
         </p>

         <div className='absolute flex flex-row m-0 p-0 top-25 left-10'>
          <img className='w-60 h-50' src='/y_andrew.jpe'>
          </img>

          <img className='w-40 h-50 grayscale' src='/charles.jpe'></img>
         </div>
           
          </div>
            
          <div className="card absolute top-1/2 left-1/2 w-[320px] h-[420px] md:w-[400px] md:h-[345px] rounded-2xl p-6 bg-[#ffb347] text-black shadow-2xl" id="card-4">

            <h1 className='absolute top-8 text-right left-8 font-playfair font-bold text-3xl'>04 - The Characters</h1>

            <div className='absolute rounded-2xl overflow-hidden inset-0'>

              <div className='slidecard absolute text-amber-300 bg-blue-950 inset-0 rounded-2xl p-4 shadow-2xl z-20'>
                <h1 className='font-playfair text-3xl italic'>Christine Daaé</h1>
              </div>

              <div className='slidecard absolute text-amber-300 bg-blue-950 inset-0 rounded-2xl p-4 shadow-2xl z-20'>
                <h1 className='font-playfair text-3xl relative italic text-right'>The Phantom - Erik</h1>
              </div>

              <div className='slidecard absolute text-amber-300 bg-blue-950 inset-0 rounded-2xl p-6 shadow-2xl z-20'>
                <h1 className='font-playfair text-3xl italic'>Raoul de Chagny</h1>
              </div>

              <div className='slidecard absolute text-amber-300 bg-blue-950 inset-0 rounded-2xl p-6 shadow-2xl z-20'>
                <h1 className='relative text-center flex text-3xl justify-center top-20 font-playfair'>Meet Other Characters!</h1>
                <p>nanti ini bakal ke ini ya ada nanti soal character page</p>
              </div>

            </div>

            <img
              src='/ch.png'
              alt='Christine Daaé'
              className='absolute -top-24 right-2 h-[640px] w-auto max-w-none object-contain pointer-events-none z-30'
              />
          </div>

          <div className="card absolute overflow-hidden top-1/2 left-1/2 w-[320px] h-[420px] md:w-[100px] md:h-[410px] rounded-2xl p-6 bg-[#f5f5f5] text-black shadow-2xl" id="card-5">
          <h1 className='absolute font-playfair text-3xl font-bold left-8 top-8 text-right'>05 - Behind the Curtain</h1>
          
          <div className='grid grid-cols-3 h-50 w-200 rounded-2xl shadow-2xl absolute top-40 overflow-hidden bg-amber-50'>
            <img src='/test.avif' className='h-full w-full'></img>
            <img src='/wow2.jpe' className='h-full w-full'></img>
            <img src='/wow3.jpe' className='h-full w-full'></img>
          </div>
          
          <p className='absolute top-18 left-8 font-playfair text-justify w-120'>
            Discover the artistry that brings The Phantom of the Opera to life  from its unforgettable music and elaborate costumes to its breathtaking stage designs and theatrical performances.
          </p>
          <div className="incard inset-0 absolute rounded-2xl p-6 bg-[#9c0a0a] text-black shadow-2xl z-10" id="card-6">
            <h1 className='absolute top-8 lest-8 text-right font-bold font-playfair text-3xl'>Finale - Beyond the Curtain</h1>
            </div>
          </div>
        </div>

        
      </section>

      <section className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="font-eb-garamond text-5xl">Unfortunately, you're at the bottom of this page</h1>
        <button onClick={onBack} className='font-playfair text-2xl m-10'>Done</button>
        <p className='text-sm text-gray-600 flex right-10 left-10 text-center w-250 m-8'>
          This is an unofficial, non-commercial fan-made project created for educational and artistic purposes. All referenced trademarks, characters, musical compositions, and other copyrighted materials belong to their respective owners. This project is not affiliated with, endorsed by, or associated with the official production or its rights holders.
        </p>
      </section>
    </div>
  )
}

export default WhatIs
