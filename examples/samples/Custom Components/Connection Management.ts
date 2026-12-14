// pages-auth registered via casehub-entry.ts
// Try live backend first; fall back to static mock data

var mgmt = document.getElementById('conn-mgmt');
var connLog = document.getElementById('conn-log');

function logEvent(e) {
  if (connLog && e.detail && e.detail.topic) {
    var entry = document.createElement('div');
    entry.textContent = e.detail.topic + ': ' + JSON.stringify(e.detail.payload || {});
    connLog.appendChild(entry);
    connLog.scrollTop = connLog.scrollHeight;
  }
}
document.addEventListener('pages-event', logEvent);

function loadStaticData() {
  if (!mgmt) return;
  mgmt.connections = [
    { provider: 'google', status: 'CONNECTED', grantedScopes: ['email', 'profile', 'calendar.readonly'], missingScopes: [], connectedAt: '2026-11-15T10:30:00Z' },
    { provider: 'github', status: 'PARTIAL', grantedScopes: ['user:email'], missingScopes: ['repo', 'read:org'], connectedAt: '2026-10-20T14:00:00Z' },
    { provider: 'slack', status: 'DISCONNECTED', grantedScopes: [], missingScopes: ['channels:read', 'chat:write'], connectedAt: null },
  ];
  mgmt.credentials = [
    { credentialId: 'cred-1', displayName: 'MacBook Touch ID', transports: ['internal'], discoverable: true, createdAt: '2026-09-01T08:00:00Z', lastUsedAt: '2026-12-08T16:30:00Z' },
    { credentialId: 'cred-2', displayName: 'YubiKey 5', transports: ['usb', 'nfc'], discoverable: false, createdAt: '2026-06-15T12:00:00Z', lastUsedAt: null },
  ];
  mgmt.providers = [
    { providerId: 'google', displayName: 'Google', type: 'oauth', scopes: ['email', 'profile', 'calendar.readonly'] },
    { providerId: 'github', displayName: 'GitHub', type: 'oauth', scopes: ['user:email', 'repo', 'read:org'] },
    { providerId: 'slack', displayName: 'Slack', type: 'oauth', scopes: ['channels:read', 'chat:write'] },
  ];
}

if (mgmt && window.casehubPages && window.casehubPages.AuthController) {
  var controller = new window.casehubPages.AuthController({ baseUrl: 'http://localhost:8090' });
  controller.attach(mgmt);
} else {
  loadStaticData();
}
