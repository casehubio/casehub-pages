// pages-credential-management — end user view
// Shows provider rows (OAuth connections + pasted credentials) and platform credentials.

var mgmt = document.getElementById('cred-mgmt');
if (mgmt) {
  mgmt.providerRows = [
    {
      config: { providerId: 'google', displayName: 'Google', type: 'oauth' },
      providerId: 'google', displayName: 'Google',
      credentials: [
        { kind: 'oauth', providerId: 'google', connection: { provider: 'google', status: 'CONNECTED', grantedScopes: ['email', 'profile', 'calendar.readonly'], missingScopes: [], connectedAt: '2026-11-15T10:30:00Z' } },
      ],
    },
    {
      config: { providerId: 'github', displayName: 'GitHub', type: 'oauth' },
      providerId: 'github', displayName: 'GitHub',
      credentials: [
        { kind: 'oauth', providerId: 'github', connection: { provider: 'github', status: 'PARTIAL', grantedScopes: ['user:email'], missingScopes: ['repo', 'read:org'], connectedAt: '2026-10-20T14:00:00Z' } },
      ],
    },
    {
      config: { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false },
      providerId: 'slack', displayName: 'Slack', credentials: [],
    },
    {
      config: { providerId: 'discord', displayName: 'Discord', type: 'oauth' },
      providerId: 'discord', displayName: 'Discord', credentials: [],
    },
  ];
  mgmt.platformCredentials = [
    {
      kind: 'generated',
      credential: { credentialId: 'gen-1', name: 'CI Pipeline Key', prefix: 'ck_', credentialType: 'API_KEY', credentialState: 'ACTIVE', createdAt: '2026-09-01T08:00:00Z', lastUsedAt: '2026-12-15T16:30:00Z', expiresAt: null, graceExpiresAt: null },
    },
  ];
}

var credLog = document.getElementById('cred-log');
document.addEventListener('pages-event', function(e) {
  if (credLog && e.detail && e.detail.topic) {
    var entry = document.createElement('div');
    entry.textContent = e.detail.topic + ': ' + JSON.stringify(e.detail.payload || {});
    credLog.appendChild(entry);
    credLog.scrollTop = credLog.scrollHeight;
  }
});
