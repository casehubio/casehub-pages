// Live credential management — requires examples server on port 8090
// Admin (provider-admin) + End user (credential-management) side by side

var adminEl = document.getElementById('provider-admin-live');
var mgmtEl = document.getElementById('cred-mgmt-live');

if (window.casehubPages && window.casehubPages.AuthController) {
  var controller = new window.casehubPages.AuthController({ baseUrl: 'http://localhost:8090' });

  // AuthController.attach populates providerRows, platformCredentials, and providers
  if (adminEl) controller.attach(adminEl);
  if (mgmtEl) controller.attach(mgmtEl);
}

var credLog = document.getElementById('cred-log-live');
document.addEventListener('pages-event', function(e) {
  if (credLog && e.detail && e.detail.topic) {
    var entry = document.createElement('div');
    entry.textContent = e.detail.topic + ': ' + JSON.stringify(e.detail.payload || {});
    credLog.appendChild(entry);
    credLog.scrollTop = credLog.scrollHeight;
  }
});
