function App() {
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
        <img src="../public/thumbnail.png" className="song-thumbnail" />
      </div>

      <h1 className="song-name">Song Name</h1>
      <p className="artist-name">Artist Name</p>
      <audio controls>
        <source
          src="../public/music/Automotivo-Bibi-Fogosa-SLOWED-REVERB.mp3"
          type="audio/mpeg"
        />
      </audio>
    </div>
  );
}

export default App;
