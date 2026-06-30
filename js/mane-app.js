/**
 * Mane Group — app core: auth (demo), roles, notifications, SEO helpers
 * Production: replace localStorage session with API + JWT + refresh tokens.
 */
(function (global) {
  var SESSION_KEY = 'mane_session';
  var NOTIFY_KEY = 'mane_notifications';
  var FAV_KEY = 'mane_favorites';
  var RECENT_KEY = 'mane_recent';

  var ROLE_DASHBOARDS = {
    customer: 'dashboard/customer.html',
    owner: 'dashboard/owner.html',
    rider: 'dashboard/rider.html',
    fleet_manager: 'dashboard/fleet-manager.html',
    agent: 'dashboard/agent.html',
    admin: 'dashboard/admin.html'
  };

  var ROLE_LABELS = {
    customer: 'Customer',
    owner: 'Car Owner',
    rider: 'Logistics Rider',
    fleet_manager: 'Fleet Manager',
    agent: 'Agent / Broker',
    admin: 'Administrator'
  };

  function getSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function setSession(data) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(data));
  }

  function login(email, role, name) {
    var session = {
      email: email,
      role: role,
      name: name || email.split('@')[0],
      loggedInAt: Date.now()
    };
    setSession(session);
    addNotification('Welcome back, ' + session.name + '!', 'account');
    return session;
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    var base = pathPrefix();
    window.location.href = base + 'auth/login.html';
  }

  function pathPrefix() {
    var depth = (window.location.pathname.match(/\//g) || []).length;
    var inSub = window.location.pathname.includes('/dashboard/') ||
      window.location.pathname.includes('/auth/') ||
      window.location.pathname.includes('/logistics/') ||
      window.location.pathname.includes('/marketplace/');
    if (!inSub) return '';
    return window.location.pathname.includes('/dashboard/') ||
      window.location.pathname.includes('/auth/') ||
      window.location.pathname.includes('/logistics/') ||
      window.location.pathname.includes('/marketplace/') ? '../' : '';
  }

  function resolvePath(rel) {
    return pathPrefix() + rel;
  }

  function requireAuth(allowedRoles) {
    var s = getSession();
    if (!s) {
      window.location.href = resolvePath('auth/login.html?redirect=' + encodeURIComponent(window.location.pathname));
      return null;
    }
    if (allowedRoles && allowedRoles.length && allowedRoles.indexOf(s.role) === -1) {
      window.location.href = resolvePath(ROLE_DASHBOARDS[s.role] || 'index.html');
      return null;
    }
    return s;
  }

  function getNotifications() {
    try {
      return JSON.parse(localStorage.getItem(NOTIFY_KEY) || '[]');
    } catch (e) { return []; }
  }

  function saveNotifications(list) {
    localStorage.setItem(NOTIFY_KEY, JSON.stringify(list.slice(0, 50)));
  }

  function addNotification(message, type) {
    var list = getNotifications();
    list.unshift({
      id: Date.now(),
      message: message,
      type: type || 'info',
      read: false,
      at: new Date().toISOString()
    });
    saveNotifications(list);
    updateNotifyBadge();
  }

  function markAllRead() {
    var list = getNotifications().map(function (n) {
      n.read = true;
      return n;
    });
    saveNotifications(list);
    updateNotifyBadge();
  }

  function unreadCount() {
    return getNotifications().filter(function (n) { return !n.read; }).length;
  }

  function updateNotifyBadge() {
    var el = document.getElementById('nav-notify-badge');
    var count = unreadCount();
    if (!el) return;
    if (count > 0) {
      el.textContent = count > 9 ? '9+' : count;
      el.style.display = 'flex';
    } else {
      el.style.display = 'none';
    }
  }

  function toggleNotifyDrawer() {
    var drawer = document.getElementById('notify-drawer');
    var overlay = document.getElementById('notify-overlay');
    if (!drawer) return;
    drawer.classList.toggle('open');
    overlay && overlay.classList.toggle('open');
    if (drawer.classList.contains('open')) renderNotifications();
  }

  function renderNotifications() {
    var list = document.getElementById('notify-list');
    if (!list) return;
    var items = getNotifications();
    if (!items.length) {
      list.innerHTML = '<p class="text-muted" style="font-size:0.85rem">No notifications yet.</p>';
      return;
    }
    list.innerHTML = items.map(function (n) {
      return '<div class="notify-item' + (n.read ? '' : ' unread') + '">' +
        '<div style="font-size:0.72rem;color:#666;margin-bottom:0.25rem">' + new Date(n.at).toLocaleString() + '</div>' +
        n.message + '</div>';
    }).join('');
    markAllRead();
  }

  function initShell() {
    var session = getSession();
    var signIn = document.getElementById('nav-sign-in');
    var userWrap = document.getElementById('nav-user-wrap');
    var dashLink = document.getElementById('nav-dashboard-link');
    var userName = document.getElementById('nav-user-name');

    if (session && userWrap) {
      if (signIn) signIn.classList.add('hidden');
      userWrap.classList.remove('hidden');
      userWrap.style.display = 'flex';
      if (dashLink) dashLink.href = resolvePath(ROLE_DASHBOARDS[session.role] || 'index.html');
      if (userName) userName.textContent = session.name;
    }

    updateNotifyBadge();

    document.getElementById('nav-notify-btn')?.addEventListener('click', toggleNotifyDrawer);
    document.getElementById('notify-close')?.addEventListener('click', toggleNotifyDrawer);
    document.getElementById('notify-overlay')?.addEventListener('click', toggleNotifyDrawer);
    document.getElementById('nav-logout-btn')?.addEventListener('click', logout);
  }

  function getFavorites() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch (e) { return []; }
  }

  function toggleFavorite(id) {
    var favs = getFavorites();
    var i = favs.indexOf(id);
    if (i === -1) favs.push(id);
    else favs.splice(i, 1);
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
    return favs.indexOf(id) !== -1;
  }

  function addRecent(id) {
    var r = getRecent().filter(function (x) { return x !== id; });
    r.unshift(id);
    localStorage.setItem(RECENT_KEY, JSON.stringify(r.slice(0, 10)));
  }

  function getRecent() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch (e) { return []; }
  }

  function initTabs(container) {
    var root = container || document;
    root.querySelectorAll('[data-tabs]').forEach(function (wrap) {
      var btns = wrap.querySelectorAll('.tab-btn');
      var panels = wrap.querySelectorAll('.tab-panel');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.dataset.tab;
          btns.forEach(function (b) { b.classList.toggle('active', b === btn); });
          panels.forEach(function (p) {
            p.classList.toggle('active', p.id === 'tab-' + id);
          });
        });
      });
    });
  }

  function initCardObserver() {
    if (!('IntersectionObserver' in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.card, .listing-card, .module-card').forEach(function (card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      observer.observe(card);
    });
  }

  function initMobileNav() {
    document.querySelector('.mobile-menu-btn')?.addEventListener('click', function () {
      document.getElementById('site-nav')?.classList.toggle('open');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initShell();
    initMobileNav();
    initTabs();
    initCardObserver();
  });

  global.ManeApp = {
    getSession: getSession,
    login: login,
    logout: logout,
    requireAuth: requireAuth,
    resolvePath: resolvePath,
    pathPrefix: pathPrefix,
    ROLE_DASHBOARDS: ROLE_DASHBOARDS,
    ROLE_LABELS: ROLE_LABELS,
    addNotification: addNotification,
    getNotifications: getNotifications,
    toggleFavorite: toggleFavorite,
    getFavorites: getFavorites,
    addRecent: addRecent,
    getRecent: getRecent,
    initTabs: initTabs
  };
})(window);
