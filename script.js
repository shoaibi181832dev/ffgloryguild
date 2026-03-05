// Particles
window.addEventListener('DOMContentLoaded', function () {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (4 + Math.random() * 9) + 's';
    p.style.animationDelay = (Math.random() * 9) + 's';
    const size = (1 + Math.random() * 3) + 'px';
    p.style.width = p.style.height = size;
    if (Math.random() > 0.6) p.style.background = '#ffd700';
    container.appendChild(p);
  }
});

// DM Button handler - used on plan pages
function handleDM(event) {
  const input = document.getElementById('guildInput');
  if (!input) return;
  const id = input.value.trim();
  if (!id) {
    event.preventDefault();
    input.style.borderColor = '#ff4500';
    input.style.boxShadow = '0 0 15px #ff450066';
    input.placeholder = '⚠️ Pehle Guild ID daalo!';
    setTimeout(() => {
      input.style.borderColor = '';
      input.style.boxShadow = '';
      input.placeholder = 'Yahan apni Guild ID daalo...';
    }, 2000);
    return;
  }
  // Save to clipboard
  const planName = document.querySelector('.plan-tag') ? document.querySelector('.plan-tag').textContent : '';
  const price = document.querySelector('.plan-detail-price') ? document.querySelector('.plan-detail-price').textContent.trim() : '';
  try {
    navigator.clipboard.writeText('Plan: ' + planName + ' | Price: ' + price + ' | Guild ID: ' + id);
  } catch (e) {}
}