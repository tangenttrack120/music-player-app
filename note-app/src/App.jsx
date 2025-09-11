function App() {
  let progress = document.getElementById("progress");
  let audio = document.getElementById("audio");
  let ctrl = document.getElementById("ctrlIcon");

  audio.onloadedmetadata = function () {
    progress.max = audio.duration;
    progress.value = audio.currentTime;
  };

  function playPause() {
    if (ctrl.classList.contains("bxs-pause")) {
      audio.pause();
      ctrl.classList.remove("bxs-pause");
      ctrl.classList.add("bxs-play");
    } else {
      audio.play();
      ctrl.classList.remove("bxs-play");
      ctrl.classList.add("bxs-pause");
    }
  }

  if (audio.play()) {
    setInterval(() => {
      progress.value = audio.currentTime;
    }, 500);
  }

  progress.onchange = function () {
    audio.play();
    audio.currentTime = progress.value;
    ctrl.classList.remove("bxs-play");
    ctrl.classList.add("bxs-pause");
  };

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
      <div className="description">
        <h1 className="song-name">Song Name</h1>
        <p className="artist-name">Artist Name</p>
      </div>
      <audio id="audio">
        <source
          src="../public/music/Automotivo-Bibi-Fogosa-SLOWED-REVERB.mp3"
          type="audio/mpeg"
        />
      </audio>

      <input type="range" value="0" id="progress" className="song-progress" />

      <div className="controls">
        <div>
          <i class="bx  bx-chevrons-left"></i>
        </div>
        <div>
          <i onClick={playPause} class="bx  bxs-play" id="ctrlIcon"></i>
        </div>
        <div>
          <i class="bx  bx-chevrons-right"></i>
        </div>
      </div>
    </div>
  );
}

export default App;
