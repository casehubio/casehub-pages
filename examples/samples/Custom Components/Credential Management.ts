// Credential Management — Provider Configuration + Credentials tabs

var admin = document.getElementById('provider-admin');
if (admin) {
  admin.providers = [
    { providerId: 'google', displayName: 'Google', type: 'oauth', configured: true, setupInfo: { consoleUrl: 'https://console.cloud.google.com/apis/credentials', consoleLabel: 'Google Cloud Console', redirectUri: 'https://app.example.com/auth/callback/google' }, credentials: { clientId: '836227348701-example.apps.googleusercontent.com', clientSecret: 'GOCSPX-ExampleSecret123', redirectUri: 'https://app.example.com/auth/callback/google' } },
    { providerId: 'github', displayName: 'GitHub', type: 'oauth', configured: true, setupInfo: { consoleUrl: 'https://github.com/settings/developers', consoleLabel: 'GitHub Developer Settings', redirectUri: 'https://app.example.com/auth/callback/github' }, credentials: { clientId: 'Ov23liExampleClientId', clientSecret: 'bc515ExampleSecret82328d4e', redirectUri: 'https://app.example.com/auth/callback/github' } },
    { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false, setupInfo: { consoleUrl: 'https://api.slack.com/apps', consoleLabel: 'Slack App Management', redirectUri: 'https://app.example.com/auth/callback/slack', instructions: 'Create a Slack App, enable OAuth, and paste the credentials below.' } },
    { providerId: 'discord', displayName: 'Discord', type: 'oauth', configured: false, setupInfo: { consoleUrl: 'https://discord.com/developers/applications', consoleLabel: 'Discord Developer Portal', redirectUri: 'https://app.example.com/auth/callback/discord', instructions: 'Create a Discord application, enable OAuth2, and paste the credentials below.' } },
  ];
}

var mgmt = document.getElementById('cred-mgmt');
if (mgmt) {
  mgmt.providerRows = [
    {
      config: { providerId: 'google', displayName: 'Google', type: 'oauth' },
      providerId: 'google', displayName: 'Google',
      credentials: [
        { kind: 'oauth', providerId: 'google', connection: { provider: 'google', status: 'CONNECTED', grantedScopes: ['email', 'profile', 'calendar.readonly'], missingScopes: [], connectedAt: '2026-11-15T10:30:00Z', name: 'default', isDefault: true, email: 'alice@example.com' } },
      ],
    },
    {
      config: { providerId: 'github', displayName: 'GitHub', type: 'oauth' },
      providerId: 'github', displayName: 'GitHub',
      credentials: [
        { kind: 'oauth', providerId: 'github', connection: { provider: 'github', status: 'PARTIAL', grantedScopes: ['user:email'], missingScopes: ['repo', 'read:org'], connectedAt: '2026-10-20T14:00:00Z', name: 'default', isDefault: true, email: 'alice@acme-corp.com' } },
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

document.addEventListener('pages-event', function(e) {
  var log = document.getElementById('event-log') || document.getElementById('event-log-cred');
  if (log && e.detail && e.detail.topic) {
    var entry = document.createElement('div');
    entry.textContent = e.detail.topic + ': ' + JSON.stringify(e.detail.payload || {});
    log.appendChild(entry);
    log.scrollTop = log.scrollHeight;
  }
});
