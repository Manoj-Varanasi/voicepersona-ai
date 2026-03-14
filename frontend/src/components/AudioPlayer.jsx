import React, { useRef, useEffect } from 'react';

function AudioPlayer({ audioSrc, autoPlay = false, title = "AI Voice" }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioSrc && audioRef.current) {
      audioRef.current.load();
      if (autoPlay) {
        audioRef.current.play().catch(e => console.error("Autoplay prevented:", e));
      }
    }
  }, [audioSrc, autoPlay]);

  if (!audioSrc) return null;

  return (
    <div className="audio-player-wrapper">
      <audio ref={audioRef} controls className="custom-audio">
        <source src={audioSrc} type="audio/wav" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}

export default AudioPlayer;
