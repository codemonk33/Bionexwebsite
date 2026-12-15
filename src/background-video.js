export function initBackgroundVideo(app) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  let disposed = false;

  const updateVisibility = () => {
    app.dataset.backgroundVideoVisible = String(players.some((player) => player.visible));
  };
  const players = [...app.querySelectorAll('video[data-background-video]')].map((video) => {
    const section = video.closest('section');
    let visible = false;
    let failed = false;
    let attempt = 0;
    video.muted = true;
    video.defaultMuted = true;
    const canPlay = () =>
      !disposed &&
      !failed &&
      visible &&
      !document.hidden &&
      !reducedMotion.matches &&
      !connection?.saveData &&
      app.dataset.ambientPaused !== 'true' &&
      !document.body.classList.contains('menu-open') &&
      !app.querySelector('dialog[open]');
    const sync = () => {
      const currentAttempt = ++attempt;
      if (!canPlay()) {
        video.pause();
        section.dataset.videoState = failed
          ? 'fallback'
          : reducedMotion.matches || connection?.saveData
            ? 'static'
            : 'paused';
        return;
      }
      if (!video.hasAttribute('src')) {
        video.src = innerWidth <= 800 ? video.dataset.mobileSrc || video.dataset.src : video.dataset.src;
        video.load();
        video.playbackRate = 0.85;
      }
      section.dataset.videoState = 'loading';
      video
        .play()
        .then(() => {
          if (!canPlay()) video.pause();
          else if (currentAttempt === attempt) section.dataset.videoState = 'playing';
        })
        .catch(() => {
          if (currentAttempt === attempt && !disposed) section.dataset.videoState = 'static';
        });
    };
    const onError = () => {
      failed = true;
      video.hidden = true;
      sync();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        updateVisibility();
        sync();
      },
      { threshold: 0 },
    );
    observer.observe(video.parentElement);
    video.addEventListener('error', onError);
    return {
      get visible() {
        return visible;
      },
      sync,
      dispose() {
        attempt++;
        observer.disconnect();
        video.removeEventListener('error', onError);
        video.pause();
        video.removeAttribute('src');
        video.load();
        delete section.dataset.videoState;
      },
    };
  });

  const sync = () => players.forEach((player) => player.sync());
  reducedMotion.addEventListener('change', sync);
  connection?.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('bionex:menu', sync);
  document.addEventListener('bionex:ambient', sync);
  const dialogs = new MutationObserver(sync);
  app
    .querySelectorAll('dialog')
    .forEach((dialog) => dialogs.observe(dialog, { attributes: true, attributeFilter: ['open'] }));
  sync();
  return () => {
    disposed = true;
    dialogs.disconnect();
    reducedMotion.removeEventListener('change', sync);
    connection?.removeEventListener('change', sync);
    document.removeEventListener('visibilitychange', sync);
    document.removeEventListener('bionex:menu', sync);
    document.removeEventListener('bionex:ambient', sync);
    players.forEach((player) => player.dispose());
    delete app.dataset.backgroundVideoVisible;
  };
}
