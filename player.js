
// Audio stuff
const player = document.getElementById('episode-audio');
const restart = document.getElementById('restart');
const status = document.getElementById('player-status');
const duration = document.getElementById('episode-duration');

if (player) {
  player.addEventListener('loadedmetadata', () => {
    restart.disabled = false;
    status.textContent = 'Ready to listen.';

    if (duration && Number.isFinite(player.duration)) {
      const mins = Math.floor(player.duration / 60);
      const secs = Math.floor(player.duration % 60);
      duration.textContent = `${mins}:${String(secs).padStart(2, '0')}`;
    }
  });

  player.addEventListener('error', () => {
    restart.disabled = true;
    status.textContent = 'Unable to load the audio file.';
    console.error('Audio error:', player.error);
  });

  restart.addEventListener('click', () => {
    player.currentTime = 0;
  });
}

// Fictional social media buttons
const socialDialog = document.getElementById('social-dialog');

if (socialDialog) {
  document.querySelectorAll('[data-social]').forEach(button => {
    button.addEventListener('click', () => socialDialog.showModal());
  });
}

