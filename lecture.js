(() => {
  'use strict';
  const slides = [...document.querySelectorAll('.slide')];
  const themes = [...document.querySelectorAll('[data-mode]')];
  const dotsBox = document.getElementById('dots');
  const jump = document.getElementById('pageJump');
  const counter = document.getElementById('counter');
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  const smaller = document.getElementById('fontDown');
  const larger = document.getElementById('fontUp');
  let current = -1;
  let fontSize = 17;

  function setTheme(mode) {
    const chosen = themes.find(button => button.dataset.mode === mode) || themes[0];
    document.documentElement.dataset.theme = chosen.dataset.mode;
    for (const button of themes) button.setAttribute('aria-pressed', String(button === chosen));
    const url = new URL(location.href);
    if (mode || url.searchParams.has('theme')) url.searchParams.set('theme', chosen.dataset.mode);
    history.replaceState(null, '', url);
  }
  themes.forEach(button => button.addEventListener('click', () => setTheme(button.dataset.mode)));

  const dots = slides.map((slide, index) => {
    const heading = slide.querySelector('h1, h2');
    heading.id = 'lecture-heading-' + (index + 1);
    heading.tabIndex = -1;
    slide.setAttribute('aria-labelledby', heading.id);
    const label = (index + 1) + '쪽 · ' + slide.dataset.title;
    const button = document.createElement('button');
    button.type = 'button';
    button.title = label;
    button.setAttribute('aria-label', label);
    button.addEventListener('click', () => show(index));
    dotsBox.append(button);
    jump.add(new Option(label, String(index)));
    return button;
  });

  function show(index) {
    const target = Math.min(slides.length - 1, Math.max(0, index));
    if (current !== target) {
      const previousSlide = slides[current];
      const focusInSlide = previousSlide?.contains(document.activeElement);
      const focusInDots = dotsBox.contains(document.activeElement);
      if (previousSlide) {
        previousSlide.querySelectorAll('video, audio').forEach(media => media.pause());
        previousSlide.classList.remove('active');
        dots[current].classList.remove('on');
        dots[current].removeAttribute('aria-current');
      }
      current = target;
      slides[current].classList.add('active');
      dots[current].classList.add('on');
      dots[current].setAttribute('aria-current', 'page');
      counter.textContent = (current + 1) + ' / ' + slides.length;
      jump.value = String(current);
      prev.disabled = current === 0;
      next.disabled = current === slides.length - 1;
      if (focusInSlide) slides[current].querySelector('h1, h2').focus({preventScroll: true});
      if (focusInDots) dots[current].focus({preventScroll: true});
      window.scrollTo({top: 0, behavior: 'instant'});
    }
    const url = new URL(location.href);
    url.hash = String(current + 1);
    if (url.href !== location.href) history.replaceState(null, '', url);
  }

  function fromHash() {
    const match = /^#(\d+)$/.exec(location.hash);
    show(match ? Number(match[1]) - 1 : 0);
  }
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  jump.addEventListener('change', () => show(Number(jump.value)));
  window.addEventListener('hashchange', fromHash);
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest('video, audio, input, select, textarea, [contenteditable="true"]')) return;
    if (event.key === ' ' && event.target.closest('button, a, summary')) return;
    switch (event.key) {
      case 'ArrowRight': case 'PageDown': case ' ': event.preventDefault(); show(current + 1); break;
      case 'ArrowLeft': case 'PageUp': event.preventDefault(); show(current - 1); break;
      case 'Home': event.preventDefault(); show(0); break;
      case 'End': event.preventDefault(); show(slides.length - 1); break;
    }
  });

  function changeSize(step) {
    fontSize = Math.min(22, Math.max(14, fontSize + step));
    document.documentElement.style.setProperty('--fs', fontSize + 'px');
    smaller.disabled = fontSize === 14;
    larger.disabled = fontSize === 22;
  }
  smaller.addEventListener('click', () => changeSize(-1));
  larger.addEventListener('click', () => changeSize(1));

  const checks = [...document.querySelectorAll('[data-review]')];
  function updateReview() {
    const count = checks.filter(box => box.checked).length;
    const status = count === checks.length ? ' · 최종 시사 완료' : ' 확인';
    document.getElementById('review-count').textContent = count + ' / ' + checks.length + status;
  }
  checks.forEach(box => box.addEventListener('change', updateReview));
  updateReview();
  setTheme(new URLSearchParams(location.search).get('theme'));
  // The HTML shows the cover before JavaScript loads, including on bookmarked pages.
  document.querySelector('.slide.active')?.classList.remove('active');
  fromHash();
})();
