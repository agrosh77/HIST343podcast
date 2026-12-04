// The audio file can be added later without changing this code.
const player = document.getElementById('episode-audio');
const restart = document.getElementById('restart');
const status = document.getElementById('player-status');
const duration = document.getElementById('episode-duration');
if (player) {
  player.addEventListener('loadedmetadata', () => {
    restart.disabled = false;
    status.textContent = 'Ready to listen.';
    if (Number.isFinite(player.duration)) {
      const mins = Math.floor(player.duration / 60);
      const secs = Math.floor(player.duration % 60);
      duration.textContent = `${mins}:${String(secs).padStart(2, '0')}`;
    }
  });
  player.addEventListener('error', () => {
    restart.disabled = true;
    status.textContent = 'The recording is coming soon.';
  });
  restart.addEventListener('click', () => { player.currentTime = 0; });
}
// Fictional social media buttons open an explanatory message, not external links.
const socialDialog = document.getElementById('social-dialog');
if (socialDialog) {
  document.querySelectorAll('[data-social]').forEach(button => {
    button.addEventListener('click', () => socialDialog.showModal());
  });
}
