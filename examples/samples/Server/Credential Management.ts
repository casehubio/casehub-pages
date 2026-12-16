// Live credential management — requires examples server on port 8090

var vault = document.getElementById('cred-vault-live');
var paste = document.getElementById('cred-paste-live');

if ((vault || paste) && window.casehubPages && window.casehubPages.AuthController) {
  var controller = new window.casehubPages.AuthController({ baseUrl: 'http://localhost:8090' });
  if (vault) controller.attach(vault);
  if (paste) {
    controller.attach(paste);
    paste.providers = [
      { key: 'slack', label: 'Slack' },
      { key: 'github', label: 'GitHub' },
      { key: 'google', label: 'Google' },
      { key: 'discord', label: 'Discord' },
      { key: 'openai', label: 'OpenAI' },
    ];
  }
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
