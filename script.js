const links = [...document.querySelectorAll('nav div a')];
const watcher = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    links.forEach(a => a.classList.toggle('on', a.hash === '#' + entry.target.id));
  }
}, { rootMargin: '-40% 0px -55% 0px' });
links.forEach(a => watcher.observe(document.querySelector(a.hash)));

const bar = document.getElementById('progress');
const onScroll = () => {
  const room = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${room > 0 ? scrollY / room : 0})`;
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (document.documentElement.classList.contains('motion')) {
  const shower = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('seen');
      shower.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => shower.observe(el));
}

const pins = [...document.querySelectorAll('section.pin')];
const clamp = v => Math.min(1, Math.max(0, v));
const canPin = () => document.documentElement.classList.contains('motion') && innerHeight >= 600;
let queued = false;
function paint() {
  queued = false;
  if (!document.documentElement.classList.contains('pinned')) return;
  for (const pin of pins) {
    const box = pin.getBoundingClientRect();
    const slides = pin.querySelectorAll('.slide');
    const position = clamp(-box.top / (box.height - innerHeight)) * slides.length;
    const enter = clamp(1 - box.top / innerHeight);
    const backdrop = pin.querySelector('.backdrop');
    backdrop.style.transform = `scale(${0.82 + 0.18 * enter})`;
    backdrop.style.borderRadius = `${40 * (1 - enter)}px`;
    const current = Math.min(slides.length - 1, Math.floor(position));
    slides.forEach((slide, i) => {
      let d = position - (i + 0.5);
      if ((i === 0 && d < 0) || (i === slides.length - 1 && d > 0)) d = 0;
      slide.style.opacity = clamp((0.51 - Math.abs(d)) / 0.2);
      slide.style.transform = `translateY(${-d * 70}px)`;
      const shot = slide.querySelector('.shot');
      if (shot) shot.style.transform = `scale(${1 - Math.min(Math.abs(d), 0.6) * 0.3})`;
      slide.classList.toggle('now', i === current);
    });
    pin.querySelector('.count b').textContent = String(current + 1).padStart(2, '0');
  }
}
const request = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
function setPinned() {
  const on = canPin();
  document.documentElement.classList.toggle('pinned', on);
  if (!on) document.querySelectorAll('.slide,.shot').forEach(el => el.removeAttribute('style'));
  request();
}
addEventListener('scroll', request, { passive: true });
addEventListener('resize', setPinned);
setPinned();

// 키보드로 숨은 장면의 링크에 가면 그 장면으로 스크롤한다
for (const pin of pins) {
  const slides = [...pin.querySelectorAll('.slide')];
  pin.addEventListener('focusin', event => {
    const i = slides.indexOf(event.target.closest('.slide'));
    if (i < 0 || slides[i].classList.contains('now') || !canPin()) return;
    const top = pin.getBoundingClientRect().top + scrollY;
    scrollTo(0, top + (pin.offsetHeight - innerHeight) * (i + 0.5) / slides.length);
  });
}

const copy = document.getElementById('copy');
if (copy) copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.email);
    copy.textContent = '복사했습니다';
  } catch {
    copy.textContent = '복사하지 못했습니다';
  }
});
