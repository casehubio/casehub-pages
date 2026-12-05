var Walker = casehubPages.Walker;

var seqSteps = Walker.resolve([
  { name: 'fetch-data', action: 'rest', url: '/api/data', method: 'GET' },
  { name: 'transform', action: 'script', script: 'return data.map(d => d.value)' },
  { name: 'store-result', action: 'rest', url: '/api/results', method: 'POST' },
]);

var seqViewer = document.getElementById('viewer-seq');
if (seqViewer) {
  (seqViewer as any).steps = seqSteps;
  seqViewer.addEventListener('step-click', function(e: Event) {
    var detail = (e as CustomEvent).detail;
    (seqViewer as any).setActiveStep(detail.address);
  });
}

var flowSteps = Walker.resolve([
  { name: 'validate-input', action: 'script', script: 'return isValid(input)' },
  {
    'if': '${validate-input.result}',
    then: [
      { name: 'process', action: 'rest', url: '/api/process', method: 'POST' },
    ],
    else: [
      { name: 'reject', action: 'script', script: 'return { error: "invalid" }' },
    ],
  },
  {
    'try': [
      { name: 'send-notification', action: 'rest', url: '/api/notify', method: 'POST' },
    ],
    catch: [
      { name: 'log-failure', action: 'script', script: 'console.error(error)' },
    ],
  },
]);

var flowViewer = document.getElementById('viewer-flow');
if (flowViewer) {
  (flowViewer as any).steps = flowSteps;
}

var errorViewer = document.getElementById('viewer-error');
if (errorViewer) {
  (errorViewer as any).error = 'SyntaxError: Unexpected token at line 3, column 12\n  in step "fetch-data": malformed URL expression';
}
