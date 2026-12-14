/* Boot overlay for the Claude Moe startup animation. Runs before the DSH app
 * module and stays on top until the animation ends and the client plugin has
 * signalled that it finished loading. */
(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  // The Host bootstrap serves the splash from the Web GUI's HTTP origin. A
  // file:// shell keeps its normal startup and skips this overlay.
  if (window.location && window.location.protocol === 'file:') return;

  var READY_FLAG = '__DSH_CLAUDE_MOE_PLUGIN_READY__';
  var OVERLAY_FLAG = '__DSH_CLAUDE_MOE_BOOT_SPLASH__';
  var SPLASH_SRC = 'claude-moe-theme/splash/index.html?launcher=1&embedded=1&bootoverlay=1&mute=1';
  var MAX_WAIT_MS = 30000;
  var SPLASH_ATTRIBUTE = 'data-claude-moe-boot-splash';
  var CAPTION_STYLE_ID = 'dsh-claude-moe-boot-caption-style';
  var CAPTION_STYLE_TEXT = 'html[data-windows-titlebar][data-claude-moe-boot-splash] body{--dsw-specific-sidebar-fill:transparent!important;--dsw-alias-label-primary:transparent!important}';

  // The Windows client draws minimize/maximize/close in an Electron
  // titleBarOverlay above the document. Its colors are mirrored from the
  // sidebar/label tokens by the desktop preload. Make that native overlay
  // transparent for the duration of the splash so the animation covers it,
  // then restore the theme colors when the splash leaves.
  function setNativeCaptionCover(active) {
    try {
      var root = document.documentElement;
      if (active) {
        root.setAttribute(SPLASH_ATTRIBUTE, '');
        if (document.head && document.getElementById(CAPTION_STYLE_ID) === null) {
          var style = document.createElement('style');
          style.id = CAPTION_STYLE_ID;
          style.textContent = CAPTION_STYLE_TEXT;
          document.head.appendChild(style);
        }
      } else {
        var existing = document.getElementById(CAPTION_STYLE_ID);
        if (existing) existing.remove();
        root.removeAttribute(SPLASH_ATTRIBUTE);
      }
    } catch (error) {}
  }

  try {
    var win = window;
    if (win[OVERLAY_FLAG]) return;
    if (typeof win[READY_FLAG] === 'undefined') win[READY_FLAG] = false;
    if (!document.body) return;

    var overlay = document.createElement('div');
    overlay.id = 'dsh-claude-moe-boot-splash';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#030308;overflow:hidden;';

    var frame = document.createElement('iframe');
    frame.title = 'Claude Moe startup animation';
    frame.tabIndex = -1;
    frame.setAttribute('allow', 'autoplay');
    frame.src = SPLASH_SRC;
    frame.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#030308;opacity:0;transition:opacity .35s ease;pointer-events:none;';
    overlay.appendChild(frame);

    var previousOverflow = document.documentElement.style.overflow;
    var previousFocus = document.activeElement;
    var overlayReady = false;
    var removed = false;
    var watchdog = 0;
    var pollTimer = 0;

    function pluginReady() {
      return win[READY_FLAG] === true;
    }

    function frameTitle() {
      try {
        return (frame.contentDocument && frame.contentDocument.title) || '';
      } catch (error) {
        return '';
      }
    }

    function focusFrame() {
      try { frame.focus(); } catch (error) {}
    }

    function reveal() {
      if (frame.style.opacity === '1') return;
      frame.style.opacity = '1';
      frame.style.pointerEvents = 'auto';
      focusFrame();
    }

    function startAnimation() {
      if (overlayReady) return;
      try {
        frame.contentWindow.__claudeBeginPlayback();
        overlayReady = true;
        reveal();
      } catch (error) {}
    }

    function skipAllowed() {
      return overlayReady && pluginReady();
    }

    function finish() {
      if (removed) return;
      removed = true;
      clearInterval(pollTimer);
      clearTimeout(watchdog);
      win.removeEventListener('keydown', onKey, true);
      document.removeEventListener('focusin', trapFocus, true);
      try { overlay.remove(); } catch (error) {}
      setNativeCaptionCover(false);
      document.documentElement.style.overflow = previousOverflow;
      win[OVERLAY_FLAG] = false;
      try { win.dispatchEvent(new Event('claude-moe-theme:boot-splash-done')); } catch (error) {}
      try {
        if (previousFocus && previousFocus.focus && document.contains(previousFocus)) previousFocus.focus();
      } catch (error) {}
    }

    function onKey(event) {
      if (removed) return;
      var key = event.key;
      if (key !== 'Escape' && key !== ' ' && key !== 'Enter') return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (skipAllowed()) finish();
    }

    function trapFocus(event) {
      if (removed) return;
      if (event.target !== frame) focusFrame();
    }

    function poll() {
      if (removed) return;
      var title = frameTitle();
      if (title.indexOf('CLAUDE_SPLASH_FAILED') === 0) {
        finish();
        return;
      }
      if (title.indexOf('CLAUDE_SPLASH_READY') === 0) {
        startAnimation();
      } else if (title.indexOf('CLAUDE_SPLASH_PLAYING') === 0 && !overlayReady) {
        overlayReady = true;
        reveal();
      }
      if (title.indexOf('CLAUDE_SPLASH_DONE') === 0 && pluginReady()) finish();
    }

    win[OVERLAY_FLAG] = true;
    setNativeCaptionCover(true);
    win.addEventListener('keydown', onKey, true);
    document.addEventListener('focusin', trapFocus, true);
    pollTimer = setInterval(poll, 80);
    watchdog = setTimeout(function () { if (!removed) finish(); }, MAX_WAIT_MS);
    document.documentElement.style.overflow = 'hidden';
    document.body.appendChild(overlay);
    focusFrame();
    poll();
  } catch (error) {
    setNativeCaptionCover(false);
    try { console.error('claude-moe-theme startup splash', error); } catch (ignored) {}
  }
})();
