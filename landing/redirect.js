// The web app used to live at the site root and moved to /app/. Sign-up and
// password-reset emails sent before the move, and old bookmarks, still point
// here: forward them, keeping the auth code in the URL.
//
// A link that carries session tokens (access_token, refresh_token) is never
// forwarded: the app only accepts its own PKCE ?code= link (ADR 0012), and
// a link made from somebody else's tokens has no business reaching it
// (security audit 2026-12-17, web_apk L7).
(function () {
  var hash = location.hash;
  var search = location.search;
  var tokens = /(access|refresh)_token=/.test(search + hash);
  var legacy =
    hash.indexOf('#/') === 0 ||
    hash.indexOf('error_description=') !== -1 ||
    /[?&]code=/.test(search);
  if (legacy && !tokens) location.replace('/app/' + search + hash);
})();
