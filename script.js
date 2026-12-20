
(function () {
  // Cover opening
  var cover = document.getElementById('cover-screen');

  function openInvite() {
    cover.classList.add('opened');
    document.body.classList.remove('locked');
    window.scrollTo(0, 0);
  }

  cover.addEventListener('click', openInvite);

  cover.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openInvite();
    }
  });

  // Countdown: 6 January 2027, India time
  var EVENT = new Date('2027-01-06T00:00:00+05:30').getTime();

  var cd = {
    d: document.getElementById('cd-d'),
    h: document.getElementById('cd-h'),
    m: document.getElementById('cd-m'),
    s: document.getElementById('cd-s')
  };

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function tick() {
    var t = Math.max(0, EVENT - Date.now());

    cd.d.textContent = pad(Math.floor(t / 864e5));
    cd.h.textContent = pad(Math.floor(t % 864e5 / 36e5));
    cd.m.textContent = pad(Math.floor(t % 36e5 / 6e4));
    cd.s.textContent = pad(Math.floor(t % 6e4 / 1e3));
  }

  tick();
  setInterval(tick, 1000);

  // Scroll reveal animations
  var items = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add('visible');
    });
  }
})();
