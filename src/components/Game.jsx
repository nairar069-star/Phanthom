import { useState, useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Loader from '../hooks/Loader'
import gsap from "gsap"; 


gsap.registerPlugin(ScrollTrigger);
function Game({ onBack }) {

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const auctionToggler = document.querySelector(".auction-toggler");
    const auctionOverlay = document.querySelector(".auction-overlay");
    const auctionOverlayBg = document.querySelector(".auction-overlay-bg");
    const player = document.querySelector(".player");
    const lots = gsap.utils.toArray('.lot')

    const isMobile = window.matchMedia("(max-width: 1000px)").matches

    gsap.set(player, { yPercent: 300, rotation: 30});
    gsap.set(lots, {yPercent: 325, rotation: 30});

    gsap.set(auctionOverlayBg, { xPercent: -50,yPercent: -25});

    let isLotOpen = false;

    const openTl = gsap.timeline({ paused: true, defaults:{ ease: 'power3.inOut'}})
    const closeTl = gsap.timeline({ paused:true, defaults: {ease: 'power3.inOut'}}) 

    openTl
      .to(
        auctionOverlay, { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", duration: 1}, 0
      )
      .to(auctionOverlayBg, { yPercent: 0, duration: 1}, 0);

     openTl.to([player, ...lots], { yPercent: 0, rotation: -15, duration: 1}, 0.2); 

     openTl.to([player, ...lots], { rotation: 0, duration: 0.5 }, 1.2);

     openTl.to(
      player, {
        yPercent: isMobile ? 200 : 175,
        duration: 1,
        ease: "power2.inOut",
      },
      1.2,
     );

     openTl.to(
      lots,{
        xPercent: isMobile ? 0 : (i) => (i - 1.5) * 110,
        yPercent: isMobile ? (i) => -75 + i * 65 : 5,
        duration: 1,
        ease: "power3.inOut",
        stagger: 0.035,
      },
      1.2
     );

     if (isMobile) {
      closeTl.to(
        lots, {
          xPercent: 0,
          rotation: 0,
          yPercent: 250,
          duration: 1,
          overwrite: 'auto',
        },
        0,
      );
     } else {
      closeTl.to(
        lots, 
        {
          xPercent: 0,
          yPercent: 5,
          rotation: 0,
          duration: 0.65,
        },
        0,
      )


      closeTl.to(lots, {yPercent: 250, duration: 1}, "-=0.35");
     }

     closeTl.to(
      player,
      {
        keyframes: {
          yPercent: isMobile ? [200, 210, 200] : [175, 185, 175],
          rotation: [0, -4, 0],
          easeEach: "power2.inOut"
        },
        duration: 0.35,
      },
      isMobile ? "0.65" : '1',
     );

     closeTl.to([player, ], { yPercent: 300, duration: 0.5}, "1.5");

     closeTl
      .to(
        auctionOverlay,
        {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          duration: 0.75,
        },
        isMobile ? "-=0.5" : "-=0.35"
      )
      .to(auctionOverlayBg, { yPercent: -25, duration: 0.75}, "<");

      const onToggle = () => {
        isLotOpen = !isLotOpen;
        if (isLotOpen) {
          closeTl.pause();
          openTl.invalidate().restart();
        } else {
          openTl.pause();
          closeTl.invalidate().restart()
        }
      };
      auctionToggler.addEventListener('click', onToggle);

      const closeBtn = document.querySelector('.auction-close');
      closeBtn.addEventListener('click', onToggle);

      return () => {
        auctionToggler.removeEventListener('click', onToggle);
        openTl.kill();
        closeTl.kill();
        closeBtn.removeEventListener('click', onToggle)
      }
  }, [])

  useEffect(() => {
    const bg = document.querySelector('.auction-overlay-bg')
    const bubble = document.querySelector('.lot-bubble') 
    const bubbleText = bubble.querySelector('span');
    const lots = gsap.utils.toArray('.lot');

    const defaultColor = getComputedStyle(bg).backgroundColor;

    gsap.set(bubble, { xPercent: -50, yPercent: -50, scale: 0})

    const moveX = gsap.quickTo(bubble, 'x', { duration: 0.4, ease: 'power3'});
    const moveY = gsap.quickTo(bubble, 'y', { duration: 0.4, ease: 'power3'});

    const onMove = (e) => {
      moveX(e.clientX);
      moveY(e.clientY);
    }

    const onEnter = (e) => {
      if (e.pointerType !== 'mouse') return;
      const lot = e.currentTarget;
      bubbleText.textContent = lot.dataset.title;

      gsap.to(bubble, { scale: 1, duration: 0.4, ease: 'back.out(1.7)' })

      gsap.to(bg, { backgroundColor: lot.dataset.color, duration: 0.6, ease: 'power2.out'});
    };

    const onLeave = () => {
      gsap.to(bubble, {scale: 0, duration: 0.3, ease: 'power2.in'});
      gsap.to(bg, { backgroundColor: defaultColor, duration: 0.6, ease: 'power2.out'})
    }
     window.addEventListener('pointermove', onMove);
      lots.forEach((lot) => {
        lot.addEventListener('pointerenter', onEnter);
        lot.addEventListener('pointerleave', onLeave);
      });

      return () => {
        window.removeEventListener('pointermove', onMove);
        lots.forEach((lot) => {
          lot.removeEventListener('pointerenter', onEnter);
          lot.removeEventListener('pointerleave', onLeave)
        }
      )}

  }, [])

  return (
    <div className='m-0 p-0 overflow-hidden border-box'>
      {loading && <Loader onDone={() => setLoading(false)} />}

      <div className='lot-bubble fixed top-0 left-0 z-50 pointer-events-none w-32 h-32 rounded-full bg-white text-black flex items-center justify-center text-center'>
        <span className='font-playfair font-bold text-sm px-3 leading-tight'></span>
      </div>  

      <section className='min-h-screen relative overflow-hidden flex flex-col items-center justify-center gap-4'>
          <h1 className='font-playfair text-6xl italic'>Prologue</h1>  
      </section>

      <section>
        <div>
        <img src='opera.jpg'
        className='grayscale'
        ></img>

        <img>
        </img>

        <img>
        </img>
        </div>

        <div className='letter'>
          
          <p>Scroll to Descend</p>
        </div>
      </section>

      <section className='relative overflow-hidden'>
        <h1 className='font-playfair text-5xl text-amber-300'>The Auction</h1>
        <h2 className='font-playfair text-xl'>Opera Populaire - 1919</h2>
  
        <p className='font-playfair text-2xl'>
          There is auction post production i believe in here, put youre highest bid into it
        </p>

        <div className='auction-toggler cursor-pointer'>
            <p>Go to Auction</p>
          </div>
      </section>

      <section className='relative min-h-screen flex justify-center items-center overflow-hidden z-0'>

      <div className='auction-overlay
      '>
        <button className='auction-close absolute top-6 right-6 z-20 text-white'>
          Close
        </button>
        <div className='auction-overlay-bg
        '> </div>

        <div className='auction-media absolute inset-0 flex items-center justify-center'>

          <a className='lot' data-title='Lot 663 - A Poster for the opera Hannibal by Chalumeu' data-color='#D4AF37' href='#'> <img className='w-full h-full object-contain' src='/meimei.jpg'></img></a>

          <a className='lot' data-title='Lot 664 -  A wooden pistol and three human skulls production of Meyerbeers Robert le Diable (1831)' data-color='#D4AF37' href='#'> <img 
          className='w-full h-full object-contain' src='/meimei.jpg'></img></a>

          <a className='lot' data-title="Lot 665 - A papier-mâché musical box shaped like a barrel-organ with a figure of a monkey in Persian robes playing the cymbals" data-color='#D4AF37' href='#'> <img className='w-full h-full object-contain' src='/meimei.jpg'></img></a>


          <a className='lot' data-title='Lot 666: The grand crystal chandelier??' data-color='#D4AF37' href='#'> <img className='w-full h-full object-contain' src='/meimei.jpg'></img></a>

          <div className='player'>
            <img src='/meimei.jpg' className='w-full h-full object-contain' ></img>
          </div>
        </div>
      </div>
        
        <section>
          <h1 className='hero'>
            Opera populaire 1860
          </h1>
        </section>

      </section>
      <button onClick={onBack}>
        Back to Menu
      </button>
    </div>
  )
}

export default Game