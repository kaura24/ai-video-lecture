(() => {
  function select(buttons, selected) {
    buttons.forEach(button => {
      button.setAttribute("aria-pressed", String(button === selected));
    });
  }

  document.querySelectorAll(".st-comparison").forEach(slide => {
    const choices = slide.querySelectorAll("[data-st-choice]");
    const title = slide.querySelector("[data-st-selected]");
    const note = slide.querySelector("#st-choice-note");
    choices.forEach(button => {
      button.addEventListener("click", () => {
        select(choices, button);
        title.textContent = button.dataset.stChoice + "안 구도";
        note.textContent = button.dataset.stNote;
      });
    });
  });

  document.querySelectorAll(".st-focus-layout").forEach(layout => {
    const choices = layout.querySelectorAll("[data-st-focus]");
    const title = layout.querySelector("[data-st-focus-title]");
    const note = layout.querySelector("[data-st-focus-copy]");
    choices.forEach(button => {
      button.addEventListener("click", () => {
        select(choices, button);
        layout.dataset.stMode = button.dataset.stFocus;
        title.textContent = button.dataset.stTitle;
        note.textContent = button.dataset.stNote;
      });
    });
  });

  document.querySelectorAll(".st-editor").forEach(editor => {
    const cuts = editor.querySelectorAll("[data-st-cut]");
    const segments = editor.querySelectorAll("[data-st-segment]");
    const time = editor.querySelector("[data-st-cut-time]");
    const note = editor.querySelector("[data-st-cut-copy]");
    cuts.forEach(button => {
      button.addEventListener("click", () => {
        select(cuts, button);
        const id = button.dataset.stCut;
        segments.forEach(segment => {
          segment.classList.toggle("st-track-on", segment.dataset.stSegment === id);
        });
        time.textContent = id.toUpperCase() + " · " + button.dataset.stPosition;
        note.textContent = button.dataset.stNote;
      });
    });
  });
})();

(() => {
  const plan = document.querySelector('.planning-page');
  const tabs = [...plan.querySelectorAll('[role="tab"]')];
  const panels = [...plan.querySelectorAll('[role="tabpanel"]')];

  function showFilms() {
    for (const panel of panels) {
      const choice = panel.querySelector('input:checked');
      if (!choice) continue; // 라디오가 없는 패널(신 순서 등)은 건너뛴다
      for (const film of panel.querySelectorAll('[data-plan-film]')) {
        film.hidden = film.dataset.planFilm !== choice.value;
        if (panel.hidden || film.hidden) {
          film.querySelectorAll('video').forEach(video => { if (!video.paused) video.pause(); });
          film.querySelectorAll('.plan-reference[open]').forEach(reference => { reference.open = false; });
        }
      }
    }
  }

  function selectTab(tab) {
    for (const button of tabs) {
      const selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    }
    showFilms();
  }

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      let target;
      switch (event.key) {
        case 'ArrowLeft': target = tabs[(index + tabs.length - 1) % tabs.length]; break;
        case 'ArrowRight': target = tabs[(index + 1) % tabs.length]; break;
        case 'Home': target = tabs[0]; break;
        case 'End': target = tabs[tabs.length - 1]; break;
        default: return;
      }
      event.preventDefault();
      selectTab(target);
      target.focus();
    });
  }
  for (const reference of plan.querySelectorAll('.plan-reference')) {
    const excerpt = reference.querySelector('.plan-excerpt');
    const switchPlayer = reference.querySelector('button');
    const frame = document.createElement('iframe');
    frame.title = reference.querySelector('summary')?.textContent || reference.querySelector('strong')?.textContent || '참고 자료';
    frame.allowFullscreen = true;

    function useExcerpt() {
      frame.remove();
      excerpt.hidden = false;
      switchPlayer.textContent = '전체 게시물 보기';
    }
    switchPlayer.addEventListener('click', () => {
      if (excerpt.hidden) return useExcerpt();
      if (!excerpt.paused) excerpt.pause();
      excerpt.hidden = true;
      frame.src = reference.querySelector('a').href + '/embed';
      excerpt.after(frame);
      switchPlayer.textContent = '발췌본으로 돌아가기';
    });
    reference.addEventListener('toggle', () => {
      if (reference.open) {
        const mainFilm = reference.closest('figure').querySelector('video');
        if (!mainFilm.paused) mainFilm.pause();
      } else {
        if (!excerpt.paused) excerpt.pause();
        useExcerpt();
      }
    });
  }
  plan.addEventListener('play', event => {
    for (const video of plan.querySelectorAll('video')) {
      if (video !== event.target && !video.paused) video.pause();
    }
    for (const reference of plan.querySelectorAll('.plan-reference[open]')) {
      if (!reference.contains(event.target)) reference.open = false;
    }
  }, true);
  plan.addEventListener('change', showFilms);
  showFilms();
})();
