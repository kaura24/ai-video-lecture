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
