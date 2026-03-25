// Confetti Footer 
document.addEventListener('DOMContentLoaded', () => {
  const footer = document.getElementById('footer');
  if (!footer) return;

  let confettiFired = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !confettiFired) {
      fireConfetti();
      confettiFired = true;
    }
  }, { threshold: 0.5 });

  observer.observe(footer);

  function fireConfetti() {
    const colors = ['#ffc0cb', '#ff69b4', '#db7093', '#e6e6fa', '#ffffff'];
    const amount = 150;
    
    for (let i = 0; i < amount; i++) {
      createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
    }
  }

  function createConfettiPiece(color) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = `${Math.random() * 8 + 6}px`;
    confetti.style.height = `${Math.random() * 16 + 8}px`;
    confetti.style.backgroundColor = color;
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.top = '-20px'; // Start above screen
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confetti.style.zIndex = '9999';
    confetti.style.pointerEvents = 'none';
    
    // Random rotations and falls
    const dur = Math.random() * 2 + 2; // 2 to 4 seconds
    confetti.style.transition = `transform ${dur}s cubic-bezier(0.25, 0.46, 0.45, 0.94), top ${dur}s linear, opacity ${dur}s ease-in`;
    
    document.body.appendChild(confetti);

    // Trigger animation next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        confetti.style.top = '120vh'; // Fall below screen
        confetti.style.transform = `rotate(${Math.random() * 720}deg) translateX(${Math.random() * 200 - 100}px)`;
        confetti.style.opacity = '0';
      });
    });

    // Clean up
    setTimeout(() => {
      confetti.remove();
    }, dur * 1000);
  }
});
