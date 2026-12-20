
document.addEventListener("DOMContentLoaded", function () {

  // COVER OPENING
  var cover = document.getElementById("cover-screen");

  function openInvite() {
    if (!cover) return;

    cover.classList.add("opened");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
  }

  if (cover) {
    cover.addEventListener("click", openInvite);

    cover.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openInvite();
      }
    });
  }

  // COUNTDOWN
  var EVENT = new Date("2027-01-06T00:00:00+05:30").getTime();

  var cd = {
    d: document.getElementById("cd-d"),
    h: document.getElementById("cd-h"),
    m: document.getElementById("cd-m"),
    s: document.getElementById("cd-s")
  };

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {
    if (!cd.d || !cd.h || !cd.m || !cd.s) return;

    var t = Math.max(0, EVENT - Date.now());

    cd.d.textContent = pad(Math.floor(t / 86400000));
    cd.h.textContent = pad(Math.floor(t % 86400000 / 3600000));
    cd.m.textContent = pad(Math.floor(t % 3600000 / 60000));
    cd.s.textContent = pad(Math.floor(t % 60000 / 1000));
  }

  tick();
  setInterval(tick, 1000);

  // SHOW INVITATION CONTENT
  var items = document.querySelectorAll(".reveal");

  items.forEach(function (el) {
    el.classList.add("visible");
  });

});
