import { useState, useRef, useEffect } from "react";

function App() {
  // State for song data
  const [songs, setSongs] = useState([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  // State to manage the player's status
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // Ref to access the audio element
  const audioRef = useRef();

  // Fetch song data from JSON file on component mount
  useEffect(() => {
    fetch("/songs.json")
      .then((res) => res.json())
      .then((data) => setSongs(data))
      .catch((err) => console.error("Failed to load songs:", err));
  }, []);

  // Effect to handle play/pause logic
  useEffect(() => {
    if (isPlaying && audioRef.current && songs.length > 0) {
      audioRef.current.play().catch((e) => {
        console.error("Audio play failed", e);
        setIsPlaying(false);
      });
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSongIndex, songs]); // Re-run when song changes

  // Toggles play/pause state
  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  // Handler for time updates while playing
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  // Handler for when the user seeks using the progress bar
  const handleProgressChange = (e) => {
    const newTime = parseFloat(e.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
    // To match original behavior, ensure audio plays on seek.
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  const currentSong = songs[currentSongIndex];

  return (
    <div className="music-player">
      <nav className="nav-bar">
        <div className="nav">
          <div className="circle">
            <i className="bx bx-chevron-left"></i>
          </div>
          <div className="circle">
            <i className="bx bx-menu"></i>
          </div>
        </div>
      </nav>
      <div className="song-thumbnail-container">
        <img
          src={currentSong?.cover || "/thumbnail.png"}
          className="song-thumbnail"
        />
      </div>
      <div className="description">
        <h1 className="song-name">{currentSong?.name || "Song Name"}</h1>
        <p className="artist-name">{currentSong?.artist || "Artist Name"}</p>
      </div>
      <audio
        id="audio"
        ref={audioRef}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        key={currentSong?.source}
      >
        {currentSong && <source src={currentSong.source} type="audio/mpeg" />}
      </audio>

      <input
        type="range"
        value={currentTime}
        max={duration || 0}
        id="progress"
        className="song-progress"
        onChange={handleProgressChange}
      />

      <div className="controls">
        <div>
          <i className="bx  bx-chevrons-left"></i>
        </div>
        <div onClick={togglePlayPause}>
          <i
            className={`bx ${isPlaying ? "bxs-pause" : "bxs-play"}`}
            id="ctrlIcon"
          ></i>
        </div>
        <div>
          <i className="bx  bx-chevrons-right"></i>
        </div>
      </div>
    </div>
  );
}

export default App;
