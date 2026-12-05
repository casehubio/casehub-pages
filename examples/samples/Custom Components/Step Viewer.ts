var seqViewer = document.getElementById('viewer-seq') as any;
if (seqViewer) {
  seqViewer.steps = [
    { name: 'fetch-data', kind: 'action', action: 'rest', inputs: { url: '/api/data', method: 'GET' }, outputs: {}, decorators: [] },
    { name: 'transform', kind: 'action', action: 'script', inputs: { script: 'return data.map(d => d.value)' }, outputs: {}, decorators: [] },
    { name: 'store-result', kind: 'action', action: 'rest', inputs: { url: '/api/results', method: 'POST' }, outputs: {}, decorators: [] },
  ];
  seqViewer.addEventListener('step-click', function(e) {
    var detail = e.detail;
    seqViewer.setActiveStep(detail.address);
  });
}

var flowViewer = document.getElementById('viewer-flow') as any;
if (flowViewer) {
  flowViewer.steps = [
    { name: 'validate-input', kind: 'action', action: 'script', inputs: { script: 'return isValid(input)' }, outputs: {}, decorators: [] },
    {
      name: 'check-result', kind: 'if-else',
      condition: '${validate-input.result}',
      thenSteps: [
        { name: 'process', kind: 'action', action: 'rest', inputs: { url: '/api/process', method: 'POST' }, outputs: {}, decorators: [] },
      ],
      elseSteps: [
        { name: 'reject', kind: 'action', action: 'script', inputs: { script: 'return { error: "invalid" }' }, outputs: {}, decorators: [] },
      ],
      decorators: [],
    },
    {
      name: 'notify-safely', kind: 'try-catch',
      trySteps: [
        { name: 'send-notification', kind: 'action', action: 'rest', inputs: { url: '/api/notify', method: 'POST' }, outputs: {}, decorators: [] },
      ],
      catchSteps: [
        { name: 'log-failure', kind: 'action', action: 'script', inputs: { script: 'console.error(error)' }, outputs: {}, decorators: [] },
      ],
      decorators: [],
    },
  ];
}

var errorViewer = document.getElementById('viewer-error') as any;
if (errorViewer) {
  errorViewer.error = 'SyntaxError: Unexpected token at line 3, column 12\n  in step "fetch-data": malformed URL expression';
}
