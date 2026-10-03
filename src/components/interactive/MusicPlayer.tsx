import React, { useState, useRef, useEffect } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

export interface MusicPlayerProps {
  songUrl: string;
  autoPlayTriggered?: boolean; 
  buttonClassName?: string;
  iconClassName?: string;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  songUrl,
  autoPlayTriggered = false,
  buttonClassName = 'fixed bottom-5 right-5 z-40 p-3 bg-white/80 backdrop-blur-md text-neutral-800 rounded-full shadow-lg border border-neutral-200/60 flex items-center justify-center transition-transform active:scale-95',
  iconClassName = 'w-5 h-5 text-neutral-700',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (autoPlayTriggered && audioRef.current && !isPlaying) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((error) => {
          console.log('El navegador bloqueó la reproducción automática:', error);
        });
    }
  }, [autoPlayTriggered]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((error) => console.log('Error al reproducir audio:', error));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={songUrl} loop preload="auto" />

      <button
        type="button"
        onClick={togglePlay}
        className={buttonClassName}
        title={isPlaying ? 'Pausar música' : 'Reproducir música'}
        aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
      >
        <div className="relative flex items-center justify-center">
          {isPlaying ? (
            <>
              <Volume2 className={`${iconClassName} animate-pulse`} />
              <span className="absolute -inset-1 rounded-full border border-current opacity-40 animate-ping" />
            </>
          ) : (
            <VolumeX className={iconClassName} />
          )}
        </div>
      </button>
    </>
  );
};

export default MusicPlayer;