// pages-auth registered via casehub-entry.ts

var paste = document.getElementById('cred-paste');
if (paste) {
  paste.providers = [
    { key: 'slack', label: 'Slack' },
    { key: 'github', label: 'GitHub' },
    { key: 'openai', label: 'OpenAI' },
  ];
}

var pasteLog = document.getElementById('paste-log');
document.addEventListener('pages-event', function(e) {
  if (pasteLog && e.detail && e.detail.topic) {
    var entry = document.createElement('div');
    entry.textContent = e.detail.topic + ': ' + JSON.stringify(e.detail.payload || {});
    pasteLog.appendChild(entry);
    pasteLog.scrollTop = pasteLog.scrollHeight;
  }
});
