(() => {
  const explorer = document.querySelector('[data-research-explorer]');
  const topicLinks = [...explorer.querySelectorAll('[data-research-topic]')];
  const topicPanels = [...explorer.querySelectorAll('[data-topic-panel]')];
  const paperPreviews = [...explorer.querySelectorAll('[data-paper-preview]')];
  const overview = explorer.querySelector('[data-research-overview]');

  function showTopic(topicId) {
    topicPanels.forEach(panel => {
      panel.hidden = panel.id !== topicId;
    });
    topicLinks.forEach(link => {
      const selected = link.hash === `#${topicId}`;
      link.setAttribute('aria-expanded', String(selected));
      link.classList.toggle('is-selected', selected);
    });
    overview.hidden = topicPanels.some(panel => !panel.hidden);
  }

  function showHashTopic() {
    showTopic(window.location.hash.slice(1));
  }

  explorer.classList.add('is-interactive');
  paperPreviews.forEach(preview => {
    preview.hidden = true;
  });

  topicLinks.forEach(link => {
    link.addEventListener('click', () => {
      showTopic(link.hash.slice(1));
    });
  });

  explorer.querySelectorAll('[data-research-paper]').forEach(button => {
    button.addEventListener('click', () => {
      const panel = button.closest('[data-topic-panel]');
      const previewId = button.getAttribute('aria-controls');

      panel.querySelectorAll('[data-paper-preview]').forEach(preview => {
        preview.hidden = preview.id !== previewId;
      });
      panel.querySelectorAll('[data-research-paper]').forEach(paperButton => {
        const selected = paperButton === button;
        paperButton.setAttribute('aria-expanded', String(selected));
        paperButton.classList.toggle('is-selected', selected);
      });
      panel.querySelector('.research-preview-prompt').hidden = true;
    });
  });

  window.addEventListener('hashchange', showHashTopic);
  showHashTopic();
})();
