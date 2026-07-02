// =========================================================
// GAMESWATCH — shared site behaviour
// =========================================================

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Mobile nav toggle ---- */
  var toggle = document.querySelector('.nav__toggle');
  var links = document.querySelector('.nav__links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('is-open');
      var expanded = links.classList.contains('is-open');
      toggle.setAttribute('aria-expanded', expanded);
    });
  }

  /* ---- Mark active nav link based on current page ---- */
  var here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav__links a').forEach(function (a) {
    var target = a.getAttribute('href');
    if (target === here || (here === '' && target === 'index.html')) {
      a.classList.add('is-active');
    }
  });

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-item__q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var wasOpen = item.classList.contains('is-open');
      // close siblings for a clean single-open accordion
      item.parentElement.querySelectorAll('.faq-item.is-open').forEach(function (i) {
        i.classList.remove('is-open');
      });
      if (!wasOpen) item.classList.add('is-open');
    });
  });

  /* ---- Gallery lightbox ---- */
  var lightbox = document.querySelector('.gallery-lightbox');
  if (lightbox) {
    var lbTitle = lightbox.querySelector('[data-lb-title]');
    var lbCaption = lightbox.querySelector('[data-lb-caption]');
    document.querySelectorAll('.gallery-item').forEach(function (item) {
      item.addEventListener('click', function () {
        lbTitle.textContent = item.dataset.title || '';
        lbCaption.textContent = item.dataset.caption || '';
        lightbox.classList.add('is-open');
      });
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.closest('.gallery-lightbox__close')) {
        lightbox.classList.remove('is-open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') lightbox.classList.remove('is-open');
    });
  }

  /* ---- Athlete data + modal + filters (athletes.html) ---- */
  var athleteGrid = document.querySelector('[data-athlete-grid]');
  if (athleteGrid && window.ATHLETES) {
    var searchInput = document.querySelector('[data-athlete-search]');
    var sportSelect = document.querySelector('[data-athlete-sport]');
    var modalOverlay = document.querySelector('.modal-overlay');

    function renderAthletes(list) {
      athleteGrid.innerHTML = '';
      if (!list.length) {
        athleteGrid.innerHTML = '<p style="grid-column:1/-1;color:var(--slate-60)">No athletes match that search. Try a different name or sport.</p>';
        return;
      }
      list.forEach(function (a) {
        var card = document.createElement('div');
        card.className = 'athlete-card';
        card.tabIndex = 0;
        card.innerHTML =
          '<div class="athlete-card__photo">' + a.initials + '</div>' +
          '<div class="athlete-card__body">' +
            '<div class="athlete-card__name">' + a.name + '</div>' +
            '<div class="athlete-card__meta">' + a.sport + ' &middot; ' + a.country + '</div>' +
            '<p class="athlete-card__desc">' + a.blurb + '</p>' +
          '</div>';
        card.addEventListener('click', function () { openAthleteModal(a); });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') openAthleteModal(a);
        });
        athleteGrid.appendChild(card);
      });
    }

    function openAthleteModal(a) {
      if (!modalOverlay) return;
      modalOverlay.querySelector('[data-m-sport]').textContent = a.sport;
      modalOverlay.querySelector('[data-m-name]').textContent = a.name;
      modalOverlay.querySelector('[data-m-country]').textContent = a.country;
      modalOverlay.querySelector('[data-m-dob]').textContent = a.dob;
      modalOverlay.querySelector('[data-m-height]').textContent = a.height;
      modalOverlay.querySelector('[data-m-medals]').textContent = a.medals;
      modalOverlay.querySelector('[data-m-best]').textContent = a.best;
      modalOverlay.querySelector('[data-m-bio]').textContent = a.bio;
      modalOverlay.classList.add('is-open');
    }

    function applyFilters() {
      var q = (searchInput && searchInput.value || '').toLowerCase().trim();
      var sport = (sportSelect && sportSelect.value) || 'all';
      var filtered = window.ATHLETES.filter(function (a) {
        var matchesQ = !q || a.name.toLowerCase().indexOf(q) > -1 || a.country.toLowerCase().indexOf(q) > -1;
        var matchesSport = sport === 'all' || a.sport === sport;
        return matchesQ && matchesSport;
      });
      renderAthletes(filtered);
    }

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (sportSelect) sportSelect.addEventListener('change', applyFilters);
    renderAthletes(window.ATHLETES);

    if (modalOverlay) {
      modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay || e.target.closest('.modal__close')) {
          modalOverlay.classList.remove('is-open');
        }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') modalOverlay.classList.remove('is-open');
      });
    }
  }

  /* ---- Records table filter (statistics.html) ---- */
  var recordSearch = document.querySelector('[data-record-search]');
  if (recordSearch) {
    var rows = document.querySelectorAll('[data-record-row]');
    recordSearch.addEventListener('input', function () {
      var q = recordSearch.value.toLowerCase().trim();
      rows.forEach(function (row) {
        row.style.display = row.textContent.toLowerCase().indexOf(q) > -1 ? '' : 'none';
      });
    });
  }

  /* ---- Scoreboard countdown (index.html) ---- */
  var countdownEl = document.querySelector('[data-countdown]');
  if (countdownEl) {
    var target = new Date(countdownEl.dataset.countdown).getTime();
    function tick() {
      var diff = target - Date.now();
      if (diff <= 0) { countdownEl.textContent = 'Underway'; return; }
      var d = Math.floor(diff / 86400000);
      countdownEl.textContent = d + ' days';
    }
    tick();
    setInterval(tick, 3600000);
  }

});
