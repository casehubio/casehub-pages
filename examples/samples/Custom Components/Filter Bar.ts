var chipsBar = document.getElementById('fb-chips') as any;
if (chipsBar) {
  chipsBar.chipValues = ['Critical', 'High', 'Medium', 'Low'];
  chipsBar.entityLabel = 'Assignee';
  chipsBar.chipField = 'severity';
  chipsBar.entityField = 'assignee';
  chipsBar.dataSet = {
    columns: [
      { id: 'severity', label: 'Severity', type: 'string' },
      { id: 'assignee', label: 'Assignee', type: 'string' },
    ],
    rows: [
      { severity: 'Critical', assignee: 'Alice' },
      { severity: 'High', assignee: 'Bob' },
      { severity: 'Medium', assignee: 'Alice' },
      { severity: 'Low', assignee: 'Carol' },
      { severity: 'High', assignee: 'Carol' },
    ],
  };
}

var datesBar = document.getElementById('fb-dates') as any;
if (datesBar) {
  datesBar.chipValues = ['Error', 'Warning', 'Info'];
  datesBar.showDateRange = true;
  datesBar.dateFromLabel = 'Start';
  datesBar.dateToLabel = 'End';
}

var logEl = document.getElementById('fb-log');
function logFilter(source: string, e: Event) {
  if (!logEl) return;
  var detail = (e as CustomEvent).detail;
  logEl.textContent = source + ' → ' + JSON.stringify(detail, null, 2);
}

if (chipsBar) {
  chipsBar.addEventListener('filter-bar-change', function(e: Event) { logFilter('fb-chips', e); });
}
if (datesBar) {
  datesBar.addEventListener('filter-bar-change', function(e: Event) { logFilter('fb-dates', e); });
}
