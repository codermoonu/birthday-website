// Meme Scroller Interactions
document.addEventListener('DOMContentLoaded', () => {
  const likeBtns = document.querySelectorAll('.like-btn');

  likeBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      this.classList.toggle('liked');
      if (this.classList.contains('liked')) {
        this.innerHTML = '❤️';
      } else {
        this.innerHTML = '🤍';
      }
    });
  });
});
