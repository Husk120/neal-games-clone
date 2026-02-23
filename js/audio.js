// Procedural Sound Engine
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type = 'sine', freq = 440, duration = 0.1, vol = 0.1) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
}

// Sound presets
window.sfx = {
    click: () => playSound('sine', 600, 0.05),
    success: () => { playSound('square', 440, 0.1); setTimeout(() => playSound('square', 660, 0.15), 100); },
    fail: () => playSound('sawtooth', 150, 0.3),
    pop: () => playSound('sine', 800, 0.05, 0.2)
};