import '@casehubio/pages-step-wizard';
import '@casehubio/pages-goal-progress';

// --- 6a: Vertical outer (goal-progress), horizontal inner (step-wizard) ---

var vh = document.getElementById('composed-vh') as any;
if (vh) {
  vh.goals = [
    { id: 'g1', label: 'Install DB', status: 'satisfied', description: 'PostgreSQL 16 installed and running' },
    { id: 'g2', label: 'Register with Signal', status: 'active', description: 'Multi-step registration flow' },
    { id: 'g3', label: 'Application ready', status: 'pending' },
  ];

  var wizard = document.createElement('pages-step-wizard') as any;
  wizard.steps = [
    { id: 'number', label: 'Enter number', status: 'done' },
    { id: 'sms', label: 'Verify SMS', status: 'current' },
    { id: 'confirm', label: 'Confirm', status: 'upcoming' },
  ];

  var wizardContent = document.createElement('div');
  wizardContent.setAttribute('slot', 'step-content');
  wizardContent.style.cssText = 'padding: 16px; background: rgba(255,255,255,0.03); border: 1px solid var(--pages-neutral-4, #45475a); border-radius: 6px; margin-top: 8px;';
  wizardContent.innerHTML = '<div style="font-size: 14px; font-weight: 500;">Verify SMS Code</div><div style="font-size: 13px; color: var(--pages-neutral-8, #999); margin-top: 4px;">Enter the 6-digit code sent to your phone.</div>';
  wizard.appendChild(wizardContent);

  vh.appendChild(wizard);
}

// --- 6b: Horizontal outer (step-wizard), vertical inner (goal-progress) ---

var hv = document.getElementById('composed-hv') as any;
if (hv) {
  hv.steps = [
    { id: 'infra', label: 'Infrastructure', status: 'done' },
    { id: 'services', label: 'Services', status: 'current' },
    { id: 'validation', label: 'Validation', status: 'upcoming' },
  ];

  var goalProgress = document.createElement('pages-goal-progress') as any;
  goalProgress.setAttribute('slot', 'step-content');
  goalProgress.goals = [
    { id: 'db', label: 'Database', status: 'satisfied', description: 'PostgreSQL configured' },
    { id: 'cache', label: 'Cache layer', status: 'satisfied', description: 'Redis cluster healthy' },
    { id: 'queue', label: 'Message queue', status: 'active', description: 'Setting up RabbitMQ bindings' },
    { id: 'search', label: 'Search index', status: 'pending' },
  ];

  var goalContent = document.createElement('div');
  goalContent.style.cssText = 'padding: 16px; background: rgba(255,255,255,0.03); border: 1px solid var(--pages-neutral-4, #45475a); border-radius: 6px;';
  goalContent.innerHTML = '<div style="font-size: 14px; font-weight: 500;">Message Queue</div><div style="font-size: 13px; color: var(--pages-neutral-8, #999); margin-top: 4px;">Configuring RabbitMQ exchange bindings for event routing.</div>';
  goalProgress.appendChild(goalContent);

  hv.appendChild(goalProgress);
}
