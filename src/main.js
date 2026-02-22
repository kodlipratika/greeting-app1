/**
 * Greeting App - Main Application Logic
 * Handles UI interactions and animation triggering
 */

const ANIMATION_TYPES = {
  CONFETTI: 'confetti',
  PARTY_POPPER: 'partyPopper',
  GLOWING_BURST: 'glowingBurst',
};

/**
 * Clears all existing animations from the container
 */
function clearAnimations() {
  const container = document.getElementById('animation-container');
  if (container) {
    container.innerHTML = '';
  }
}

/**
 * Confetti animation - colorful falling particles
 */
function runConfettiAnimation() {
  const container = document.getElementById('animation-container');
  const colors = ['#7c3aed', '#ec4899', '#22c55e', '#f59e0b', '#3b82f6'];
  const particleCount = 80;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'confetti-particle';
    particle.style.cssText = `
      position: absolute;
      width: 10px;
      height: 10px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}vw;
      top: -20px;
      opacity: 1;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      animation: confetti-fall ${1.5 + Math.random()}s ease-out forwards;
      animation-delay: ${Math.random() * 0.3}s;
    `;
    particle.dataset.animation = 'confetti';
    container.appendChild(particle);

    setTimeout(() => particle.remove(), 2500);
  }
}

/**
 * Party popper effect - burst of streamers from center
 */
function runPartyPopperAnimation() {
  const container = document.getElementById('animation-container');
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a855f7', '#06b6d4'];
  const streamerCount = 40;

  for (let i = 0; i < streamerCount; i++) {
    const angle = (Math.PI * 2 * i) / streamerCount + Math.random() * 0.5;
    const distance = 300 + Math.random() * 200;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    const streamer = document.createElement('div');
    streamer.className = 'party-streamer';
    streamer.style.cssText = `
      position: absolute;
      left: ${centerX}px;
      top: ${centerY}px;
      width: 8px;
      height: 8px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: 50%;
      transform-origin: center;
      animation: party-streamer-burst 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    `;
    streamer.dataset.animation = 'party';
    streamer.dataset.tx = String(tx);
    streamer.dataset.ty = String(ty);
    streamer.style.setProperty('--tx', `${tx}px`);
    streamer.style.setProperty('--ty', `${ty}px`);
    container.appendChild(streamer);
    setTimeout(() => streamer.remove(), 1300);
  }
}

/**
 * Glowing burst animation - radial expanding glow
 */
function runGlowingBurstAnimation() {
  const container = document.getElementById('animation-container');
  const burst = document.createElement('div');
  burst.className = 'glowing-burst';
  burst.style.cssText = `
    position: absolute;
    left: 50%;
    top: 50%;
    width: 100px;
    height: 100px;
    margin-left: -50px;
    margin-top: -50px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(124, 58, 237, 0.8) 0%,
      rgba(236, 72, 153, 0.5) 40%,
      rgba(34, 197, 94, 0.2) 70%,
      transparent 100%
    );
    animation: glowing-burst-expand 1.5s ease-out forwards;
    pointer-events: none;
  `;
  burst.dataset.animation = 'glow';
  container.appendChild(burst);
  setTimeout(() => burst.remove(), 1600);
}

// Add animation keyframes to document
const styleSheet = document.createElement('style');
styleSheet.id = 'greet-app-animations';
styleSheet.textContent = `
  @keyframes confetti-fall {
    from {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    to {
      transform: translateY(100vh) rotate(720deg);
      opacity: 0;
    }
  }
  @keyframes party-streamer-burst {
    from {
      transform: translate(0, 0) scale(1);
      opacity: 1;
    }
    to {
      transform: translate(var(--tx, 200px), var(--ty, 0)) scale(0);
      opacity: 0;
    }
  }
  @keyframes glowing-burst-expand {
    from {
      transform: scale(0);
      opacity: 1;
    }
    to {
      transform: scale(15);
      opacity: 0;
    }
  }
`;
if (typeof document !== 'undefined' && document.head) {
  document.head.appendChild(styleSheet);
}

/**
 * Get a random animation type
 */
function getRandomAnimation() {
  const types = Object.values(ANIMATION_TYPES);
  return types[Math.floor(Math.random() * types.length)];
}

/**
 * Run the specified animation type
 */
function runAnimation(type) {
  switch (type) {
    case ANIMATION_TYPES.CONFETTI:
      runConfettiAnimation();
      break;
    case ANIMATION_TYPES.PARTY_POPPER:
      runPartyPopperAnimation();
      break;
    case ANIMATION_TYPES.GLOWING_BURST:
      runGlowingBurstAnimation();
      break;
    default:
      runConfettiAnimation();
  }
}

/**
 * Initialize the application
 */
function init() {
  const nameInput = document.getElementById('name-input');
  const greetBtn = document.getElementById('greet-btn');
  const greetingOutput = document.getElementById('greeting-output');

  greetBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const displayName = name || 'Guest';
    greetingOutput.textContent = `Hello ${displayName}`;

    // Clear previous animation, then run new one after a brief delay
    clearAnimations();
    requestAnimationFrame(() => {
      const animationType = getRandomAnimation();
      runAnimation(animationType);
    });
  });
}

// Export for testing
export { ANIMATION_TYPES, clearAnimations, getRandomAnimation, init, runAnimation };

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
