var chipsBar = document.getElementById('fb-chips');
if (chipsBar) {
  chipsBar.chipValues = ['Critical', 'High', 'Medium', 'Low'];
  chipsBar.entityLabel = 'Assignee';
}

var datesBar = document.getElementById('fb-dates');
if (datesBar) {
  datesBar.chipValues = ['Error', 'Warning', 'Info'];
  datesBar.showDateRange = true;
  datesBar.dateFromLabel = 'Start';
  datesBar.dateToLabel = 'End';
}

var logEl = document.getElementById('fb-log');
function logFilter(source, e) {
  if (!logEl) return;
  var detail = e.detail;
  logEl.textContent = source + ' → ' + JSON.stringify(detail, null, 2);
}

if (chipsBar) {
  chipsBar.addEventListener('filter-bar-change', function(e) { logFilter('fb-chips', e); });
}
if (datesBar) {
  datesBar.addEventListener('filter-bar-change', function(e) { logFilter('fb-dates', e); });
}
