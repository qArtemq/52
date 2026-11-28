/**
 * Обёртка над YouTube IFrame Player API.
 * Контейнер — элемент #exercise-video (внутри создаётся iframe).
 *
 * ytVideo.open(id, { start, onTime })  — открыть ролик (и сразу играть)
 * ytVideo.stop()                        — остановить и перестать следить за временем
 * ytVideo.pause() / play() / toggle()
 * ytVideo.seekBy(sec)                   — перемотка на +/- секунд
 * ytVideo.getTime()                     — текущая секунда
 * ytVideo.onError = (code) => {}        — ролик не загрузился
 */
const ytVideo = (function () {
  const POLL_MS = 250;

  let player = null;
  let ready = false;
  let apiLoading = false;
  let current = null;   // { id, start }
  let onTime = null;
  let timer = null;
  let pendingSeek = 0;   // секунда, на которую надо перемотать, когда ролик заиграет

  function container() {
    return document.getElementById('exercise-video');
  }

  function loadApi() {
    if (window.YT && window.YT.Player) {
      createPlayer();
      return;
    }
    if (apiLoading) return;
    apiLoading = true;
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof prev === 'function') prev();
      createPlayer();
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = function () {
      apiLoading = false;
      if (api.onError) api.onError('api');
    };
    document.head.appendChild(s);
  }

  function createPlayer() {
    if (player) return;
    const host = document.createElement('div');
    container().appendChild(host);

    const vars = {
      autoplay: 1,
      // Стартовую секунду не задаём здесь: с start>0 автозапуск в Chrome не срабатывает.
      // Перематываем в onStateChange, когда ролик уже играет.
      playsinline: 1,
      rel: 0,
      modestbranding: 1,
      hl: 'ru',
      cc_lang_pref: 'ru'
    };
    if (location.protocol.startsWith('http')) vars.origin = location.origin;

    player = new YT.Player(host, {
      width: '100%',
      height: '100%',
      videoId: current ? current.id : undefined,
      playerVars: vars,
      events: {
        onReady: function (e) {
          ready = true;
          // автозапуск мог не сработать (политика браузера) — подталкиваем
          try { e.target.playVideo(); } catch (err) { /* ignore */ }
        },
        onError: function (e) {
          if (api.onError) api.onError(e && e.data);
        }
      }
    });
  }

  // Повторный loadVideoById на готовом плеере не стартует (state -1),
  // а свежесозданный плеер с autoplay=1 играет надёжно — поэтому пересоздаём.
  function destroyPlayer() {
    if (player) {
      try { player.destroy(); } catch (e) { /* ignore */ }
    }
    player = null;
    ready = false;
    const c = container();
    if (c) c.innerHTML = '';
  }

  function startPolling() {
    stopPolling();
    timer = setInterval(function () {
      if (!ready || !current) return;
      try {
        const t = player.getCurrentTime();
        // Ролик уже играет с нуля — перематываем на нужную секунду
        if (pendingSeek > 0) {
          if (player.getPlayerState() === 1 && t > 0.5) {
            const target = pendingSeek;
            pendingSeek = 0;
            player.seekTo(target, true);
          }
          return;
        }
        if (onTime) onTime(t);
      } catch (e) { /* плеер ещё не готов */ }
    }, POLL_MS);
  }

  function stopPolling() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  const api = {
    onError: null,

    open: function (id, opts) {
      opts = opts || {};
      current = { id: id, start: Math.max(0, Math.floor(opts.start || 0)) };
      pendingSeek = current.start;
      onTime = typeof opts.onTime === 'function' ? opts.onTime : null;
      startPolling();
      destroyPlayer();
      loadApi();
    },

    stop: function () {
      stopPolling();
      onTime = null;
      current = null;
      pendingSeek = 0;
      destroyPlayer();
    },

    pause: function () {
      if (ready) {
        try { player.pauseVideo(); } catch (e) { /* ignore */ }
      }
    },

    play: function () {
      if (ready) {
        try { player.playVideo(); } catch (e) { /* ignore */ }
      }
    },

    getState: function () {
      try { return ready ? player.getPlayerState() : -2; } catch (e) { return -2; }
    },

    isPlaying: function () {
      try {
        return ready && player.getPlayerState() === 1;
      } catch (e) {
        return false;
      }
    },

    toggle: function () {
      if (api.isPlaying()) api.pause(); else api.play();
    },

    getTime: function () {
      try {
        return ready ? player.getCurrentTime() || 0 : 0;
      } catch (e) {
        return 0;
      }
    },

    seekBy: function (sec) {
      if (!ready) return;
      try {
        player.seekTo(Math.max(0, player.getCurrentTime() + sec), true);
      } catch (e) { /* ignore */ }
    }
  };

  return api;
})();
