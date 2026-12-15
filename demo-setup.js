// The demo page is not an extension, so stand in for Chrome's storage.
window.chrome = window.chrome || {};
window.chrome.storage = {
  local: { get: (defaults, done) => done({ ...defaults, on: false }), set: () => {} },
  onChanged: { addListener: () => {} },
};
