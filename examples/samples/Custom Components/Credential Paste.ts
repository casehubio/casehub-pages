// pages-provider-admin — admin view for configuring OAuth providers

var admin = document.getElementById('provider-admin');
if (admin) {
  admin.providers = [
    { providerId: 'google', displayName: 'Google', type: 'oauth', configured: true, setupInfo: { consoleUrl: 'https://console.cloud.google.com/apis/credentials', consoleLabel: 'Google Cloud Console', redirectUri: 'https://app.example.com/auth/callback/google' }, credentials: { clientId: '836227348701-example.apps.googleusercontent.com', clientSecret: 'GOCSPX-ExampleSecret123', redirectUri: 'https://app.example.com/auth/callback/google' } },
    { providerId: 'github', displayName: 'GitHub', type: 'oauth', configured: true, setupInfo: { consoleUrl: 'https://github.com/settings/developers', consoleLabel: 'GitHub Developer Settings', redirectUri: 'https://app.example.com/auth/callback/github' }, credentials: { clientId: 'Ov23liExampleClientId', clientSecret: 'bc515ExampleSecret82328d4e', redirectUri: 'https://app.example.com/auth/callback/github' } },
    { providerId: 'slack', displayName: 'Slack', type: 'oauth', configured: false, setupInfo: { consoleUrl: 'https://api.slack.com/apps', consoleLabel: 'Slack App Management', redirectUri: 'https://app.example.com/auth/callback/slack', instructions: 'Create a Slack App, enable OAuth, and paste the credentials below.' } },
    { providerId: 'discord', displayName: 'Discord', type: 'oauth', configured: false, setupInfo: { consoleUrl: 'https://discord.com/developers/applications', consoleLabel: 'Discord Developer Portal', redirectUri: 'https://app.example.com/auth/callback/discord', instructions: 'Create a Discord application, enable OAuth2, and paste the credentials below.' } },
  ];
}

var adminLog = document.getElementById('admin-log');
document.addEventListener('pages-event', function(e) {
  if (adminLog && e.detail && e.detail.topic) {
    var entry = document.createElement('div');
    entry.textContent = e.detail.topic + ': ' + JSON.stringify(e.detail.payload || {});
    adminLog.appendChild(entry);
    adminLog.scrollTop = adminLog.scrollHeight;
  }
});
