// Birthday Note Modal with Typing Effect
document.addEventListener('DOMContentLoaded', () => {
  const giftBtn = document.getElementById('gift-btn');
  const modal = document.getElementById('gift-modal');
  const closeBtn = document.getElementById('close-modal-btn');
  const textContainer = document.getElementById('typewriter-text');

  if (!modal || !giftBtn || !textContainer) return;

  const message = "HAPPIEESSSTTTTT BIRTHDAYY SWEEETYYY \n\nYou ALWAYS bring so much light into my life(ki mai abhi colourblind hogyi hu!) I cherish every moment we spend together and all the THE BACKCHODI WE HAVE DONE(WILL CONTINUE TO DO TOOO) \n\nHere's to many more PHUPHUs , LAUGHS, and unforgettable times. \n\nLove always! 💖";
  let i = 0;
  let typingInterval;
  let isTyping = false;

  function typeWriter() {
    if (i < message.length) {
      // Replace newline characters with <br> tags
      if (message.charAt(i) === '\n') {
        textContainer.innerHTML += '<br>';
      } else {
        textContainer.innerHTML += message.charAt(i);
      }
      i++;
      typingInterval = setTimeout(typeWriter, 40); // Typing speed
    } else {
      textContainer.innerHTML += '<span class="cursor"></span>';
      isTyping = false;
    }
  }

  giftBtn.addEventListener('click', () => {
    modal.classList.add('active');
    if (!isTyping && i === 0) {
      isTyping = true;
      textContainer.innerHTML = '';
      setTimeout(typeWriter, 600); // Start typing after modal opens
    }
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
});
