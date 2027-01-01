/** Animated drawings and the hero traces run only while they are on screen. */
const observer = new IntersectionObserver(
  (entries) => entries.forEach(({ target, isIntersecting }) => target.classList.toggle('offscreen', !isIntersecting)),
  { rootMargin: '100px' },
);
document.querySelectorAll('.art, .traces').forEach((art) => observer.observe(art));
