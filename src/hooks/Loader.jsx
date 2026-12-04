import { useState, useEffect } from 'react';

function Loader({ onDone }) {
  const [hide, setHide] = useState(false);

  const handleEnd = () => {
    setHide(true);
    setTimeout(onDone, 600);
  };

  useEffect(() => {
    const t = setTimeout(handleEnd, 8000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 bg-black flex-col flex items-center justify-center transition-opacity duration-700 ${
        hide ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <video
        src="/loader.mp4"
        autoPlay
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = 2.0;
        }}
        muted
        playsInline
        width={400}
        height={100}
        onEnded={handleEnd}
        onError={handleEnd}
        className="object-cover"
      />
      <p className='font-playfair text-xl w-85 text-center animate-retro-blink'>Listen closely to the music of the night… have you met the Angel of Music?</p>
    </div>
  );
    console.log('Loader dirender');

}

export default Loader;