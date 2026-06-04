const toggle = document.getElementById('toggle');
const status = document.getElementById('status');

chrome.storage.local.get('enabled', ({ enabled }) => {
  const on = enabled !== false;
  toggle.checked = on;
  updateStatus(on);
});

toggle.addEventListener('change', () => {
  const on = toggle.checked;
  chrome.storage.local.set({ enabled: on });
  updateStatus(on);
});

function updateStatus(on) {
  status.innerHTML = on
    ? 'Status: <span>Active</span>'
    : 'Status: <span style="color:#888">Paused</span>';
}
