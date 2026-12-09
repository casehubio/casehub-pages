// pages-auth registered via casehub-entry.ts

var loginFull = document.getElementById('login-full');
if (loginFull) {
  loginFull.providers = ['google', 'github', 'slack'];
  loginFull.passkeyEnabled = true;
}

var loginSocial = document.getElementById('login-social');
if (loginSocial) {
  loginSocial.providers = ['google', 'github'];
  loginSocial.passkeyEnabled = false;
}

var loginSingle = document.getElementById('login-single');
if (loginSingle) {
  loginSingle.providers = ['google'];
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
