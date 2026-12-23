'use strict';

const views = [...document.querySelectorAll('.view')];
const navButtons = [...document.querySelectorAll('[data-view]')];
const desktopNavButtons = [...document.querySelectorAll('.desktop-nav [data-view]')];
const mobileNavButtons = [...document.querySelectorAll('.mobile-nav [data-view]')];
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function showView(viewName) {
  const target = document.getElementById(viewName);
  if (!target) return;
  views.forEach((view) => {
    const active = view.id === viewName;
    view.classList.toggle('is-visible', active);
    view.hidden = !active;
  });
  [...desktopNavButtons, ...mobileNavButtons].forEach((button) => {
    const active = button.dataset.view === viewName;
    button.classList.toggle('is-active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

navButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const viewName = button.dataset.view;
    showView(viewName);
    if (button.dataset.filterAfter) setPhotoFilter(button.dataset.filterAfter);
  });
});

// Gallery filters and full-size image viewer.
const photoCards = [...document.querySelectorAll('.photo-card')];
const filterButtons = [...document.querySelectorAll('.filter-button')];
const lightbox = document.getElementById('photoLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');

function setPhotoFilter(category) {
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === category;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  photoCards.forEach((card) => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  });
}

filterButtons.forEach((button) => button.addEventListener('click', () => setPhotoFilter(button.dataset.filter)));
photoCards.forEach((card) => {
  card.addEventListener('click', () => {
    lightboxImage.src = card.dataset.full;
    lightboxImage.alt = card.querySelector('img').alt;
    lightboxCaption.textContent = card.dataset.caption;
    lightbox.showModal();
  });
});
document.getElementById('closeLightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });

// The main letter unfolds in place rather than repeating the first site's envelope idea.
const letterPreview = document.getElementById('letterPreview');
const letterFull = document.getElementById('letterFull');
document.getElementById('openLetter').addEventListener('click', () => {
  letterPreview.hidden = true;
  letterFull.hidden = false;
});
document.getElementById('closeLetter').addEventListener('click', () => {
  letterFull.hidden = true;
  letterPreview.hidden = false;
  document.getElementById('letterPreview').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Short Open When notes. These are editable in this file.
const openWhenNotes = {
  miss: {
    title: 'When you miss me',
    message: "Hi, Baby. I hope looking through this little space makes you feel a little closer to me. You can look through our pictures, remember our little moments, and play our song. I'm looking forward to the next time I get to see you. ♡"
  },
  heavy: {
    title: 'When things feel heavy',
    message: "Hi, Baby. Take a breath muna, okay? You don't have to figure everything out all at once. Be gentle with yourself today. I hope you remember that you are loved, and that you don't have to be at your best every single day. ♡"
  },
  smile: {
    title: 'When you need a smile',
    message: "Baby, go look at our photobooth pictures. Some of those faces deserve an award HAHAHA. And remember, our Angkas handshake is still mandatory. I hope this made you smile, even just a little. ♡"
  }
};
const openWhenDialog = document.getElementById('openWhenDialog');
document.querySelectorAll('.open-when-card').forEach((button) => {
  button.addEventListener('click', () => {
    const note = openWhenNotes[button.dataset.note];
    if (!note) return;
    document.getElementById('openWhenTitle').textContent = note.title;
    document.getElementById('openWhenMessage').textContent = note.message;
    openWhenDialog.showModal();
  });
});
document.getElementById('closeMessage').addEventListener('click', () => openWhenDialog.close());
openWhenDialog.addEventListener('click', (event) => { if (event.target === openWhenDialog) openWhenDialog.close(); });

// Handshake.exe interaction.
const runHandshake = document.getElementById('runHandshake');
const protocolResult = document.getElementById('protocolResult');
runHandshake.addEventListener('click', () => {
  protocolResult.hidden = false;
  runHandshake.innerHTML = 'Run handshake again <span>↻</span>';
  showToast('Protocol complete. Ingat, Baby! ♡');
});

// Random little reminders, all based on the supplied photos, song, and ritual.
const littleReminders = [
  'Photobooth faces like these deserve their own little award.',
  'The Angkas handshake is official protocol. No skipping.',
  'One song, no playlist: Nothing by Bruno Major.',
  'A few pictures, a few expressions, and a whole lot of us.',
  'Reminder: I still have more pictures to take with you, Baby. ♡'
];
let lastReminderIndex = -1;
document.getElementById('surpriseButton').addEventListener('click', () => {
  let nextIndex = Math.floor(Math.random() * littleReminders.length);
  if (littleReminders.length > 1 && nextIndex === lastReminderIndex) nextIndex = (nextIndex + 1) % littleReminders.length;
  lastReminderIndex = nextIndex;
  const output = document.getElementById('surpriseMessage');
  output.animate([{ opacity: .35, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, easing: 'ease-out' });
  output.textContent = littleReminders[nextIndex];
});

// Small sunflower in the header is a hidden Easter egg.
const sunflowerSecret = document.getElementById('sunflowerSecret');
sunflowerSecret.addEventListener('click', () => {
  const hiddenNote = document.getElementById('hiddenNote');
  hiddenNote.hidden = false;
  hiddenNote.scrollIntoView({ behavior: 'smooth', block: 'center' });
  sunflowerSecret.classList.add('is-found');
  showToast('You found a tiny secret. ✿');
});

// One local song only. The player is intentionally not autoplayed.
const audio = document.getElementById('ourSong');
const playPause = document.getElementById('playPause');
const playIcon = document.getElementById('playIcon');
const musicProgress = document.getElementById('musicProgress');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const musicDisc = document.querySelector('.music-disc');

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remaining}`;
}

function updatePlayerState() {
  const playing = !audio.paused;
  playIcon.textContent = playing ? 'Ⅱ' : '▶';
  playPause.setAttribute('aria-label', playing ? 'Pause Nothing' : 'Play Nothing');
  playPause.setAttribute('aria-pressed', String(playing));
  musicDisc.classList.toggle('is-playing', playing);
}

async function togglePlayback() {
  if (audio.paused) {
    try {
      await audio.play();
    } catch (error) {
      showToast('The song could not be played. Check that the audio file is present.');
      console.error('Audio playback failed:', error);
    }
  } else {
    audio.pause();
  }
  updatePlayerState();
}

playPause.addEventListener('click', togglePlayback);
document.getElementById('playFromMemory').addEventListener('click', async () => {
  showView('memories');
  await togglePlayback();
});
audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
  musicProgress.max = String(audio.duration || 100);
});
audio.addEventListener('timeupdate', () => {
  currentTimeEl.textContent = formatTime(audio.currentTime);
  if (!musicProgress.matches(':active')) musicProgress.value = String(audio.currentTime);
});
audio.addEventListener('play', updatePlayerState);
audio.addEventListener('pause', updatePlayerState);
audio.addEventListener('ended', updatePlayerState);
audio.addEventListener('error', () => showToast('Audio file not found. Check assets/audio/.'));
musicProgress.addEventListener('input', () => {
  if (Number.isFinite(audio.duration)) audio.currentTime = Number(musicProgress.value);
});

// Keep internal navigation predictable if the browser opens a #home link.
window.addEventListener('hashchange', () => {
  const requested = window.location.hash.slice(1);
  if (document.getElementById(requested)?.classList.contains('view')) showView(requested);
});
