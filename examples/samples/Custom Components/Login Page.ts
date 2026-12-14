// pages-auth registered via casehub-entry.ts

var loginFull = document.getElementById('login-full');
if (loginFull) {
  loginFull.providers = [
    { providerId: 'google', displayName: 'Google', type: 'oauth', scopes: ['openid', 'email', 'profile'] },
    { providerId: 'github', displayName: 'GitHub', type: 'oauth', scopes: ['read:user', 'user:email'] },
    { providerId: 'slack', displayName: 'Slack', type: 'oauth', scopes: ['channels:read', 'chat:write'] },
  ];
  loginFull.passkeyEnabled = true;
}

var loginSocial = document.getElementById('login-social');
if (loginSocial) {
  loginSocial.providers = [
    { providerId: 'google', displayName: 'Google', type: 'oauth', scopes: ['openid', 'email'] },
    { providerId: 'github', displayName: 'GitHub', type: 'oauth', scopes: ['read:user'] },
  ];
  loginSocial.passkeyEnabled = false;
}

var loginSingle = document.getElementById('login-single');
if (loginSingle) {
  loginSingle.providers = [
    { providerId: 'google', displayName: 'Google', type: 'oauth', scopes: ['openid'] },
  ];
  loginSingle.passkeyEnabled = true;
}

var authLog = document.getElementById('auth-log');
document.addEventListener('pages-event', function(e) {
  if (authLog && e.detail && e.detail.topic) {
    var entry = document.createElement('div');
    entry.textContent = e.detail.topic + ': ' + JSON.stringify(e.detail.payload || {});
    authLog.appendChild(entry);
    authLog.scrollTop = authLog.scrollHeight;
  }
});
