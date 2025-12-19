import { createContext, useContext, useState, useRef, useEffect } from 'react';
import { getStreamUrl } from '../services/api';

const PlayerContext = createContext();

export const usePlayer = () => useContext(PlayerContext);

// Global audio instance to persist across HMR (Hot Module Replacement) during dev
// This ensures music keeps playing even if you edit components
const globalAudio = new Audio();

export const PlayerProvider = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [queue, setQueue] = useState([]);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  
  const audioRef = useRef(globalAudio);

  // Handle Play/Pause
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Play a specific track
  const playTrack = async (track) => {
    if (currentTrack?.id === track.id) {
      togglePlay();
      return;
    }

    setIsLoading(true);
    const streamUrl = await getStreamUrl(track.id);
    audioRef.current.src = streamUrl;
    audioRef.current.volume = volume;
    
    // Once valid metadata is loaded, we can play
    /* 
       Note: We are not waiting for 'canplay' here to avoid blocking UI, 
       but keeping isLoading true until it's ready handles the UI feedback.
    */
    
    setCurrentTrack(track);
    setIsPlaying(true);
    
    try {
        await audioRef.current.play();
    } catch (e) {
        console.error("Playback failed", e);
        setIsPlaying(false);
    }
    setIsLoading(false);
  };

  // Seek
  const seek = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  // Volume
  const adjustVolume = (val) => {
    setVolume(val);
    audioRef.current.volume = val;
  };

  // Add to Queue
  const addToQueue = (track) => {
    setQueue((prev) => [...prev, track]);
  };

  // Play Next
  const playNext = () => {
    if (queue.length > 0) {
      const nextTrack = queue[0];
      setQueue((prev) => prev.slice(1));
      playTrack(nextTrack);
    } else {
        // Optionally loop or stop
        setIsPlaying(false);
    }
  };

  // Audio Event Listeners
  useEffect(() => {
    const audio = audioRef.current;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const onEnded = () => {
        setIsPlaying(false);
        playNext();
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', onEnded);
    };
  }, [queue]); // Re-bind if queue changes (though playNext uses state functional update, good practice to check deps)

  const value = {
    currentTrack,
    isPlaying,
    queue,
    volume,
    currentTime,
    duration,
    isLoading,
    playTrack,
    togglePlay,
    seek,
    adjustVolume,
    addToQueue,
    playNext
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
};
