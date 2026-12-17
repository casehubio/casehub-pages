// Live end-user credential management — requires examples server on port 8090

var mgmt = document.getElementById('cred-mgmt-live');
if (mgmt && window.casehubPages && window.casehubPages.AuthController) {
  var controller = new window.casehubPages.AuthController({ baseUrl: 'http://localhost:8090' });
  controller.attach(mgmt);
}

var connLog = document.getElementById('conn-log-live');
document.addEventListener('pages-event', function(e) {
  if (connLog && e.detail && e.detail.topic) {
    var entry = document.createElement('div');
    entry.textContent = e.detail.topic + ': ' + JSON.stringify(e.detail.payload || {});
    connLog.appendChild(entry);
    connLog.scrollTop = connLog.scrollHeight;
  }
});
