// Live provider admin — requires examples server on port 8090

var adminEl = document.getElementById('provider-admin-live');

if (window.casehubPages && window.casehubPages.AuthController) {
  var controller = new window.casehubPages.AuthController({ baseUrl: 'http://localhost:8090' });
  if (adminEl) controller.attach(adminEl);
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
