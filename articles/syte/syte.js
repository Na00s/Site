(() => {
  const cover = document.querySelector('.film-cover');
  const fallback = document.querySelector('.syte-film figcaption a');
  cover.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.poster = cover.querySelector('img').src;
    video.setAttribute('aria-label', 'Dust2 match highlights with commentary by Ali Janati');
    video.src = cover.dataset.clip;
    cover.replaceWith(video);
    fallback.hidden = false;
    video.focus();
    video.play().catch(() => {
      if (video.error) {
        video.replaceWith(cover);
        cover.focus();
      }
    });
  });

  const links = Array.from(document.querySelectorAll('.syte-index a'));
  const headings = links.map(link => document.getElementById(link.hash.slice(1)));
  let pending = false;
  function markSection() {
    const boundary = Math.min(190, window.innerHeight / 3);
    let current = -1;
    headings.forEach((heading, i) => {
      if (heading.getBoundingClientRect().top <= boundary) current = i;
    });
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    pending = false;
  }
  function scheduleMark() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(markSection);
  }
  window.addEventListener('scroll', scheduleMark, {passive: true});
  window.addEventListener('resize', scheduleMark);
  markSection();
})();
