/* Amer Karim — Creative Studio template
   Small behaviours only: nav, filtering, counters, reveal, form check. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* mobile navigation */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('primaryNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* work filtering */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.tile'));
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) {
        c.classList.remove('is-active');
        c.setAttribute('aria-selected', 'false');
      });
      chip.classList.add('is-active');
      chip.setAttribute('aria-selected', 'true');
      var want = chip.getAttribute('data-filter');
      tiles.forEach(function (tile) {
        var show = want === 'all' || tile.getAttribute('data-cat') === want;
        tile.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* counters */
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    var start = null;
    var duration = 1400;
    function step(now) {
      if (start === null) start = now;
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* reveal + counters on first view */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var nums = Array.prototype.slice.call(document.querySelectorAll('.num'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        if (entry.target.classList.contains('reveal')) entry.target.classList.add('in');
        if (entry.target.classList.contains('num')) runCounter(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    reveals.forEach(function (el) { io.observe(el); });
    nums.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
    nums.forEach(runCounter);
  }

  /* skill bars */
  var bars = Array.prototype.slice.call(document.querySelectorAll('.bar i'));
  window.setTimeout(function () {
    bars.forEach(function (bar) { bar.style.width = bar.style.getPropertyValue('--v') || '0%'; });
  }, 300);

  /* back to top */
  var toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* contact form: validate, then hand the brief to the mail app */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var brief = form.elements.brief.value.trim();
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (!name || !emailOk || brief.length < 10) {
        note.className = 'form-note err';
        note.textContent = !name
          ? 'Add a name so the reply has someone to go to.'
          : (!emailOk ? 'That email address does not look complete.' : 'Give the brief a sentence or two.');
        return;
      }
      note.className = 'form-note ok';
      note.textContent = 'Opening your mail app with the brief filled in.';
      var subject = encodeURIComponent('Project brief from ' + name);
      var body = encodeURIComponent(brief + '\n\n— ' + name + ' (' + email + ')');
      window.location.href = 'mailto:amerkarimahmed114@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
