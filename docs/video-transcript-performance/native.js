const screen = document.querySelector('#screen');
const trigger = document.querySelector('#load-player');
const status = document.querySelector('#status');

// Both native variants register the same API events. In the facade, neither
// the iframe nor the API script exists until the Play button is activated.
let apiReady;
function loadYouTubeAPI() {
  apiReady ??= new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = resolve;
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.addEventListener('error', () => {
      script.remove();
      apiReady = undefined;
      reject();
    }, { once: true });
    document.head.append(script);
  });
  return apiReady;
}

async function observePlayer(iframe, failed) {
  try {
    await loadYouTubeAPI();
    if (!iframe.isConnected) return;
    return new YT.Player(iframe, {
      events: {
        onReady() {
          performance.mark('youtube-ready');
          iframe.dispatchEvent(new Event('player-ready'));
        },
        onStateChange(event) {
          if (event.data === YT.PlayerState.PLAYING) performance.mark('youtube-playing');
        },
        onError(event) {
          performance.mark(`youtube-error-${event.data}`);
          failed();
        },
      },
    });
  } catch {
    failed();
  }
}

if (trigger) {
  trigger.hidden = false;
  trigger.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    const url = new URL('https://www.youtube.com/embed/93UgG72os8M');
    url.search = new URLSearchParams({ enablejsapi: 1, playsinline: 1, rel: 0, autoplay: 1, origin: location.origin });
    iframe.src = url.href;
    iframe.title = 'W3C Web Accessibility Perspectives: Keyboard Compatibility';
    iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.tabIndex = 0;

    performance.mark('play-activated');
    status.textContent = 'Loading YouTube player…';
    requestAnimationFrame(() => requestAnimationFrame(() => performance.mark('feedback-frame')));
    const hadFocus = document.activeElement === trigger;
    trigger.hidden = true;
    screen.append(iframe);
    if (hadFocus) iframe.focus({ preventScroll: true });

    let player;
    const timeout = setTimeout(() => fail('The YouTube player did not become ready.'), 25_000);
    function fail(message) {
      if (!iframe.isConnected) return;
      clearTimeout(timeout);
      const hadPlayerFocus = document.activeElement === iframe;
      player?.destroy();
      iframe.remove();
      trigger.hidden = false;
      if (hadPlayerFocus) trigger.focus({ preventScroll: true });
      status.textContent = `${message} Try Play again or use the watch link below.`;
    }

    iframe.addEventListener('player-ready', () => {
      clearTimeout(timeout);
      status.textContent = 'YouTube player ready. If playback doesn’t start, press Play in the player.';
    }, { once: true });
    observePlayer(iframe, () => fail('YouTube could not load this video.')).then((instance) => { player = instance; });
  });
} else {
  observePlayer(document.querySelector('#player'), () => {
    status.textContent = 'YouTube could not load this video. Try the watch link below.';
  });
}
