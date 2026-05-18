// ============================================
// INJINARY — Marketplace
// ============================================

(function () {
  'use strict';

  var grid = document.getElementById('mp-grid');
  var emptyState = document.getElementById('mp-empty');
  var searchInput = document.getElementById('mp-search');
  var filtersContainer = document.getElementById('mp-filters');

  // Exit early if not on marketplace page
  if (!grid) return;

  var apps = [];
  var activeCategory = 'all';
  var searchQuery = '';

  // --- Fetch apps ---
  fetch('marketplace/index.json')
    .then(function (res) { return res.json(); })
    .then(function (data) {
      apps = data;
      render();
    })
    .catch(function () {
      grid.innerHTML = '<p class="mp-error">Could not load apps. Try refreshing the page.</p>';
    });

  // --- Render ---
  function render() {
    var filtered = apps.filter(function (app) {
      var matchesCategory = activeCategory === 'all' || app.category === activeCategory;
      var matchesSearch = !searchQuery ||
        app.name.toLowerCase().includes(searchQuery) ||
        app.tagline.toLowerCase().includes(searchQuery) ||
        app.description.toLowerCase().includes(searchQuery) ||
        app.tags.some(function (t) { return t.includes(searchQuery); });
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = filtered.map(function (app) {
      var initial = app.name.charAt(0).toUpperCase();
      var statusClass = 'status-' + app.status;
      var tagsHtml = app.tags.map(function (t) {
        return '<span class="mp-card-tag">' + escapeHtml(t) + '</span>';
      }).join('');
      var openAppHtml = app.url
        ? '<button type="button" class="mp-card-open" data-url="' + escapeHtml(app.url) + '">Open app ↗</button>'
        : '';

      return (
        '<a href="' + escapeHtml(app.repo) + '" class="mp-card" target="_blank" rel="noopener noreferrer">' +
          '<div class="mp-card-icon">' +
            '<span class="mp-card-initial">' + initial + '</span>' +
          '</div>' +
          '<div class="mp-card-body">' +
            '<h3 class="mp-card-name">' + escapeHtml(app.name) + '</h3>' +
            '<p class="mp-card-tagline">' + escapeHtml(app.tagline) + '</p>' +
            '<div class="mp-card-meta">' +
              '<span class="mp-card-category">' + escapeHtml(app.category) + '</span>' +
              '<span class="mp-card-status ' + statusClass + '">' + escapeHtml(app.status) + '</span>' +
              '<span class="mp-card-author">by ' + escapeHtml(app.author) + '</span>' +
              openAppHtml +
            '</div>' +
            '<div class="mp-card-tags">' + tagsHtml + '</div>' +
          '</div>' +
        '</a>'
      );
    }).join('');
  }

  // --- Open-app button (inside card, must not trigger card link) ---
  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('.mp-card-open');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    window.open(btn.getAttribute('data-url'), '_blank', 'noopener,noreferrer');
  });

  // --- Filter by category ---
  if (filtersContainer) {
    filtersContainer.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-category]');
      if (!btn) return;

      activeCategory = btn.getAttribute('data-category');

      filtersContainer.querySelectorAll('.tag').forEach(function (t) {
        t.classList.remove('tag-active');
      });
      btn.classList.add('tag-active');

      render();
    });
  }

  // --- Search ---
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value.trim().toLowerCase();
      render();
    });
  }

  // --- Escape HTML ---
  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }
})();
