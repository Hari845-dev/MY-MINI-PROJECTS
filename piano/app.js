// ============================================================================
// THEME MANAGER MODULE - Manages instrument themes dynamically
// ============================================================================

class ThemeManager {
    constructor() {
        this.themes = {
            piano: {
                name: 'Piano',
                icon: '🎹',
                colors: {
                    primary: '#667eea',
                    secondary: '#764ba2'
                }
            },
            guitar: {
                name: 'Guitar',
                icon: '🎸',
                colors: {
                    primary: '#8B4513',
                    secondary: '#A0522D'
                }
            },
            organ: {
                name: 'Organ',
                icon: '🎛️',
                colors: {
                    primary: '#00FF64',
                    secondary: '#00AA40'
                }
            },
            synth: {
                name: 'Synth',
                icon: '🎚️',
                colors: {
                    primary: '#FF006E',
                    secondary: '#8338EC'
                }
            }
        };
        this.currentTheme = 'piano';
    }
    
    // Apply theme to the document
    applyTheme(instrumentName) {
        // Remove all theme classes
        Object.keys(this.themes).forEach(theme => {
            document.body.classList.remove(`theme-${theme}`);
        });
        
        // Add transition class
        document.body.classList.add('theme-transitioning');
        
        // Apply new theme
        document.body.classList.add(`theme-${instrumentName}`);
        
        // Update header with icon
        const header = document.querySelector('h1');
        if (header) {
            const icon = this.themes[instrumentName].icon;
            const name = this.themes[instrumentName].name;
            header.textContent = `${icon} Digital ${name}`;
        }
        
        // Remove transition class after animation
        setTimeout(() => {
            document.body.classList.remove('theme-transitioning');
        }, 600);
        
        this.currentTheme = instrumentName;
        localStorage.setItem('pianoTheme', instrumentName);
    }
    
    // Get current theme
    getCurrentTheme() {
        return this.currentTheme;
    }
    
    // Load theme preference from localStorage
    loadThemePreference() {
        const savedTheme = localStorage.getItem('pianoTheme') || 'piano';
        this.applyTheme(savedTheme);
    }
}

// ============================================================================

class AudioEngine {
    constructor() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.audioContext.createGain();
        this.masterGain.connect(this.audioContext.destination);
        this.masterGain.gain.value = 0.5;
        
        // Recording setup
        this.mediaRecorder = null;
        this.recordingChunks = [];
        this.isRecording = false;
        
        // Metronome setup
        this.metronomeOscillator = null;
        this.metronomeGain = null;
        this.isMetronomeActive = false;
    }
    
    // Resume audio context on user interaction
    resume() {
        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }
    
    // Set master volume
    setVolume(value) {
        this.masterGain.gain.value = value;
    }
    
    // Start recording
    startRecording() {
        this.recordingChunks = [];
        const dest = this.audioContext.createMediaStreamDestination();
        this.masterGain.connect(dest);
        this.mediaRecorder = new MediaRecorder(dest.stream);
        this.mediaRecorder.ondataavailable = (e) => this.recordingChunks.push(e.data);
        this.mediaRecorder.start();
        this.isRecording = true;
    }
    
    // Stop recording and return blob
    stopRecording() {
        return new Promise((resolve) => {
            this.mediaRecorder.onstop = () => {
                const blob = new Blob(this.recordingChunks, { type: 'audio/webm' });
                resolve(blob);
                this.isRecording = false;
            };
            this.mediaRecorder.stop();
        });
    }
    
    // Download recording as audio file
    downloadRecording(blob, filename = 'piano-recording.webm') {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    }
    
    // Play metronome click
    playMetronomeClick() {
        const now = this.audioContext.currentTime;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        
        osc.frequency.value = 800;
        osc.type = 'sine';
        
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        
        osc.connect(gain);
        gain.connect(this.masterGain);
        
        osc.start(now);
        osc.stop(now + 0.1);
    }
}

// ============================================================================
// NOTE MANAGER MODULE - Manages note data and frequencies
// ============================================================================

class NoteManager {
    constructor() {
        // Base notes for octave 4 (A4 = 440Hz)
        this.baseNotes = [
            { name: 'C', freq: 261.63, type: 'white', keyCode: 'A' },
            { name: 'C#', freq: 277.18, type: 'black', keyCode: null },
            { name: 'D', freq: 293.66, type: 'white', keyCode: 'S' },
            { name: 'D#', freq: 311.13, type: 'black', keyCode: null },
            { name: 'E', freq: 329.63, type: 'white', keyCode: 'D' },
            { name: 'F', freq: 349.23, type: 'white', keyCode: 'F' },
            { name: 'F#', freq: 369.99, type: 'black', keyCode: null },
            { name: 'G', freq: 392.00, type: 'white', keyCode: 'G' },
            { name: 'G#', freq: 415.30, type: 'black', keyCode: null },
            { name: 'A', freq: 440.00, type: 'white', keyCode: 'H' },
            { name: 'A#', freq: 466.16, type: 'black', keyCode: null },
            { name: 'B', freq: 493.88, type: 'white', keyCode: 'J' }
        ];
    }
    
    // Get frequency for a note name and octave
    getFrequency(noteName, octave) {
        const baseNote = this.baseNotes.find(n => n.name === noteName);
        if (!baseNote) return null;
        return baseNote.freq * Math.pow(2, octave - 4);
    }
    
    // Get all notes for given octaves
    getNotesInRange(startOctave, endOctave) {
        const notes = [];
        for (let octave = startOctave; octave <= endOctave; octave++) {
            this.baseNotes.forEach(note => {
                const freq = this.getFrequency(note.name, octave);
                notes.push({
                    ...note,
                    octave,
                    fullName: `${note.name}${octave}`,
                    frequency: freq
                });
            });
        }
        return notes;
    }
    
    // Detect chord from active notes
    detectChord(noteNames) {
        if (noteNames.length < 2) return null;
        
        // Extract base note names without octave
        const baseNames = noteNames.map(name => name.replace(/\d+/, '')).sort();
        const chordPatterns = {
            'C,E,G': 'C Major',
            'C,D#,G': 'C Minor',
            'C,E,G,B': 'C Major 7',
            'C,E,G,A#': 'C Dominant 7',
            'D,F#,A': 'D Major',
            'D,F,A': 'D Minor',
            'E,G#,B': 'E Major',
            'E,G,B': 'E Minor',
            'F,A,C': 'F Major',
            'F,A#,C': 'F Minor',
            'G,B,D': 'G Major',
            'G,A#,D': 'G Minor',
            'A,C#,E': 'A Major',
            'A,C,E': 'A Minor'
        };
        
        const key = baseNames.join(',');
        return chordPatterns[key] || null;
    }
}

// ============================================================================
// INSTRUMENT MODULE - Defines instrument sound characteristics
// ============================================================================

class InstrumentConfig {
    constructor() {
        this.instruments = {
            piano: {
                waveform: 'sine',
                attack: 0.01,
                decay: 0.1,
                sustain: 0.5,
                release: 0.15,
                attackGain: 0.7
            },
            organ: {
                waveform: 'sine',
                attack: 0.05,
                decay: 0.05,
                sustain: 0.8,
                release: 0.2,
                attackGain: 0.8
            },
            guitar: {
                waveform: 'triangle',
                attack: 0.02,
                decay: 0.15,
                sustain: 0.2,
                release: 0.05,
                attackGain: 0.9
            },
            synth: {
                waveform: 'square',
                attack: 0.05,
                decay: 0.1,
                sustain: 0.6,
                release: 0.1,
                attackGain: 0.75
            }
        };
    }
    
    // Get configuration for instrument
    get(instrument) {
        return this.instruments[instrument] || this.instruments.piano;
    }
}

// ============================================================================
// SYNTH MODULE - Handles oscillator creation and playback
// ============================================================================

class Synth {
    constructor(audioEngine, instrumentConfig, sustain = false) {
        this.audioEngine = audioEngine;
        this.instrumentConfig = instrumentConfig;
        this.sustainPedalActive = sustain;
        this.activeOscillators = new Map();
        this.currentInstrument = 'piano';
    }
    
    // Play a note with given frequency
    playNote(noteName, frequency, element = null) {
        if (this.activeOscillators.has(noteName)) return;
        
        this.audioEngine.resume();
        const now = this.audioEngine.audioContext.currentTime;
        const config = this.instrumentConfig.get(this.currentInstrument);
        
        // Create nodes
        const osc = this.audioEngine.audioContext.createOscillator();
        const gainNode = this.audioEngine.audioContext.createGain();
        
        osc.type = config.waveform;
        osc.frequency.value = frequency;
        
        // ADSR Envelope
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(config.attackGain, now + config.attack);
        gainNode.gain.linearRampToValueAtTime(config.sustain, now + config.attack + config.decay);
        
        osc.connect(gainNode);
        gainNode.connect(this.audioEngine.masterGain);
        osc.start(now);
        
        // Store oscillator data
        this.activeOscillators.set(noteName, {
            osc,
            gainNode,
            config,
            startTime: now
        });
        
        // Visual feedback
        if (element) element.classList.add('active');
    }
    
    // Stop a note with release envelope
    stopNote(noteName, element = null) {
        const sound = this.activeOscillators.get(noteName);
        if (!sound) return;
        
        const now = this.audioEngine.audioContext.currentTime;
        const releaseTime = this.sustainPedalActive ? sound.config.release * 2 : sound.config.release;
        
        sound.gainNode.gain.linearRampToValueAtTime(0, now + releaseTime);
        sound.osc.stop(now + releaseTime);
        
        this.activeOscillators.delete(noteName);
        
        if (element) element.classList.remove('active');
    }
    
    // Stop all active notes
    stopAll() {
        for (const [noteName, sound] of this.activeOscillators.entries()) {
            const now = this.audioEngine.audioContext.currentTime;
            sound.gainNode.gain.linearRampToValueAtTime(0, now + 0.05);
            sound.osc.stop(now + 0.05);
        }
        this.activeOscillators.clear();
    }
    
    // Toggle sustain pedal
    setSustainPedal(active) {
        this.sustainPedalActive = active;
    }
    
    // Set current instrument
    setInstrument(instrument) {
        this.currentInstrument = instrument;
    }
}

// ============================================================================
// UI MODULE - Handles keyboard rendering and UI interactions
// ============================================================================

class UIManager {
    constructor(noteManager, synth, audioEngine, themeManager) {
        this.noteManager = noteManager;
        this.synth = synth;
        this.audioEngine = audioEngine;
        this.themeManager = themeManager;
        this.currentOctave = 4;
        this.darkMode = false;
        this.metronomeInterval = null;
        this.activeChordElement = null;
    }
    
    // Create piano keyboard visually with realistic piano layout
    renderKeyboard() {
        const keyboard = document.getElementById('keyboard');
        keyboard.innerHTML = '';
        
        // Get notes spanning 2 octaves for realistic piano layout
        const notes = this.noteManager.getNotesInRange(this.currentOctave, this.currentOctave + 1);
        
        const whiteKeysDiv = document.createElement('div');
        whiteKeysDiv.style.cssText = 'display:flex; position:relative; width:100%; justify-content:center;';
        
        const blackKeysDiv = document.createElement('div');
        blackKeysDiv.style.cssText = 'position:absolute; top:0; left:50%; transform:translateX(-50%); width:100%; display:flex; justify-content:center;';
        
        // Render white keys
        notes.filter(n => n.type === 'white').forEach(note => {
            const keyEl = this.createKeyElement(note);
            whiteKeysDiv.appendChild(keyEl);
        });
        
        // Render black keys with proper positioning
        // Piano layout: 2,2,3,2,2,3 pattern of black keys between white keys
        const whiteKeyElements = whiteKeysDiv.querySelectorAll('.key.white');
        const blackKeyPositions = [0.5, 1.5, 3.5, 4.5, 5.5];
        
        let blackKeyIndex = 0;
        notes.filter(n => n.type === 'black').forEach((note, idx) => {
            const keyEl = this.createKeyElement(note);
            blackKeysDiv.appendChild(keyEl);
            blackKeyIndex++;
        });
        
        keyboard.appendChild(whiteKeysDiv);
        keyboard.appendChild(blackKeysDiv);
        
        // Update range display
        this.updateRangeDisplay();
    }
    
    // Update the range display showing E4 to B5 or current range
    updateRangeDisplay() {
        const startNote = this.noteManager.baseNotes[4]; // E
        const endNote = this.noteManager.baseNotes[11]; // B
        const startOctave = this.currentOctave;
        const endOctave = this.currentOctave + 1;
        
        const rangeInfo = document.getElementById('rangeInfo');
        if (rangeInfo) {
            rangeInfo.textContent = `Current Range: ${startNote.name}${startOctave} to ${endNote.name}${endOctave}`;
        }
    }
    
    // Create individual key element
    createKeyElement(note) {
        const keyEl = document.createElement('div');
        keyEl.className = `key ${note.type}`;
        keyEl.dataset.note = note.fullName;
        keyEl.dataset.frequency = note.frequency;
        
        const label = document.createElement('div');
        label.className = 'key-label';
        label.textContent = note.fullName;
        keyEl.appendChild(label);
        
        // Mouse events
        keyEl.addEventListener('mousedown', () => {
            this.synth.playNote(note.fullName, note.frequency, keyEl);
        });
        keyEl.addEventListener('mouseup', () => {
            this.synth.stopNote(note.fullName, keyEl);
            this.updateChordDisplay();
        });
        keyEl.addEventListener('mouseleave', () => {
            this.synth.stopNote(note.fullName, keyEl);
            this.updateChordDisplay();
        });
        
        return keyEl;
    }
    
    // Setup keyboard input mapping
    setupKeyboardMapping() {
        const keyMap1 = { 'A': 0, 'S': 2, 'D': 4, 'F': 5, 'G': 7, 'H': 9, 'J': 11, 'K': 12, 'L': 14 };
        const keyMap2 = { 'Z': 0, 'X': 2, 'C': 4, 'V': 5, 'B': 7, 'N': 9, 'M': 11, ',': 12, '.': 14 };
        
        document.addEventListener('keydown', (e) => {
            const key = e.key.toUpperCase();
            const noteIndex = keyMap1[key] !== undefined ? keyMap1[key] : keyMap2[key];
            
            if (noteIndex !== undefined && !e.repeat) {
                const noteName = this.noteManager.baseNotes[noteIndex % 12].name;
                const octave = this.currentOctave + Math.floor(noteIndex / 12);
                const freq = this.noteManager.getFrequency(noteName, octave);
                const fullName = `${noteName}${octave}`;
                
                const keyEl = document.querySelector(`[data-note="${fullName}"]`);
                this.synth.playNote(fullName, freq, keyEl);
                this.updateChordDisplay();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            const key = e.key.toUpperCase();
            const noteIndex = keyMap1[key] !== undefined ? keyMap1[key] : keyMap2[key];
            
            if (noteIndex !== undefined) {
                const noteName = this.noteManager.baseNotes[noteIndex % 12].name;
                const octave = this.currentOctave + Math.floor(noteIndex / 12);
                const fullName = `${noteName}${octave}`;
                
                const keyEl = document.querySelector(`[data-note="${fullName}"]`);
                this.synth.stopNote(fullName, keyEl);
                this.updateChordDisplay();
            }
        });
    }
    
    // Update chord display
    updateChordDisplay() {
        const activeNotes = Array.from(this.synth.activeOscillators.keys());
        const chord = this.noteManager.detectChord(activeNotes);
        
        const chordDisplay = document.getElementById('chordDisplay');
        if (chordDisplay) {
            chordDisplay.textContent = chord ? `Chord: ${chord}` : '';
        }
    }
    
    // Toggle dark mode
    toggleDarkMode() {
        this.darkMode = !this.darkMode;
        document.body.classList.toggle('dark-mode', this.darkMode);
        localStorage.setItem('pianoDarkMode', this.darkMode);
    }
    
    // Start metronome
    startMetronome(bpm) {
        if (this.metronomeInterval) clearInterval(this.metronomeInterval);
        
        const beatMs = (60 / bpm) * 1000;
        this.metronomeInterval = setInterval(() => {
            this.audioEngine.playMetronomeClick();
        }, beatMs);
    }
    
    // Stop metronome
    stopMetronome() {
        if (this.metronomeInterval) {
            clearInterval(this.metronomeInterval);
            this.metronomeInterval = null;
        }
    }
    
    // Setup control event listeners
    setupControls() {
        // Volume
        const volumeSlider = document.getElementById('volume');
        volumeSlider?.addEventListener('input', (e) => {
            this.audioEngine.setVolume(e.target.value / 100);
            document.getElementById('volumeValue').textContent = e.target.value + '%';
        });
        
        // Octave
        document.getElementById('octaveUp')?.addEventListener('click', () => {
            if (this.currentOctave < 5) {
                this.currentOctave++;
                document.getElementById('octaveValue').textContent = this.currentOctave;
                this.renderKeyboard();
            }
        });
        
        document.getElementById('octaveDown')?.addEventListener('click', () => {
            if (this.currentOctave > 2) {
                this.currentOctave--;
                document.getElementById('octaveValue').textContent = this.currentOctave;
                this.renderKeyboard();
            }
        });
        
        // BPM
        const bpmSlider = document.getElementById('bpm');
        bpmSlider?.addEventListener('input', (e) => {
            document.getElementById('bpmValue').textContent = e.target.value;
            if (document.getElementById('metronomeBtn').classList.contains('active')) {
                this.startMetronome(e.target.value);
            }
        });
        
        // Instrument
        document.getElementById('instrument')?.addEventListener('change', (e) => {
            const instrument = e.target.value;
            this.synth.setInstrument(instrument);
            this.themeManager.applyTheme(instrument);
        });
        
        // Sustain Pedal
        document.getElementById('sustainBtn')?.addEventListener('click', (e) => {
            const isActive = e.target.classList.toggle('active');
            this.synth.setSustainPedal(isActive);
        });
        
        // Metronome
        document.getElementById('metronomeBtn')?.addEventListener('click', (e) => {
            e.target.classList.toggle('active');
            if (e.target.classList.contains('active')) {
                this.startMetronome(document.getElementById('bpm').value);
            } else {
                this.stopMetronome();
            }
        });
        
        // Recording
        document.getElementById('recordBtn')?.addEventListener('click', () => {
            this.audioEngine.startRecording();
            document.getElementById('recordBtn').classList.add('active');
            document.getElementById('stopRecordBtn').style.display = 'inline-block';
        });
        
        document.getElementById('stopRecordBtn')?.addEventListener('click', async () => {
            const blob = await this.audioEngine.stopRecording();
            document.getElementById('recordBtn').classList.remove('active');
            document.getElementById('stopRecordBtn').style.display = 'none';
            this.audioEngine.downloadRecording(blob, `piano-${Date.now()}.webm`);
        });
        
        // Dark Mode
        document.getElementById('darkModeBtn')?.addEventListener('click', () => {
            this.toggleDarkMode();
        });
    }
}

// ============================================================================
// MAIN APPLICATION CLASS - Orchestrates all modules
// ============================================================================

class DigitalPiano {
    constructor() {
        this.audioEngine = new AudioEngine();
        this.noteManager = new NoteManager();
        this.instrumentConfig = new InstrumentConfig();
        this.synth = new Synth(this.audioEngine, this.instrumentConfig);
        this.themeManager = new ThemeManager();
        this.ui = new UIManager(this.noteManager, this.synth, this.audioEngine, this.themeManager);
        
        this.initialize();
    }
    
    // Initialize application
    initialize() {
        this.themeManager.loadThemePreference();
        this.ui.renderKeyboard();
        this.ui.setupKeyboardMapping();
        this.ui.setupControls();
        this.loadDarkModePreference();
    }
    
    // Load dark mode preference from localStorage
    loadDarkModePreference() {
        const isDarkMode = localStorage.getItem('pianoDarkMode') === 'true';
        if (isDarkMode) {
            this.ui.toggleDarkMode();
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new DigitalPiano();
});
