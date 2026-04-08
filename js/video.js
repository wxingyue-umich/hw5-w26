var video;

window.addEventListener("load", function () {

  // --- Initialize ---
  video = document.querySelector("#player1");
  video.autoplay = false;
  video.loop = false;

  // Update volume display on load
  updateVolumeDisplay();

  // --- Play Button ---
  document.querySelector("#play").addEventListener("click", function () {
    video.play();
    updateVolumeDisplay();
  });

  // --- Pause Button ---
  document.querySelector("#pause").addEventListener("click", function () {
    video.pause();
  });

  // --- Slow Down Button ---
  // Multiply playback rate by 0.9 each click
  document.querySelector("#slower").addEventListener("click", function () {
    video.playbackRate = video.playbackRate * 0.9;
    console.log("Playback rate (slow down): " + video.playbackRate);
  });

  // --- Speed Up Button ---
  // Multiply playback rate by 1/0.9 (reciprocal of slow down) each click
  // This ensures slow down x3 then speed up x3 returns to original speed
  document.querySelector("#faster").addEventListener("click", function () {
    video.playbackRate = video.playbackRate * (1 / 0.9);
    console.log("Playback rate (speed up): " + video.playbackRate);
  });

  // --- Skip Ahead Button ---
  // Advance 10 seconds; if past end, go back to 0
  document.querySelector("#skip").addEventListener("click", function () {
    var newTime = video.currentTime + 10;
    if (newTime > video.duration) {
      video.currentTime = 0;
    } else {
      video.currentTime = newTime;
    }
    console.log("Current video time: " + video.currentTime);
  });

  // --- Mute Button ---
  document.querySelector("#mute").addEventListener("click", function () {
    if (video.muted) {
      video.muted = false;
      this.textContent = "Mute";
    } else {
      video.muted = true;
      this.textContent = "Unmute";
    }
  });

  // --- Volume Slider ---
  document.querySelector("#slider").addEventListener("input", function () {
    // Slider is 0-100, video volume is 0.0-1.0
    video.volume = this.value / 100;
    updateVolumeDisplay();
  });

  // --- Old School (Vintage) Button ---
  document.querySelector("#vintage").addEventListener("click", function () {
    video.classList.add("oldSchool");
  });

  // --- Original Button ---
  document.querySelector("#orig").addEventListener("click", function () {
    video.classList.remove("oldSchool");
  });

});

// Helper: update the volume display span
function updateVolumeDisplay() {
  var volumeSpan = document.querySelector("#volume");
  volumeSpan.textContent = Math.round(video.volume * 100) + "%";
}