// Clickjacking guard (security audit 2026-12-17: kinn_fast 12, web_apk L4).
//
// The app is served by GitHub Pages, which cannot send X-Frame-Options, and
// a Content-Security-Policy in a <meta> tag cannot carry frame-ancestors. So
// another site could show the app in a frame under its own page and steer
// taps or collect a password typed "into Kinn".
//
// Loaded first in <head>. In a frame: the page stays hidden, the app is not
// started (flutter_bootstrap.js reads kinnFramed) and the top window is
// sent to the app itself. A sandboxed frame that may not navigate its
// parent just stays hidden and empty.
(function () {
  var framed;
  try {
    framed = window.top !== window.self;
  } catch (e) {
    // Reading window.top failed: treat it as framed.
    framed = true;
  }
  window.kinnFramed = framed;
  if (!framed) return;
  document.documentElement.style.display = 'none';
  try {
    window.top.location = window.self.location.href;
  } catch (e) {
    // Not allowed to navigate the parent: nothing is shown or started.
  }
})();
