import React, { useState, useEffect, useRef } from 'react';

const photos = [
  "/photos/save-the-date/01.jpg.jpeg",
  "/photos/save-the-date/02.jpg.jpeg",
  "/photos/save-the-date/03.jpg.jpeg",
  "/photos/save-the-date/04.jpg.jpeg",
  "/photos/save-the-date/05.jpg.jpeg",
  "/photos/save-the-date/06.jpg.jpeg",
  "/photos/save-the-date/07.jpg.jpeg",
  "/photos/save-the-date/08.jpg.jpeg",
  "/photos/save-the-date/09.jpg.jpeg",
  "/photos/save-the-date/10.jpg.jpeg",
  "/photos/save-the-date/12.jpg.jpeg",
  "/photos/save-the-date/13.jpg.jpeg"
];

// Music Playlist
const playlist = [
  { title: "Wedding Bells", artist: "Amritha & Renjith Special", url: "/music/wedding-song-1.mp3", startAt: 60 },
  { title: "Forever Yours", artist: "Love Theme", url: "/music/wedding-song-1.mp3", startAt: 0 },
  { title: "Eternal Bond", artist: "Ceremony Special", url: "/music/wedding-song-1.mp3", startAt: 0 }
];

// Helper: Format TimeS
const formatTime = (time) => {
  if (!time || isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

function SaveTheDate() {
  const [isPaused, setIsPaused] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showStartHint, setShowStartHint] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    
    // 1. Auto-Play Logic
    const attemptPlay = async () => {
      try {
        audio.currentTime = playlist[currentSongIndex].startAt || 0;
        await audio.play();
        setShowStartHint(false);
      } catch (err) {
        console.log("Autoplay blocked. User interaction required.");
        setShowStartHint(true);
      }
    };

    // 2. Fallback Interaction
    const handleUserInteraction = () => {
      if (audio.paused) {
        audio.play();
        setShowStartHint(false);
      }
    };
    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('touchstart', handleUserInteraction);

    // 3. Progress Updates
    const updateProgress = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    // 4. Auto-Next Song
    const handleSongEnd = () => {
      setCurrentSongIndex((prev) => (prev + 1) % playlist.length);
    };

    attemptPlay();

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleSongEnd);
    audio.addEventListener('loadedmetadata', updateProgress);

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleSongEnd);
      audio.removeEventListener('loadedmetadata', updateProgress);
    };
  }, [currentSongIndex]);

  // Original Fireworks Setup
  useEffect(() => {
     // ... Insert your original fireworks.js logic here ...
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden flex items-center justify-center bg-black">
      
      {/* --- BACKGROUND --- */}
      <div className="absolute inset-0 z-0 stage-container">
        <div className="canvas-container h-full w-full">
          <canvas id="trails-canvas" className="absolute inset-0"></canvas>
          <canvas id="main-canvas" className="absolute inset-0"></canvas>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/90 z-10 pointer-events-none"></div>

      {/* --- TAP TO START OVERLAY --- */}
      {showStartHint && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-pointer animate-fadeIn">
          <div className="text-center px-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/30 bg-white/10 flex items-center justify-center mx-auto mb-6 animate-pulse shadow-[0_0_30px_rgba(255,255,255,0.2)]">
               <svg className="w-6 h-6 md:w-8 md:h-8 text-white fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <h2 className="text-white text-xl md:text-2xl font-light tracking-[0.2em] uppercase mb-2">Tap to Open</h2>
            <p className="text-white/50 text-xs md:text-sm font-light">Turn up the volume</p>
          </div>
        </div>
      )}

      {/* --- MAIN CONTENT --- */}
      {/* Changed 'justify-center' to 'justify-evenly' to spread content out vertically */}
      <div className="relative z-20 w-full h-full flex flex-col lg:flex-row items-center justify-evenly lg:justify-center px-6 md:px-12 lg:px-20 gap-4 lg:gap-12 py-4 lg:py-0">
        
        {/* LEFT SIDE: TEXT & PLAYER */}
        <div className="flex-none lg:flex-1 text-left animate-fadeIn z-30 w-full max-w-lg lg:max-w-none flex flex-col justify-center">
          
          <h2 className="text-white text-[10px] md:text-xs uppercase tracking-[0.3em] opacity-70 mb-2 ml-1">
            Save the Date
          </h2>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] leading-tight mb-4">
            Amritha <br /> & Renjith
          </h1>
          
          <div className="h-1 w-16 md:w-24 bg-white/30 mb-4 md:mb-6 rounded-full"></div>
          
          <p className="text-white/90 text-sm sm:text-base md:text-xl font-light italic leading-relaxed max-w-md mb-4 md:mb-6">
            "Together is a beautiful place to be. We invite you to witness the beginning of our forever."
          </p>

          <p className="text-[#1DB954] text-xs md:text-sm font-medium tracking-wider mb-6 md:mb-10 uppercase opacity-90">
            — Two hearts, one love, forever.
          </p>
          
          {/* --- BUTTONLESS VISUAL PLAYER --- */}
          <div className="bg-[#121212] border border-white/10 rounded-[20px] md:rounded-[30px] p-4 md:p-5 w-full max-w-md shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center gap-4 md:gap-6 relative overflow-hidden group">
            
            {/* Disc: Hidden on small Mobile, Visible on Tablet/Desktop */}
            <div className="hidden sm:flex relative w-20 h-20 md:w-28 md:h-28 flex-shrink-0 rounded-full border-[3px] border-[#1a1a1a] bg-black items-center justify-center overflow-hidden shadow-lg animate-spin-slow">
              <div className="absolute inset-0 rounded-full border-[8px] border-[#222] opacity-40 pointer-events-none"></div>
              <div className="absolute inset-3 rounded-full border-[1px] border-[#333] opacity-30 pointer-events-none"></div>
              <img 
                src={photos[currentSongIndex % photos.length]} 
                alt="Album Art" 
                className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover shadow-inner" 
              />
              <div className="absolute w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full border border-black z-10"></div>
            </div>

            {/* Details */}
            <div className="flex-1 flex flex-col justify-center min-w-0">
              <div className="mb-2">
                <h3 className="text-white text-base md:text-xl font-serif tracking-wide truncate">{playlist[currentSongIndex].title}</h3>
                <p className="text-white/50 text-[9px] md:text-[10px] uppercase tracking-widest mt-0.5 truncate">
                  Music by {playlist[currentSongIndex].artist}
                </p>
              </div>

              {/* Waveform */}
              <div className="flex items-end gap-[2px] md:gap-[3px] h-4 md:h-6 mb-3 opacity-100">
                {[...Array(20)].map((_, i) => (
                  <div 
                    key={i} 
                    className="w-[3px] bg-[#1DB954] rounded-t-sm animate-wave" 
                    style={{ 
                      animationDelay: `${i * 0.05}s`,
                      height: '20%' 
                    }}
                  ></div>
                ))}
              </div>

              {/* Progress */}
              <div className="w-full">
                 <div className="w-full bg-white/10 h-[3px] rounded-full overflow-hidden relative">
                    <div 
                      className="absolute top-0 left-0 h-full bg-[#1DB954] transition-all duration-100 ease-linear" 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[9px] md:text-[10px] text-white/40 mt-1 font-mono tracking-wide">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
              </div>
            </div>
            
            <audio ref={audioRef} src={playlist[currentSongIndex].url} />
          </div>
        </div>

        {/* RIGHT SIDE: 3D CAROUSEL */}
        <div className="flex-none lg:flex-1 relative carousel-container flex items-center justify-center w-full">
          <div
            className={`box ${isPaused ? 'paused' : ''}`}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onClick={() => setIsPaused(!isPaused)} // Tap to pause on mobile
          >
            {photos.map((photo, index) => (
              <span key={index} style={{ '--i': index }}>
                <img src={photo} alt={`Couple ${index + 1}`} />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* --- STYLES --- */}
      <style jsx>{`
        /* RESPONSIVE CAROUSEL SETTINGS */
        .carousel-container { 
          perspective: 1000px; 
          width: 100%; 
          /* Increased mobile height to allow bigger photos */
          height: 300px; 
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .box { 
          position: relative; 
          /* BIGGER MOBILE SIZE */
          width: 150px; 
          height: 230px; 
          transform-style: preserve-3d; 
          animation: rotate360 60s linear infinite; 
        }

        .box.paused { animation-play-state: paused; }
        @keyframes rotate360 { 0% { transform: rotateY(0deg); } 100% { transform: rotateY(360deg); } }
        
        .box span { 
          position: absolute; top: 0; left: 0; width: 80%; height: 100%; 
          /* Adjusted depth for wider circle on mobile */
          transform: rotateY(calc(var(--i) * (360deg / ${photos.length}))) translateZ(240px); 
        }
        
        .box span img { 
          position: absolute; width: 100%; height: 100%; object-fit: cover; 
          border-radius: 10px; border: 1.5px solid rgba(255, 255, 255, 0.6); 
          box-shadow: 0 0 15px rgba(255, 255, 255, 0.4); 
        }

        .animate-spin-slow { animation: spin 8s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        
        @keyframes wave { 
          0%, 100% { height: 15%; } 
          50% { height: 100%; } 
        }
        .animate-wave { animation: wave 1.2s ease-in-out infinite; }

        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 1.5s ease-out forwards; }

        /* TABLET & UP (Medium Screens) */
        @media (min-width: 768px) {
          .carousel-container { height: 400px; }
          .box { width: 180px; height: 260px; }
          .box span { 
            transform: rotateY(calc(var(--i) * (360deg / ${photos.length}))) translateZ(320px); 
          }
          .box span img { border-radius: 12px; }
        }

        /* DESKTOP & UP (Large Screens) */
        @media (min-width: 1024px) {
          .carousel-container { height: 500px; }
          .box { width: 220px; height: 320px; }
          .box span { 
            transform: rotateY(calc(var(--i) * (360deg / ${photos.length}))) translateZ(400px); 
          }
        }
      `}</style>
    </div>
  );
}

export default SaveTheDate;