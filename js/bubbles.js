// Floating 3D Bubbles
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('bubbles-container');
  if (!container) return;

  const bubbleCount = 25;

  for (let i = 0; i < bubbleCount; i++) {
    createBubble();
  }

  function createBubble() {
    const bubble = document.createElement('div');
    const size = Math.random() * 60 + 20; // 20px to 80px
    const left = Math.random() * 100; // 0% to 100%
    const duration = Math.random() * 6 + 6; // 6s to 12s
    const delay = Math.random() * 5; // 0s to 5s

    // Styling the bubble
    bubble.style.position = 'absolute';
    bubble.style.bottom = '-100px';
    bubble.style.left = `${left}%`;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.borderRadius = '50%';
    bubble.style.background = 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(255, 192, 203, 0.5))';
    bubble.style.boxShadow = 'inset 0 0 10px rgba(255, 255, 255, 0.8), 0 0 15px rgba(255, 192, 203, 0.5)';
    bubble.style.backdropFilter = 'blur(5px)';
    bubble.style.animation = `floatBubble ${duration}s ease-in-out ${delay}s infinite`;
    
    container.appendChild(bubble);
  }
});
