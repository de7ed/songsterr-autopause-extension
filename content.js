let watcher = null;

function findAndClick() {
  const all = document.querySelectorAll('*');
  for (const el of all) {
    if (
      el.children.length === 0 &&
      el.innerText?.trim().toLowerCase() === 'continue with sync pauses'
    ) {
      el.click();
    }
  }
}

function start() {
  if (watcher) return;
  const observer = new MutationObserver(findAndClick);
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  const interval = setInterval(findAndClick, 50);
  findAndClick();
  watcher = { observer, interval };
}

function stop() {
  if (!watcher) return;
  watcher.observer.disconnect();
  clearInterval(watcher.interval);
  watcher = null;
}

chrome.storage.local.get('enabled', ({ enabled }) => {
  if (enabled !== false) start();
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) {
    changes.enabled.newValue !== false ? start() : stop();
  }
});
