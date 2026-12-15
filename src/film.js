// A short, silent film assembled from the two local clips. The seek bar
// covers both shots, even when their original durations differ.
export function initFilm({ play, pause }) {
  const dialog = document.querySelector('#film-dialog');
  const video = dialog.querySelector('video');
  const caption = dialog.querySelector('p');
  const button = dialog.querySelector('.film-controls button');
  const bar = dialog.querySelector('input');
  const output = dialog.querySelector('output');
  const shots = [
    [
      'connected-care',
      'Every person has a health story.',
      'It’s often scattered across visits, records, and results.',
    ],
    [
      'healthcare-research',
      'We’re building a way to bring those pieces together.',
      'BIONEX. A healthier future, connected.',
    ],
  ];
  const duration = 8;
  let shot = -1,
    ended = false;

  function syncButton() {
    button.innerHTML = video.paused ? play : pause;
    button.setAttribute('aria-label', ended ? 'Replay film' : video.paused ? 'Play film' : 'Pause film');
  }
  function update(seconds) {
    const position = Math.min(seconds, duration);
    const elapsed = shot * duration + position;
    const line = shots[shot][position < duration / 2 ? 1 : 2];
    if (caption.textContent !== line) caption.textContent = line;
    bar.value = (elapsed * 100) / (duration * shots.length);
    output.textContent = '0:' + String(Math.floor(elapsed)).padStart(2, '0') + ' / 0:16';
  }
  function start() {
    video.play().catch(syncButton);
  }
  function seek(time, playing) {
    const next = Math.min(Math.floor(time / duration), shots.length - 1);
    ended = false;
    if (shot !== next) {
      shot = next;
      const name = shots[shot][0];
      video.poster = '/video/' + name + '-poster.jpg';
      video.src = '/video/' + name + (innerWidth <= 800 ? '-mobile' : '') + '.mp4';
    }
    video.currentTime = time - shot * duration;
    update(video.currentTime);
    if (playing) start();
  }
  function advance() {
    if (ended || !dialog.open) return;
    if (shot + 1 < shots.length) seek((shot + 1) * duration, true);
    else {
      ended = true;
      video.pause();
      update(duration);
      syncButton();
    }
  }
  document.querySelectorAll('[data-film]').forEach((trigger) =>
    trigger.addEventListener('click', () => {
      dialog.showModal();
      seek(0, true);
    }),
  );
  dialog.addEventListener('close', () => video.pause());
  button.addEventListener('click', () => {
    if (ended) seek(0, true);
    else if (video.paused) start();
    else video.pause();
  });
  video.addEventListener('play', syncButton);
  video.addEventListener('pause', syncButton);
  video.addEventListener('ended', advance);
  video.addEventListener('error', () => {
    caption.textContent = 'The film could not load. You can read our vision on the page.';
  });
  video.addEventListener('timeupdate', () => {
    if (!dialog.open || ended) return;
    if (video.currentTime >= duration && !video.paused) advance();
    else update(video.currentTime);
  });
  bar.addEventListener('input', () =>
    seek((Number(bar.value) * duration * shots.length) / 100, !video.paused),
  );
}
