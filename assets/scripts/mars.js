document.addEventListener('DOMContentLoaded', () => {
  /* ---------- PAGE NAVIGATION ---------- */
  const routes = {
    home: 'index.html',
    start: 'index2.html',
    stories: 'stories.html',
    explore: 'explore.html',
    about: 'about.html'
  };

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const dest = routes[el.getAttribute('data-nav')];
      if (dest) window.location.href = dest;
    });
  });

  /* ---------- MISSION MODAL ---------- */
  const missions = {
    sojourner: {
      title: 'Sojourner Rover',
      location: 'Ares Vallis',
      mission: 'Mars Pathfinder (1997)',
      body: 'Explore the story of Sojourner, the first successful Mars rover, which explored the surface of Ares Vallis and studied Martian rocks and soil.'
    },
    perseverance: {
      title: 'Perseverance Rover',
      location: 'Jezero Crater',
      mission: 'Mars 2020',
      body: 'Explore the story of the rover searching for signs of ancient microbial life and collecting samples for future return to Earth.'
    },
    curiosity: {
      title: 'Curiosity Rover',
      location: 'Gale Crater',
      mission: 'Mars Science Laboratory (2012)',
      body: 'Explore the story of the rover that has been studying Mars\' climate and geology for over a decade.'
    },
    opportunity: {
      title: 'Opportunity Rover',
      location: 'Endeavour Crater',
      mission: 'Mars Exploration Rover (2004)',
      body: 'Explore the story of the rover that outlasted its planned 90-day mission by nearly 15 years.'
    }
  };

  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');
  const titleEl = document.getElementById('modalTitle');
  const locationEl = document.getElementById('modalLocation');
  const missionEl = document.getElementById('modalMission');
  const bodyEl = document.getElementById('modalBody');

  function openModal(key) {
    const data = missions[key];
    if (!data) return;
    titleEl.textContent = data.title;
    locationEl.textContent = data.location;
    missionEl.textContent = data.mission;
    bodyEl.textContent = data.body;
    overlay.classList.add('open');
  }

  function closeModal() {
    overlay.classList.remove('open');
  }

  document.querySelectorAll('.marker').forEach((marker) => {
    marker.addEventListener('click', () => {
      const mission = marker.dataset.mission;
      if (mission === 'sojourner') {
        window.location.href = 'scene1.html';
      } else {
        openModal(mission);
      }
    });
  });

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
