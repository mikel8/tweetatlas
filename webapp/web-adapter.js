// Web adapter: mirrors the extension's chrome.storage.local contract locally.
const chrome = {
  storage: {
    local: {
      async get(keys) {
        const names = Array.isArray(keys) ? keys : [keys];
        return Object.fromEntries(names.map(key => {
          try { return [key, JSON.parse(localStorage.getItem(key) || 'null')]; }
          catch { return [key, null]; }
        }));
      },
      async set(values) {
        Object.entries(values).forEach(([key, value]) => localStorage.setItem(key, JSON.stringify(value)));
      }
    }
  }
};
