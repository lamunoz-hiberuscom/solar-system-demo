/* ============================================
   INTERACTIVE SOLAR SYSTEM - JAVASCRIPT
   ============================================ */

// ============================================
// STATE MANAGEMENT
// ============================================

let state = {
    isPaused: false,
    speed: 1, // Global speed multiplier
    animationId: null
};

// ============================================
// DOM ELEMENTS
// ============================================

const pauseBtn = document.getElementById('pauseBtn');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const orbitalGroups = document.querySelectorAll('.orbital-group');
const spaceContainer = document.querySelector('.space-container');

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize event listeners and set up the solar system
 */
function init() {
    pauseBtn.addEventListener('click', togglePause);
    speedSlider.addEventListener('input', handleSpeedChange);
    
    // Set initial speed display
    updateSpeedDisplay();
}

// ============================================
// PAUSE/RESUME FUNCTIONALITY
// ============================================

/**
 * Toggle between paused and playing states
 * Updates the animation state and button appearance
 */
function togglePause() {
    state.isPaused = !state.isPaused;
    
    if (state.isPaused) {
        // Stop all animations
        spaceContainer.style.animationPlayState = 'paused';
        pauseBtn.classList.add('paused');
        pauseBtn.querySelector('.btn-text').textContent = 'Resume';
        pauseBtn.querySelector('.btn-icon').textContent = '▶';
    } else {
        // Resume all animations
        spaceContainer.style.animationPlayState = 'running';
        pauseBtn.classList.remove('paused');
        pauseBtn.querySelector('.btn-text').textContent = 'Pause';
        pauseBtn.querySelector('.btn-icon').textContent = '⏸';
    }
    
    // Pause/resume all orbital animations
    orbitalGroups.forEach(group => {
        group.style.animationPlayState = state.isPaused ? 'paused' : 'running';
    });
}

// ============================================
// SPEED CONTROL FUNCTIONALITY
// ============================================

/**
 * Handle speed slider changes
 * Updates the global speed multiplier for all orbital animations
 */
function handleSpeedChange(event) {
    state.speed = parseFloat(event.target.value);
    updateSpeedDisplay();
    applySpeed();
}

/**
 * Update the speed value display text
 */
function updateSpeedDisplay() {
    speedValue.textContent = state.speed.toFixed(1) + 'x';
}

/**
 * Apply the current speed to all orbital animations
 * This is done by manipulating animation-duration on orbital groups
 */
function applySpeed() {
    const animationDurationMap = {
        mercury: 4,
        venus: 7,
        earth: 10,
        mars: 19,
        jupiter: 120,
        saturn: 180,
        uranus: 240,
        neptune: 280
    };
    
    orbitalGroups.forEach(group => {
        const planet = group.dataset.planet;
        const baseDuration = animationDurationMap[planet];
        
        // Calculate new duration based on speed multiplier
        // Higher speed = shorter duration = faster orbit
        const newDuration = baseDuration / state.speed;
        
        group.style.animationDuration = newDuration + 's';
    });
}

// ============================================
// INITIALIZATION
// ============================================

// Start the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
