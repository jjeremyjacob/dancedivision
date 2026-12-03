
/* ============================================================
   DANCE DIVISION
   MUSIC PLAYER
   CLICK TRACK TO PLAY / SWITCH TRACKS
============================================================ */

(() => {
  const audio = document.getElementById("musicAudio");
  const playButton = document.getElementById("musicPlay");
  const progress = document.getElementById("musicProgress");

  const trackTitle = document.getElementById("musicTrackTitle");
  const trackNumber = document.getElementById("musicTrackNumber");
  const currentTime = document.getElementById("musicTime");
  const duration = document.getElementById("musicDuration");

  const tracks = [...document.querySelectorAll(".music-track")];

  if (!audio || !playButton || !progress || !tracks.length) return;

  let currentTrack = 0;

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "00:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(remaining).padStart(2, "0")
    );
  }

  function updatePlayButton(playing) {
    playButton.textContent = playing ? "Ⅱ" : "▶";
    playButton.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    playButton.setAttribute("aria-pressed", String(playing));
  }

  function updateActiveTrack(index) {
    tracks.forEach((track, i) => {
      const active = i === index;

      track.classList.toggle("active", active);

      if (active) {
        track.setAttribute("aria-current", "true");
      } else {
        track.removeAttribute("aria-current");
      }
    });
  }

  function loadTrack(index, autoplay = true) {
    if (index < 0 || index >= tracks.length) return;

    currentTrack = index;

    const track = tracks[index];
    const source = track.dataset.src;
    const title = track.dataset.title;

    trackTitle.textContent = title;
    trackNumber.textContent = String(index + 1).padStart(2, "0");

    audio.pause();
    audio.src = source;
    audio.load();

    progress.value = 0;
    currentTime.textContent = "00:00";
    duration.textContent = "00:00";

    updateActiveTrack(index);
    updatePlayButton(false);

    if (autoplay) {
      const playPromise = audio.play();

      if (playPromise) {
        playPromise.catch(error => {
          console.error("Unable to play track:", error);
          updatePlayButton(false);
        });
      }
    }
  }

  // CLICK ANY TRACK TO PLAY IT

  tracks.forEach((track, index) => {
    track.addEventListener("click", () => {
      loadTrack(index, true);
    });
  });

  // MAIN PLAY / PAUSE BUTTON

  playButton.addEventListener("click", () => {
    if (audio.paused) {
      const playPromise = audio.play();

      if (playPromise) {
        playPromise.catch(error => {
          console.error("Unable to play audio:", error);
        });
      }
    } else {
      audio.pause();
    }
  });

  // PLAYBACK STATE

  audio.addEventListener("play", () => {
    updatePlayButton(true);
  });

  audio.addEventListener("pause", () => {
    updatePlayButton(false);
  });

  // TIME AND PROGRESS

  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    if (!Number.isFinite(audio.duration) || audio.duration === 0) return;

    progress.value = Math.round(
      (audio.currentTime / audio.duration) * 1000
    );

    currentTime.textContent = formatTime(audio.currentTime);
  });

  // SEEK THROUGH TRACK

  progress.addEventListener("input", () => {
    if (!Number.isFinite(audio.duration)) return;

    audio.currentTime =
      (Number(progress.value) / 1000) * audio.duration;
  });

  // AUTOMATICALLY PLAY NEXT TRACK

  audio.addEventListener("ended", () => {
    const nextTrack = (currentTrack + 1) % tracks.length;
    loadTrack(nextTrack, true);
  });

  // AUDIO ERRORS

  audio.addEventListener("error", () => {
    if (audio.error) {
      console.error("Audio loading error:", audio.error.message);
    }
  });

  // INITIAL STATE

  updateActiveTrack(0);
  updatePlayButton(false);

})();
