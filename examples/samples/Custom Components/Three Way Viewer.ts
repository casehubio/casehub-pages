var yamlViewer = document.getElementById('twv-yaml') as any;
if (yamlViewer) {
  yamlViewer.value = [
    'pages:',
    '  - name: index',
    '    grid:',
    '      - at: { x: 0, y: 0, w: 12, h: 2 }',
    '        type: markdown',
    '        properties:',
    '          content: |',
    '            ## Hello World',
    '            This is a sample page definition.',
    '      - at: { x: 0, y: 2, w: 6, h: 3 }',
    '        type: echarts',
    '        properties:',
    '          option:',
    '            series:',
    '              - type: bar',
    '                data: [120, 200, 150, 80, 70]',
  ].join('\n');
}

var jsonViewer = document.getElementById('twv-json') as any;
if (jsonViewer) {
  jsonViewer.value = JSON.stringify({
    name: 'sample-config',
    version: '1.0.0',
    settings: {
      theme: 'casehub-dark',
      layout: 'grid',
      columns: 12,
    },
  }, null, 2);
}

var logEl = document.getElementById('twv-log');
if (yamlViewer && logEl) {
  yamlViewer.addEventListener('mode-change', function(e: Event) {
    var detail = (e as CustomEvent).detail;
    var entry = document.createElement('div');
    entry.textContent = 'yaml-viewer → mode: ' + detail.mode;
    logEl!.appendChild(entry);
    logEl!.scrollTop = logEl!.scrollHeight;
  });
}
