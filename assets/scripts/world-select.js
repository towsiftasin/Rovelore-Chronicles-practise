document.addEventListener('DOMContentLoaded', () => {
  const routes = { home: 'index.html', start: 'index2.html', stories: 'stories.html', explore: 'explore.html', about: 'about.html', mars: 'mars.html', moon: 'moon.html' };
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const dest = routes[el.getAttribute('data-nav')];
      if (dest) window.location.href = dest;
    });
  });
});
