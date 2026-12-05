var onboarding = document.getElementById('gp-onboarding');
if (onboarding) {
  (onboarding as any).goals = [
    { id: 'account', label: 'Create account', status: 'satisfied', description: 'Account created and verified' },
    { id: 'profile', label: 'Complete profile', status: 'satisfied', description: 'Profile details filled in' },
    { id: 'api-key', label: 'Generate API key', status: 'active', description: 'Create credentials for API access' },
    { id: 'first-call', label: 'Make first API call', status: 'pending', description: 'Test connectivity' },
    { id: 'go-live', label: 'Go live', status: 'pending', description: 'Enable production traffic' },
  ];
}

var blocked = document.getElementById('gp-blocked');
if (blocked) {
  (blocked as any).goals = [
    { id: 'data-model', label: 'Define data model', status: 'satisfied' },
    { id: 'migration', label: 'Run migration', status: 'satisfied' },
    { id: 'integration', label: 'Integration tests', status: 'blocked', description: 'Waiting on staging environment' },
    { id: 'deploy', label: 'Deploy to staging', status: 'pending' },
  ];
}

var done = document.getElementById('gp-done');
if (done) {
  (done as any).goals = [
    { id: 'plan', label: 'Plan sprint', status: 'satisfied' },
    { id: 'implement', label: 'Implement features', status: 'satisfied' },
    { id: 'review', label: 'Code review', status: 'satisfied' },
    { id: 'release', label: 'Release', status: 'satisfied' },
  ];
}

var logEl = document.getElementById('gp-log');
function logEvent(source: string, e: Event) {
  if (!logEl) return;
  var detail = (e as CustomEvent).detail;
  var entry = document.createElement('div');
  entry.textContent = source + ' → ' + detail.topic + ': ' + JSON.stringify(detail.payload);
  logEl.appendChild(entry);
  logEl.scrollTop = logEl.scrollHeight;
}

[onboarding, blocked, done].forEach(function(el) {
  if (el) {
    el.addEventListener('pages-event', function(e: Event) {
      logEvent(el.id, e);
    });
  }
});
