// Orchestration and Intersection Observer
document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('gallery-item') || entry.target.classList.contains('meme-card')) {
          entry.target.style.animation = `fadeInUp 0.6s ease forwards ${entry.target.dataset.delay || 0}s`;
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe timeline items
  document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
  });

  // Observe gallery items
  document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.dataset.delay = (index % 3) * 0.15; // Stagger effect
    item.style.opacity = '0'; // Initial state for animation
    observer.observe(item);
  });

  // Observe meme cards
  document.querySelectorAll('.meme-card').forEach((item, index) => {
    item.dataset.delay = index * 0.1;
    item.style.opacity = '0';
    observer.observe(item);
  });
  
  // Cartoon popup logic
  const cartoon = document.getElementById('cartoon-popup');
  if (cartoon) {
    setTimeout(() => {
      cartoon.classList.add('show');
    }, 4000); // Show after 4 seconds
    
    cartoon.addEventListener('click', () => {
      cartoon.classList.remove('show');
      setTimeout(() => {
        cartoon.classList.add('show');
      }, 15000); // Come back later
    });
  }
});
