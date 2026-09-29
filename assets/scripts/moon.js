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
    apollo17: {
      title: 'Apollo 17',
      location: 'Taurus–Littrow Valley',
      mission: 'Apollo 17',
      body: 'Explore the story of the last crewed mission to the Moon and the lunar rover left behind on the surface.'
    },
    lunarmodule: {
      title: 'Lunar Module',
      location: 'Oceanus Procellarum',
      mission: 'Chang\'e 5',
      body: 'Explore the story of the lander and ascent vehicle that helped return lunar samples to Earth.'
    },
    apollo15: {
      title: 'Apollo 15',
      location: 'Hadley–Apennine',
      mission: 'Apollo 15',
      body: 'Explore the story of the first mission to use a lunar roving vehicle to explore the surface.'
    },
    lro: {
      title: 'LRO',
      location: 'Lunar Orbit',
      mission: 'Lunar Reconnaissance Orbiter',
      body: 'Explore the story of the orbiter that has been mapping the Moon\'s surface in detail since 2009.'
    },
    chandrayaan3: {
      title: 'Chandrayaan-3',
      location: 'Lunar South Pole',
      mission: 'Chandrayaan-3',
      body: 'Explore the story of the lander that made the first successful soft landing near the Moon\'s south pole.'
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
    marker.addEventListener('click', () => openModal(marker.dataset.mission));
  });

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
