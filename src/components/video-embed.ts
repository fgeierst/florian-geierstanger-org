interface Player {
  destroy(): void;
}

interface YouTubeAPI {
  Player: new (iframe: HTMLIFrameElement, options: {
    events: {
      onReady: () => void;
      onError: () => void;
      onAutoplayBlocked: () => void;
    };
  }) => Player;
}

const youtubeWindow = window as Window & {
  YT?: YouTubeAPI;
  onYouTubeIframeAPIReady?: () => void;
};

const loadTimeout = 25_000;
let apiRequest: Promise<YouTubeAPI> | undefined;

function loadYouTubeAPI() {
  const existingApi = youtubeWindow.YT;
  if (existingApi?.Player) return Promise.resolve(existingApi);

  apiRequest ??= new Promise<YouTubeAPI>((resolve, reject) => {
    const previousCallback = youtubeWindow.onYouTubeIframeAPIReady;
    const script = document.createElement("script");

    function cleanup() {
      window.clearTimeout(timeout);
      if (youtubeWindow.onYouTubeIframeAPIReady === ready) {
        youtubeWindow.onYouTubeIframeAPIReady = previousCallback;
      }
    }

    function fail() {
      cleanup();
      script.remove();
      reject(new Error("YouTube IFrame API did not load"));
    }

    function ready() {
      const api = youtubeWindow.YT;
      if (api?.Player) {
        cleanup();
        resolve(api);
      } else {
        fail();
      }
      previousCallback?.();
    }

    const timeout = window.setTimeout(fail, loadTimeout);
    youtubeWindow.onYouTubeIframeAPIReady = ready;
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.addEventListener("error", fail, { once: true });
    document.head.append(script);
  }).catch((error) => {
    apiRequest = undefined;
    throw error;
  });

  return apiRequest;
}

function observeVimeo(iframe: HTMLIFrameElement, ready: () => void, fail: () => void) {
  const origin = "https://player.vimeo.com";
  const ping = () => iframe.contentWindow?.postMessage({ method: "ping" }, origin);

  // Vimeo's player signals readiness with a ready event or a response to ping.
  const receive = (message: MessageEvent) => {
    if (message.origin !== origin || message.source !== iframe.contentWindow) return;
    let data = message.data;
    if (typeof data === "string") {
      try {
        data = JSON.parse(data);
      } catch {
        return;
      }
    }
    if (data?.event === "error") fail();
    if (data?.event === "ready" || data?.method === "ping") ready();
  };

  window.addEventListener("message", receive);
  iframe.addEventListener("load", ping, { once: true });
  return () => {
    window.removeEventListener("message", receive);
    iframe.removeEventListener("load", ping);
  };
}

export class VideoEmbed extends HTMLElement {
  #dispose?: () => void;

  connectedCallback() {
    const screen = this.querySelector<HTMLElement>("[data-screen]");
    const play = this.querySelector<HTMLButtonElement>("[data-play]");
    const status = this.querySelector<HTMLElement>("[data-status]");
    const { provider, embedUrl, title, loading, blocked, failed } = this.dataset;
    if (!screen || !play || !status || !provider || !embedUrl || !title || !loading || !blocked || !failed || this.#dispose) return;

    let stopPlayback: (() => void) | undefined;
    const startPlayback = () => {
      if (stopPlayback) return;

      const url = new URL(embedUrl);
      if (provider === "youtube") url.searchParams.set("origin", window.location.origin);

      const iframe = document.createElement("iframe");
      iframe.src = url.href;
      iframe.title = title;
      iframe.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";

      let disposePlayer: (() => void) | undefined;
      let active = true;
      let autoplayBlocked = false;

      const stop = () => {
        active = false;
        window.clearTimeout(timeout);
        disposePlayer?.();
        iframe.remove();
        stopPlayback = undefined;
        play.hidden = false;
      };

      const fail = () => {
        if (!active) return;
        const hadFocus = document.activeElement === iframe;
        stop();
        status.textContent = failed;
        if (hadFocus) play.focus({ preventScroll: true });
      };

      const timeout = window.setTimeout(fail, loadTimeout);
      const ready = () => {
        if (!active) return;
        window.clearTimeout(timeout);
        if (!autoplayBlocked) status.textContent = "";
      };

      iframe.addEventListener("error", fail, { once: true });
      if (provider === "vimeo") disposePlayer = observeVimeo(iframe, ready, fail);

      stopPlayback = stop;
      const hadFocus = document.activeElement === play;
      status.textContent = loading;
      screen.append(iframe);
      play.hidden = true;
      if (hadFocus) iframe.focus({ preventScroll: true });

      if (provider !== "youtube") return;
      void loadYouTubeAPI().then((api) => {
        if (!active) return;
        const player = new api.Player(iframe, {
          events: {
            onReady: ready,
            onError: fail,
            onAutoplayBlocked: () => {
              if (!active) return;
              autoplayBlocked = true;
              status.textContent = blocked;
            },
          },
        });
        disposePlayer = () => player.destroy();
      }).catch(fail);
    };

    play.addEventListener("click", startPlayback);
    play.hidden = false;
    this.#dispose = () => {
      stopPlayback?.();
      play.removeEventListener("click", startPlayback);
      play.hidden = true;
      status.textContent = "";
    };
  }

  disconnectedCallback() {
    this.#dispose?.();
    this.#dispose = undefined;
  }
}
