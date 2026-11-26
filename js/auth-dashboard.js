/**
 * auth-dashboard.js
 * Handles: login modal, JWT session, auth guard for dashboard tab,
 * and loading live data into the artist dashboard.
 */

(function () {
  'use strict';

  // ─── State ─────────────────────────────────────────────────────────────────
  let currentUser = null;   // { id, email, role }
  let currentArtist = null; // artist profile from API

  // ─── Boot ──────────────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    injectLoginModal();
    injectDashboardLoginWall();
    checkSession();
    bindDashboardTab();
  });

  // ─── Session check on page load ────────────────────────────────────────────
  async function checkSession() {
    const token = getToken();
    if (!token) {
      showLoginWall();
      return;
    }
    // Try to load artist profile; if token expired, refresh it first
    try {
      await loadDashboard();
    } catch (err) {
      if (err.status === 401) {
        const refreshed = await tryRefreshToken();
        if (refreshed) await loadDashboard();
        else { clearToken(); showLoginWall(); }
      }
    }
  }

  async function tryRefreshToken() {
    try {
      const res = await fetch(`${API_BASE}/auth/refresh`, { method: 'POST', credentials: 'include' });
      const json = await res.json();
      if (json.success && json.token) { saveToken(json.token); return true; }
      return false;
    } catch { return false; }
  }

  // ─── Dashboard tab click guard ─────────────────────────────────────────────
  function bindDashboardTab() {
    const tabLinks = document.querySelectorAll('[data-tab="dashboard"], [href="#dashboard"]');
    tabLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (!getToken()) {
          setTimeout(() => openLoginModal(), 100);
        }
      });
    });
  }

  // ─── Load & render dashboard data ──────────────────────────────────────────
  async function loadDashboard() {
    const token = getToken();
    const headers = { 'Authorization': `Bearer ${token}` };

    const [profileRes, statsRes, enquiriesRes] = await Promise.all([
      fetch(`${API_BASE}/dashboard/me`, { headers, credentials: 'include' }),
      fetch(`${API_BASE}/dashboard/stats`, { headers, credentials: 'include' }),
      fetch(`${API_BASE}/dashboard/enquiries`, { headers, credentials: 'include' }),
    ]);

    if (profileRes.status === 401) throw { status: 401 };

    const profile = await profileRes.json();
    const stats   = statsRes.ok   ? await statsRes.json()   : null;
    const enquiries = enquiriesRes.ok ? await enquiriesRes.json() : null;

    if (!profile.success) { showLoginWall(); return; }

    currentArtist = profile.data;
    renderDashboard(profile.data, stats?.data, enquiries?.data || []);
    hideDashboardLoginWall();
  }

  // ─── Render dashboard with real data ───────────────────────────────────────
  function renderDashboard(artist, stats, enquiries) {
    // Top bar
    const initials = artist.displayName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    safeSet('dash-avatar-initials', initials);
    safeSet('dash-artist-name', artist.displayName + ' • Artist Dashboard');
    safeSet('dash-artist-meta', `${artist.artForm} • ${artist.state} • ${artist.isVerified ? '✓ Verified' : '⏳ Pending Verification'}`);
    safeSet('dash-verified-badge', artist.isVerified ? 'Verified Artisan' : 'Under Review');

    // Stats cards
    if (stats) {
      safeSet('dash-stat-paintings', stats.paintings || 0);
      safeSet('dash-stat-enquiries', stats.enquiries || 0);
      safeSet('dash-stat-new-enquiries', `${stats.newEnquiries || 0} new`);
    }

    // Enquiries table
    const tbody = document.getElementById('dash-enquiries-tbody');
    if (tbody && enquiries.length > 0) {
      tbody.innerHTML = enquiries.map(e => `
        <tr>
          <td><strong>${esc(e.buyerName)}</strong></td>
          <td>${esc(e.artworkInterest)}</td>
          <td style="max-width:200px; font-size:0.88rem; color:#718096;">${esc(e.message || '—')}</td>
          <td>${formatDate(e.receivedAt)}</td>
          <td><span class="dash-status-pill ${e.status === 'new' ? 'available' : ''}">${capitalize(e.status)}</span></td>
        </tr>
      `).join('');
    } else if (tbody) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#a0aec0;padding:2rem;">No enquiries yet. Share your profile to get started!</td></tr>';
    }

    // Show logout button
    const logoutBtn = document.getElementById('dash-logout-btn');
    if (logoutBtn) logoutBtn.style.display = 'inline-flex';
  }

  // ─── Login Wall (shown inside dashboard section when not logged in) ─────────
  function injectDashboardLoginWall() {
    const dashSection = document.getElementById('dashboard');
    if (!dashSection) return;

    const wall = document.createElement('div');
    wall.id = 'dashboard-login-wall';
    wall.style.cssText = `
      display:flex; flex-direction:column; align-items:center; justify-content:center;
      min-height:400px; text-align:center; padding:3rem 1rem;
    `;
    wall.innerHTML = `
      <div style="font-size:4rem;margin-bottom:1rem;">🔐</div>
      <h3 style="font-size:1.6rem;font-weight:800;color:#1a202c;margin-bottom:0.5rem;">Artist Dashboard</h3>
      <p style="color:#718096;max-width:420px;margin-bottom:2rem;line-height:1.6;">
        This area is private and only accessible to registered artists.
        Please log in with your registered email and password to access your dashboard.
      </p>
      <button id="wall-login-btn" class="btn-primary-art" style="padding:12px 32px;">
        🔑 Login to Your Dashboard
      </button>
      <p style="margin-top:1rem;font-size:0.9rem;color:#a0aec0;">
        Not registered yet? <a href="#" data-switch-tab="sell" style="color:#e53e3e;font-weight:600;">Register as Artist →</a>
      </p>
    `;
    dashSection.querySelector('.container').prepend(wall);

    document.addEventListener('click', e => {
      if (e.target.id === 'wall-login-btn') openLoginModal();
    });
  }

  function showLoginWall() {
    const wall = document.getElementById('dashboard-login-wall');
    const content = document.querySelector('#dashboard .dashboard-top-bar');
    const stats   = document.querySelector('#dashboard .dashboard-stats-grid');
    const features = document.querySelector('#dashboard .dashboard-features-section');
    if (wall)     wall.style.display = 'flex';
    if (content)  content.style.display = 'none';
    if (stats)    stats.style.display = 'none';
    if (features) features.style.display = 'none';
  }

  function hideDashboardLoginWall() {
    const wall = document.getElementById('dashboard-login-wall');
    const content = document.querySelector('#dashboard .dashboard-top-bar');
    const stats   = document.querySelector('#dashboard .dashboard-stats-grid');
    const features = document.querySelector('#dashboard .dashboard-features-section');
    if (wall)     wall.style.display = 'none';
    if (content)  content.style.display = '';
    if (stats)    stats.style.display = '';
    if (features) features.style.display = '';
  }

  // ─── Login Modal ────────────────────────────────────────────────────────────
  function injectLoginModal() {
    const modal = document.createElement('div');
    modal.id = 'artist-login-modal';
    modal.style.cssText = `
      display:none; position:fixed; inset:0; background:rgba(0,0,0,0.6);
      z-index:9999; align-items:center; justify-content:center;
    `;
    modal.innerHTML = `
      <div style="background:#fff;border-radius:16px;padding:2.5rem;max-width:420px;width:90%;position:relative;box-shadow:0 20px 60px rgba(0,0,0,0.25);">
        <button id="login-modal-close" style="position:absolute;top:16px;right:18px;background:none;border:none;font-size:1.5rem;cursor:pointer;color:#718096;">&times;</button>
        <div style="text-align:center;margin-bottom:1.5rem;">
          <div style="font-size:2.5rem;margin-bottom:0.5rem;">🎨</div>
          <h3 style="font-size:1.4rem;font-weight:800;color:#1a202c;">Artist Login</h3>
          <p style="color:#718096;font-size:0.9rem;margin-top:4px;">Access your private artist dashboard</p>
        </div>
        <form id="artist-login-form">
          <div style="margin-bottom:1rem;">
            <label style="display:block;font-weight:600;margin-bottom:4px;font-size:0.9rem;">Email Address</label>
            <input type="email" id="login-email" required placeholder="your@email.com"
              style="width:100%;padding:10px 14px;border:1.5px solid #e2e8f0;border-radius:8px;font-size:0.95rem;box-sizing:border-box;">
          </div>
          <div style="margin-bottom:1.5rem;">
            <label style="display:block;font-weight:600;margin-bottom:4px;font-size:0.9rem;">Password</label>
            <input type="password" id="login-password" required placeholder="••••••••"
              style="width:100%;padding:10px 14px;border:1.5px solid #e2e8f0;border-radius:8px;font-size:0.95rem;box-sizing:border-box;">
          </div>
          <div id="login-error" style="display:none;padding:10px;background:#fee2e2;color:#991b1b;border-radius:8px;font-size:0.88rem;margin-bottom:1rem;"></div>
          <button type="submit" id="login-submit-btn"
            style="width:100%;padding:12px;background:linear-gradient(135deg,#c53030,#9b2c2c);color:white;border:none;border-radius:8px;font-size:1rem;font-weight:700;cursor:pointer;">
            Login to Dashboard →
          </button>
        </form>
        <p style="text-align:center;margin-top:1rem;font-size:0.85rem;color:#a0aec0;">
          Not registered? <a href="#" id="goto-register" style="color:#e53e3e;font-weight:600;">Register as Artist</a>
        </p>
      </div>
    `;
    document.body.appendChild(modal);

    // Open/close
    document.getElementById('login-modal-close').addEventListener('click', closeLoginModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeLoginModal(); });

    // Goto register tab
    document.getElementById('goto-register').addEventListener('click', e => {
      e.preventDefault();
      closeLoginModal();
      // Switch to sell tab
      const sellTab = document.querySelector('[data-tab="sell"]');
      if (sellTab) sellTab.click();
    });

    // Login form submit
    document.getElementById('artist-login-form').addEventListener('submit', async function (e) {
      e.preventDefault();
      const btn = document.getElementById('login-submit-btn');
      const errBox = document.getElementById('login-error');
      errBox.style.display = 'none';
      btn.disabled = true;
      btn.textContent = 'Logging in…';

      try {
        const result = await apiPost('/auth/login', {
          email:    document.getElementById('login-email').value,
          password: document.getElementById('login-password').value,
        });
        saveToken(result.token);
        closeLoginModal();
        // Switch to dashboard tab
        const dashTab = document.querySelector('[data-tab="dashboard"]');
        if (dashTab) dashTab.click();
        await loadDashboard();
      } catch (err) {
        errBox.textContent = err.message || 'Invalid email or password.';
        errBox.style.display = 'block';
      } finally {
        btn.disabled = false;
        btn.textContent = 'Login to Dashboard →';
      }
    });
  }

  function openLoginModal() {
    const modal = document.getElementById('artist-login-modal');
    if (modal) modal.style.display = 'flex';
  }

  function closeLoginModal() {
    const modal = document.getElementById('artist-login-modal');
    if (modal) modal.style.display = 'none';
  }

  // ─── Logout ─────────────────────────────────────────────────────────────────
  document.addEventListener('click', async e => {
    if (e.target.id === 'dash-logout-btn') {
      try { await apiPost('/auth/logout', {}); } catch {}
      clearToken();
      currentUser = null;
      currentArtist = null;
      showLoginWall();
      const logoutBtn = document.getElementById('dash-logout-btn');
      if (logoutBtn) logoutBtn.style.display = 'none';
    }
  });

  // ─── Helpers ────────────────────────────────────────────────────────────────
  function safeSet(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function esc(str) {
    return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function capitalize(s) {
    return String(s || '').charAt(0).toUpperCase() + String(s).slice(1);
  }

  function formatDate(iso) {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
  }

  // Expose helpers globally for buttons and registration redirect
  window.openArtistLoginModal = openLoginModal;
  window.loadDashboard = loadDashboard;

})();
