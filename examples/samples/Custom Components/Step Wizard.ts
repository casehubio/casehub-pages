import '@casehubio/pages-step-wizard';

function makeContent(text: string, slot = 'step-content'): HTMLDivElement {
  var div = document.createElement('div');
  div.setAttribute('slot', slot);
  div.style.cssText = 'padding: 16px; background: rgba(255,255,255,0.03); border: 1px solid var(--pages-neutral-4, #45475a); border-radius: 6px; margin-top: 8px;';
  div.innerHTML = text;
  return div;
}

// Mid-flow
var mid = document.getElementById('wizard-mid') as any;
if (mid) {
  mid.steps = [
    { id: 'api-key', label: 'API key', status: 'done' },
    { id: 'verify', label: 'Verify', status: 'current' },
    { id: 'confirm', label: 'Confirm', status: 'upcoming' },
  ];
  mid.appendChild(makeContent('<div style="font-size: 14px; font-weight: 500;">Verify Connection</div><div style="font-size: 13px; color: var(--pages-neutral-8, #999); margin-top: 4px;">Testing connectivity with your API key…</div>'));
}

// Five-step
var long = document.getElementById('wizard-long') as any;
if (long) {
  long.steps = [
    { id: 's1', label: 'Account', status: 'done' },
    { id: 's2', label: 'Credentials', status: 'done' },
    { id: 's3', label: 'Permissions', status: 'current' },
    { id: 's4', label: 'Test', status: 'upcoming' },
    { id: 's5', label: 'Activate', status: 'upcoming' },
  ];
  long.appendChild(makeContent('<div style="font-size: 14px; font-weight: 500;">Set Permissions</div><div style="font-size: 13px; color: var(--pages-neutral-8, #999); margin-top: 4px;">Configure the access scope for this integration.</div>'));
}

// All done
var done = document.getElementById('wizard-done') as any;
if (done) {
  done.steps = [
    { id: 'api-key', label: 'API key', status: 'done' },
    { id: 'verify', label: 'Verify', status: 'done' },
    { id: 'confirm', label: 'Confirm', status: 'done' },
  ];
  done.appendChild(makeContent('<div style="font-size: 13px; color: #a6e3a1; font-weight: 500;">Setup complete. All steps verified.</div>'));
}

// Single step
var single = document.getElementById('wizard-single') as any;
if (single) {
  single.steps = [
    { id: 'quick', label: 'Quick setup', status: 'current' },
  ];
  single.appendChild(makeContent('<div style="font-size: 14px; font-weight: 500;">Quick Setup</div><div style="font-size: 13px; color: var(--pages-neutral-8, #999); margin-top: 4px;">Single-step goal — no step bar rendered.</div>'));
}

// Simulation
var sim = document.getElementById('wizard-sim') as any;
var simLog = document.getElementById('sim-log');
if (sim) {
  var simSteps = [
    { id: 'api-key', label: 'API key', status: 'current' as const },
    { id: 'verify', label: 'Verify', status: 'upcoming' as const },
    { id: 'confirm', label: 'Confirm', status: 'upcoming' as const },
  ];

  function renderSim() {
    sim.steps = simSteps.map(function(s) { return Object.assign({}, s); });
    sim.querySelectorAll('[slot="step-content"]').forEach(function(el: Element) { el.remove(); });
    var current = simSteps.find(function(s) { return s.status === 'current'; });
    if (current) {
      var content = makeContent('<div style="font-size: 14px; font-weight: 500;">' + current.label + '</div><div style="font-size: 13px; color: var(--pages-neutral-8, #999); margin-top: 4px;">Step content area</div><button style="margin-top: 8px; padding: 4px 12px; background: #89b4fa; color: #1e1e2e; border: none; border-radius: 4px; cursor: pointer; font-size: 13px;">Next</button>');
      content.querySelector('button')!.addEventListener('click', function() {
        sim.completeStep(current!.id);
        var idx = simSteps.findIndex(function(s) { return s.id === current!.id; });
        if (idx >= 0) {
          simSteps[idx] = Object.assign({}, simSteps[idx], { status: 'done' as const });
          if (idx + 1 < simSteps.length) {
            simSteps[idx + 1] = Object.assign({}, simSteps[idx + 1], { status: 'current' as const });
          }
          renderSim();
        }
      });
      sim.appendChild(content);
    } else {
      var doneContent = makeContent('<div style="font-size: 13px; color: #a6e3a1; font-weight: 500;">All steps complete!</div><button style="margin-top: 8px; padding: 4px 12px; background: var(--pages-neutral-6, #585b70); color: #cdd6f4; border: none; border-radius: 4px; cursor: pointer; font-size: 13px;">Reset</button>');
      doneContent.querySelector('button')!.addEventListener('click', function() {
        simSteps = [
          { id: 'api-key', label: 'API key', status: 'current' as const },
          { id: 'verify', label: 'Verify', status: 'upcoming' as const },
          { id: 'confirm', label: 'Confirm', status: 'upcoming' as const },
        ];
        if (simLog) simLog.innerHTML = '';
        renderSim();
      });
      sim.appendChild(doneContent);
    }
  }

  sim.addEventListener('pages-event', function(e: Event) {
    var detail = (e as CustomEvent).detail;
    if (simLog) {
      var entry = document.createElement('div');
      entry.textContent = detail.topic + ': ' + JSON.stringify(detail.payload);
      simLog.appendChild(entry);
      simLog.scrollTop = simLog.scrollHeight;
    }
  });

  renderSim();
}
