document.addEventListener('DOMContentLoaded', () => {
  const routes = {
    home: 'index.html', // stays on current page
    start: 'index2.html',
    stories: 'stories.html',
    explore: 'explore.html',
    about: 'about.html',
    mars: 'mars.html',
    moon: 'moon.html'
  };

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const key = el.getAttribute('data-nav');
      const dest = routes[key];

      if (!dest) {
        // "Home" — no navigation needed
        return;
      }

      window.location.href = dest;
    });
  });
});
