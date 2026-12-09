var asChat = document.getElementById('as-chat');
var asInput = document.getElementById('as-input') as HTMLInputElement | null;
var asSendBtn = document.getElementById('as-send-btn') as HTMLButtonElement | null;
var asOpenBtn = document.getElementById('as-open-btn') as HTMLButtonElement | null;
var asClearBtn = document.getElementById('as-clear-btn') as HTMLButtonElement | null;
var asCloseBtn = document.getElementById('as-close-btn') as HTMLButtonElement | null;
var asStatusDot = document.getElementById('as-status-dot');
var asStatusText = document.getElementById('as-status-text');
var asMsgCount = document.getElementById('as-msg-count');
var asInputTokens = document.getElementById('as-input-tokens');
var asOutputTokens = document.getElementById('as-output-tokens');
var asDuration = document.getElementById('as-duration');

var asWs: WebSocket | null = null;
var asMessageCount = 0;
var asTotalInputTokens = 0;
var asTotalOutputTokens = 0;
var asCurrentBubble: HTMLElement | null = null;
var asSessionName = 'demo';
var asBaseUrl = 'http://localhost:8090';

function asSetStatus(status: string) {
  if (asStatusDot) {
    asStatusDot.style.background = status === 'open' ? '#4ade80'
      : status === 'error' ? '#ef4444' : 'var(--pages-neutral-6)';
  }
  if (asStatusText) {
    asStatusText.textContent = status === 'open' ? 'Connected'
      : status === 'error' ? 'Disconnected' : 'Closed';
  }
}

function asSetControls(isOpen: boolean) {
  if (asOpenBtn) asOpenBtn.disabled = isOpen;
  if (asClearBtn) asClearBtn.disabled = !isOpen;
  if (asCloseBtn) asCloseBtn.disabled = !isOpen;
  if (asInput) { asInput.disabled = !isOpen; asInput.placeholder = isOpen ? 'Type a message...' : 'Open a session first...'; }
  if (asSendBtn) asSendBtn.disabled = !isOpen;
}

function asAddBubble(text: string, role: string) {
  if (!asChat) return null;
  var placeholder = asChat.querySelector('div[style*="text-align: center"]');
  if (placeholder) placeholder.remove();

  var bubble = document.createElement('div');
  bubble.style.cssText = role === 'user'
    ? 'align-self: flex-end; background: var(--pages-accent-3); color: var(--pages-accent-11); border-radius: 12px 12px 2px 12px; padding: 10px 14px; max-width: 75%; font-size: 13px; line-height: 1.5;'
    : role === 'system'
    ? 'align-self: center; background: var(--pages-neutral-3); color: var(--pages-neutral-9); border-radius: 8px; padding: 6px 12px; font-size: 11px; font-style: italic;'
    : 'align-self: flex-start; background: var(--pages-neutral-3); color: var(--pages-neutral-12); border-radius: 12px 12px 12px 2px; padding: 10px 14px; max-width: 75%; font-size: 13px; line-height: 1.5;';
  bubble.textContent = text;
  asChat.appendChild(bubble);
  asChat.scrollTop = asChat.scrollHeight;
  return bubble;
}

function asSendQuery(text: string) {
  if (!asWs || asWs.readyState !== WebSocket.OPEN || !text.trim()) return;
  asAddBubble(text, 'user');
  asCurrentBubble = asAddBubble('', 'agent');
  if (asCurrentBubble) asCurrentBubble.style.opacity = '0.7';
  asMessageCount++;
  if (asMsgCount) asMsgCount.textContent = String(asMessageCount);
  if (asInput) asInput.value = '';
  if (asSendBtn) asSendBtn.disabled = true;
  if (asInput) asInput.disabled = true;
  asWs.send(JSON.stringify({ user: text }));
}

function asOpenSession() {
  fetch(asBaseUrl + '/api/sessions/' + asSessionName, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system: 'You are a helpful software engineering assistant.', model: 'demo' })
  }).then(function(r) {
    if (!r.ok) throw new Error('Open failed: ' + r.status);
    return r.json();
  }).then(function() {
    asWs = new WebSocket('ws://localhost:8090/ws/session/' + asSessionName);
    asWs.onopen = function() {
      asSetStatus('open');
      asSetControls(true);
      asAddBubble('Session opened', 'system');
    };
    asWs.onmessage = function(event) {
      var data = JSON.parse(event.data);
      if (data.kind === 'text-delta' && asCurrentBubble) {
        asCurrentBubble.textContent += data.text;
        asCurrentBubble.style.opacity = '1';
        if (asChat) asChat.scrollTop = asChat.scrollHeight;
      } else if (data.kind === 'invocation-complete') {
        asTotalInputTokens += data.inputTokens || 0;
        asTotalOutputTokens += data.outputTokens || 0;
        if (asInputTokens) asInputTokens.textContent = String(asTotalInputTokens);
        if (asOutputTokens) asOutputTokens.textContent = String(asTotalOutputTokens);
        if (asDuration) asDuration.textContent = (data.durationMs || 0) + 'ms';
        asCurrentBubble = null;
        if (asSendBtn) asSendBtn.disabled = false;
        if (asInput) { asInput.disabled = false; asInput.focus(); }
      } else if (data.kind === 'error') {
        asAddBubble('Error: ' + data.message, 'system');
      }
    };
    asWs.onclose = function() {
      asSetStatus('closed');
      asSetControls(false);
    };
    asWs.onerror = function() {
      asSetStatus('error');
      asSetControls(false);
      asAddBubble('Connection lost', 'system');
    };
  }).catch(function(err) {
    asSetStatus('error');
    asAddBubble('Failed to open session: ' + (err as Error).message, 'system');
  });
}

function asClearSession() {
  fetch(asBaseUrl + '/api/sessions/' + asSessionName + '/clear', { method: 'POST' })
    .then(function(r) {
      if (!r.ok) throw new Error('Clear failed: ' + r.status);
      asAddBubble('Conversation history cleared — the agent won\'t remember previous messages', 'system');
    })
    .catch(function(err) {
      asAddBubble('Failed to clear: ' + (err as Error).message, 'system');
    });
}

function asCloseSession() {
  if (asWs) { asWs.close(); asWs = null; }
  fetch(asBaseUrl + '/api/sessions/' + asSessionName, { method: 'DELETE' })
    .then(function() {
      asSetStatus('closed');
      asSetControls(false);
      asAddBubble('Session closed', 'system');
    })
    .catch(function(err) {
      asAddBubble('Failed to close: ' + (err as Error).message, 'system');
    });
}

if (asOpenBtn) asOpenBtn.addEventListener('click', asOpenSession);
if (asClearBtn) asClearBtn.addEventListener('click', asClearSession);
if (asCloseBtn) asCloseBtn.addEventListener('click', asCloseSession);
if (asSendBtn) asSendBtn.addEventListener('click', function() { if (asInput) asSendQuery(asInput.value); });
if (asInput) asInput.addEventListener('keydown', function(e) { if (e.key === 'Enter' && asInput) asSendQuery(asInput.value); });

document.querySelectorAll('.as-suggestion').forEach(function(btn) {
  btn.addEventListener('click', function() { asSendQuery(btn.textContent || ''); });
});
