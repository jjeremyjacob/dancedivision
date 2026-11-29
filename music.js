(() => {
  const audio = document.getElementById("musicAudio");
  const playButton = document.getElementById("musicPlay");
  const progress = document.getElementById("musicProgress");
  const title = document.getElementById("musicTrackTitle");
  const number = document.getElementById("musicTrackNumber");
  const elapsed = document.getElementById("musicTime");
  const duration = document.getElementById("musicDuration");
  const tracks = [...document.querySelectorAll(".music-track")];
  if (!audio || !playButton || !progress || !tracks.length) return;

  let activeIndex = 0;
  const formatTime = value => {
    if (!Number.isFinite(value)) return "00:00";
    const seconds = Math.floor(value);
    return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  };
  const updatePlayState = () => {
    const playing = !audio.paused;
    playButton.textContent = playing ? "Ⅱ" : "▶";
    playButton.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    playButton.setAttribute("aria-pressed", String(playing));
  };
  const loadTrack = (index, autoplay = false) => {
    activeIndex = (index + tracks.length) % tracks.length;
    const track = tracks[activeIndex];
    audio.src = track.dataset.src;
    title.textContent = track.dataset.title;
    number.textContent = String(activeIndex + 1).padStart(2, "0");
    tracks.forEach((button, i) => {
      const active = i === activeIndex;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    progress.value = "0";
    elapsed.textContent = "00:00";
    duration.textContent = "00:00";
    audio.load();
    if (autoplay) audio.play().catch(() => {});
  };

  playButton.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });
  tracks.forEach((track, index) => track.addEventListener("click", () => {
    const wasPlaying = !audio.paused;
    if (index === activeIndex) {
      if (wasPlaying) audio.pause();
      else audio.play().catch(() => {});
    } else loadTrack(index, wasPlaying);
  }));
  audio.addEventListener("play", updatePlayState);
  audio.addEventListener("pause", updatePlayState);
  audio.addEventListener("ended", () => loadTrack(activeIndex + 1, true));
  audio.addEventListener("loadedmetadata", () => { duration.textContent = formatTime(audio.duration); });
  audio.addEventListener("timeupdate", () => {
    elapsed.textContent = formatTime(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      progress.value = String(Math.round((audio.currentTime / audio.duration) * 1000));
    }
  });
  progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(progress.value) / 1000) * audio.duration;
    }
  });
  loadTrack(0);
})();
