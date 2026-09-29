document.addEventListener('DOMContentLoaded', () => {
  const routes = {
    home: 'index.html',
    start: 'index2.html',
    stories: 'stories.html',
    explore: 'explore.html',
    about: 'about.html'
  };

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const key = el.getAttribute('data-nav');
      const dest = routes[key];
      if (dest) {
        window.location.href = dest;
      }
    });
  });
});