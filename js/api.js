/**
 * api.js — shared API client for Canvas to Classroom backend
 * Include this before any page-specific scripts.
 */

const API_BASE = 'http://localhost:5000/api';

// ─── Core fetch helper ────────────────────────────────────────────────────────

async function apiPost(endpoint, data) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',   // send httpOnly cookie for refresh token
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw { status: res.status, ...json };
  return json;
}

async function apiGet(endpoint) {
  const token = localStorage.getItem('accessToken');
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${endpoint}`, { headers, credentials: 'include' });
  const json = await res.json();
  if (!res.ok) throw { status: res.status, ...json };
  return json;
}

// ─── UI helpers ───────────────────────────────────────────────────────────────

function showFormMessage(formEl, message, type = 'success') {
  // Remove any existing message
  const existing = formEl.querySelector('.form-api-message');
  if (existing) existing.remove();

  const div = document.createElement('div');
  div.className = 'form-api-message';
  div.style.cssText = `
    padding: 12px 16px;
    border-radius: 6px;
    margin-top: 12px;
    font-size: 14px;
    font-weight: 500;
    background: ${type === 'success' ? '#d1fae5' : '#fee2e2'};
    color: ${type === 'success' ? '#065f46' : '#991b1b'};
    border: 1px solid ${type === 'success' ? '#6ee7b7' : '#fca5a5'};
  `;
  div.textContent = message;
  formEl.appendChild(div);

  // Auto-remove after 6 seconds
  setTimeout(() => div.remove(), 6000);
}

function setFormLoading(submitBtn, loading) {
  submitBtn.disabled = loading;
  submitBtn.dataset.originalText = submitBtn.dataset.originalText || submitBtn.textContent;
  submitBtn.textContent = loading ? 'Sending...' : submitBtn.dataset.originalText;
}

// Collect form field errors from express-validator response
function formatErrors(errors) {
  if (!errors || !errors.length) return 'Something went wrong. Please try again.';
  return errors.map(e => e.msg).join(' • ');
}

// ─── Token helpers ────────────────────────────────────────────────────────────

function saveToken(token) {
  localStorage.setItem('accessToken', token);
}

function clearToken() {
  localStorage.removeItem('accessToken');
}

function getToken() {
  return localStorage.getItem('accessToken');
}
