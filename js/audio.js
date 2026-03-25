// Background Music Control
document.addEventListener('DOMContentLoaded', () => {
  const musicToggle = document.getElementById('music-toggle');
  const bgMusic = document.getElementById('bg-music');
  
  if (!musicToggle || !bgMusic) return;

  let isPlaying = false;

  bgMusic.volume = 0.5;

  musicToggle.addEventListener('click', () => {
    if (isPlaying) {
      bgMusic.pause();
      musicToggle.innerHTML = '🔈';
    } else {
      bgMusic.play().catch(e => console.log("Audio play failed:", e));
      musicToggle.innerHTML = '🔊';
    }
    isPlaying = !isPlaying;
  });

  // Automatically hide "sound on" alert after 15 seconds
  const soundAlert = document.getElementById('sound-alert');
  if (soundAlert) {
    setTimeout(() => {
      soundAlert.classList.add('fade-out');
      // Remove from DOM after transition completes
      setTimeout(() => {
        soundAlert.remove();
      }, 500);
    }, 15000);
  }
});
