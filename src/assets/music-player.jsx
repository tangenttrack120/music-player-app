import { useState, useRef, useEffect } from "react";

function MPlayer() {
  // State to hold the array of song objects fetched from the JSON file.
  const [songs, setSongs] = useState([]);
  // State to keep track of the index of the currently playing song in the 'songs' array.
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  // State to manage whether the audio is currently playing or paused.
  const [isPlaying, setIsPlaying] = useState(false);
  // State to store the total duration of the current song.
  const [duration, setDuration] = useState(0);
  // State to store the current playback time of the song.
  const [currentTime, setCurrentTime] = useState(0);
  // State to control the visibility of the song list dropdown.
  const [isSongListVisible, setIsSongListVisible] = useState(false);

  // Create a ref to get direct access to the <audio> DOM element.
  const audioRef = useRef();

  // useEffect hook to fetch song data from 'songs.json' when the component mounts.
  useEffect(() => {
    // Fetch the JSON file from the public directory.
    fetch("/songs.json")
      // Parse the response as JSON.
      .then((res) => res.json())
      // Once data is fetched and parsed, update the 'songs' state.
      .then((data) => {
        // Only update state if the fetched data is valid and not empty.
        if (data && data.length > 0) setSongs(data);
      })
      // Catch and log any errors that occur during the fetch operation.
      .catch((err) => console.error("Failed to load songs:", err));
  }, []); // The empty dependency array [] ensures this effect runs only once on mount.

  // useEffect hook to handle the play/pause side effect.
  // This runs whenever 'isPlaying', 'currentSongIndex', or 'songs' state changes.
  useEffect(() => {
    // Check if audio should be playing and if the audio element and song data are ready.
    if (isPlaying && audioRef.current && songs.length > 0) {
      // Play the audio and catch any potential errors (e.g., browser restrictions).
      audioRef.current.play().catch((e) => {
        console.error("Audio play failed", e);
        // If playing fails, set isPlaying back to false.
        setIsPlaying(false);
      });
      // If 'isPlaying' is false, pause the audio.
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSongIndex, songs]); // Dependencies for this effect.

  // Function to toggle the play/pause state.
  const togglePlayPause = () => {
    // Do nothing if there are no songs loaded.
    if (songs.length === 0) return;
    // Update the 'isPlaying' state to the opposite of its current value.
    setIsPlaying((prev) => !prev);
  };

  // Function to toggle the visibility of the song list dropdown.
  const toggleSongList = () => {
    // Update the 'isSongListVisible' state to the opposite of its current value.
    setIsSongListVisible((prev) => !prev);
  };

  // Event handler for when the audio metadata has loaded.
  const handleLoadedMetadata = () => {
    // Set the 'duration' state to the total duration of the audio track.
    setDuration(audioRef.current.duration);
  };

  // Event handler for when the audio's current time updates during playback.
  const handleTimeUpdate = () => {
    // Update the 'currentTime' state with the audio's current playback time.
    setCurrentTime(audioRef.current.currentTime);
  };

  // Event handler for when the user interacts with the progress bar.
  const handleProgressChange = (e) => {
    // Do nothing if there are no songs loaded.
    if (songs.length === 0) return;
    // Get the new time value from the progress bar input.
    const newTime = parseFloat(e.target.value);
    // Set the audio's current time to the new value.
    audioRef.current.currentTime = newTime;
    // Update the 'currentTime' state to reflect the change.
    setCurrentTime(newTime);
    // If the song was paused, start playing it from the new position.
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  // Function to switch to the next song in the playlist.
  const handleNextSong = () => {
    // Do nothing if there are no songs loaded.
    if (songs.length === 0) return;
    // Calculate the index of the next song, looping back to the start if at the end.
    setCurrentSongIndex((prevIndex) => (prevIndex + 1) % songs.length);
  };

  // Function to switch to the previous song in the playlist.
  const handlePrevSong = () => {
    // Do nothing if there are no songs loaded.
    if (songs.length === 0) return;
    // Calculate the index of the previous song, looping to the end if at the start.
    setCurrentSongIndex(
      (prevIndex) => (prevIndex - 1 + songs.length) % songs.length
    );
  };

  // Function to select and play a song from the dropdown list.
  const handleSongSelect = (index) => {
    // Set the current song index to the selected one.
    setCurrentSongIndex(index);
    // Start playing the song.
    setIsPlaying(true);
    // Hide the song list dropdown.
    setIsSongListVisible(false);
  };

  // Get the current song object from the 'songs' array.
  const currentSong = songs[currentSongIndex];

  return (
    // Main container for the music player.
    <div className="music-player">
      {/* Navigation bar at the top. */}
      <nav className="nav-bar">
        <div className="nav">
          {/* A circle for a back button (functionality not implemented). */}
          <div className="circle">
            <i className="bx bx-chevron-left"></i>
          </div>
          {/* A circle for the menu button, which toggles the song list. */}
          <div className="circle" onClick={toggleSongList}>
            <i className="bx bx-menu"></i>
          </div>
        </div>
      </nav>
      {/* Conditionally render the song list dropdown if 'isSongListVisible' is true. */}
      {isSongListVisible && (
        <div className="song-list">
          <ul>
            {/* Map over the 'songs' array to create a list item for each song. */}
            {songs.map((song, index) => (
              <li
                // Use the index as a key for each list item.
                key={index}
                // Set the click handler to select the song.
                onClick={() => handleSongSelect(index)}
                // Apply 'active-song' class if the song is the currently playing one.
                className={index === currentSongIndex ? "active-song" : ""}
              >
                {/* Display the song name. */}
                <p className="song-list-name">{song.name}</p>
                {/* Display the artist name. */}
                <p className="song-list-artist">{song.artist}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      {/* Container for the song's thumbnail image. */}
      <div className="song-thumbnail-container">
        <img
          // Use the current song's cover image, or a default if not available.
          src={currentSong?.cover || "/thumbnail.png"}
          className="song-thumbnail"
        />
      </div>
      {/* Container for the song's description (name and artist). */}
      <div className="description">
        {/* Display the current song's name, or a default if not loaded. */}
        <h1 className="song-name">{currentSong?.name || "Song Name"}</h1>
        {/* Display the current song's artist, or a default if not loaded. */}
        <p className="artist-name">{currentSong?.artist || "Artist Name"}</p>
      </div>
      {/* The HTML5 audio element, controlled by React. */}
      <audio
        id="audio"
        // Attach the ref to access the element directly.
        ref={audioRef}
        // Set event handlers for audio events.
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        // When the song ends, automatically play the next one.
        onEnded={handleNextSong}
        // The 'key' prop forces React to re-create the audio element when the song source changes.
        key={currentSong?.source}
      >
        {/* Conditionally render the source element only when a song is loaded. */}
        {currentSong && <source src={currentSong.source} type="audio/mpeg" />}
      </audio>

      {/* The progress bar for the song. */}
      <input
        type="range"
        // The value is bound to the 'currentTime' state.
        value={currentTime}
        // The maximum value is the total duration of the song.
        max={duration || 0}
        id="progress"
        className="song-progress"
        // Set the change handler for when the user seeks.
        onChange={handleProgressChange}
      />

      {/* Container for the player controls. */}
      <div className="controls">
        <div onClick={handlePrevSong}>
          <i className="bx  bx-chevrons-left"></i>
        </div>
        <div onClick={togglePlayPause}>
          <i
            // The icon class changes based on the 'isPlaying' state.
            className={`bx ${isPlaying ? "bxs-pause" : "bxs-play"}`}
            id="ctrlIcon"
          ></i>
        </div>
        <div onClick={handleNextSong}>
          <i className="bx  bx-chevrons-right"></i>
        </div>
      </div>
    </div>
  );
}

export default MPlayer;
