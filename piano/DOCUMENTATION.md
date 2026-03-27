# 🎹 Digital Piano Application - Complete Documentation v2.0

## 📖 Table of Contents
1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Installation](#installation)
4. [Quick Start](#quick-start)
5. [Keyboard Controls](#keyboard-controls)
6. [Feature Guide](#feature-guide)
7. [Architecture](#architecture)
8. [Developer Guide](#developer-guide)
9. [Troubleshooting](#troubleshooting)
10. [Extension Ideas](#extension-ideas)

---

## 🎹 Project Overview

A fully-featured digital piano web application built with vanilla JavaScript using the Web Audio API. Professional-grade sound synthesis with an intuitive, responsive interface suitable for practice, performance, and creative exploration.

**Version**: 2.0 - Production Ready  
**Built with**: HTML5, CSS3, Vanilla JavaScript  
**Audio Engine**: Web Audio API  
**Browser Support**: Chrome, Firefox, Safari, Edge (latest versions)

---

## ✨ Features

### 🎵 Audio & Sound Engine
- **Multi-Instrument Support**: Piano, Organ, Guitar, Synth with unique ADSR envelopes
- **Real-time Sound Synthesis**: Web Audio API with sine, triangle, and square waveforms
- **Polyphonic Playback**: Play unlimited simultaneous notes without limitation
- **Sustain Pedal Toggle**: Extended note duration with adjustable release envelope
- **Master Volume Control**: 0-100% volume adjustment
- **Metronome**: Synced to BPM with audible click feedback

### ⌨️ Input Methods
- **Mouse Support**: Click any key to play
- **Keyboard Support**: 
  - Row 1: `A S D F G H J K L` (12 notes per octave)
  - Row 2: `Z X C V B N M , .` (12 notes per octave)
- **Full 2-Octave Display**: See all playable notes at once
- **Octave Selector**: Switch between octaves 2-6 (4 octaves total coverage)

### 🎚️ Performance & Recording
- **BPM (Tempo) Control**: 40-240 BPM with real-time metronome sync
- **Recording**: Capture performances as WebM audio files
- **Download**: Save recordings directly to disk with timestamp
- **Polyphonic Playback**: All notes recorded and played back simultaneously

### 🎨 User Experience
- **Dark Mode Toggle**: Eye-friendly dark theme with persistent storage
- **Glow Effects**: Active key animations with glowing shadows
- **Chord Detection**: Automatic chord name display when playing multiple notes
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile
- **Smooth Transitions**: Professional animations and hover effects

### 🏗️ Code Architecture
- **Modular Design**: 6 separated modules (AudioEngine, NoteManager, InstrumentConfig, Synth, UIManager, DigitalPiano)
- **Clean Functions**: Well-documented, reusable code with clear purpose
- **Production Ready**: Error handling, memory management, cross-browser compatibility

---

## 📦 Installation

### Quick Setup
1. Extract all files to a directory:
   - `index.html`
   - `styles.css`
   - `app.js`

2. Open `index.html` in any modern web browser

3. Allow microphone access when prompted for recording functionality (optional)

### System Requirements
- Modern web browser with Web Audio API support
- 2MB disk space for files
- 5MB RAM for runtime
- Audio output device for sound

---

## 🚀 Quick Start

### Playing Your First Note
1. **Open** the application in your browser
2. **Click** any piano key with your mouse, OR **Press** a keyboard key (A-L or Z-.)
3. **Listen** to the sound - it plays instantly!

### Playing a Simple Melody
1. Press `A` (C note)
2. Press `S` (D note)
3. Press `D` (E note)
4. You've played a C-D-E melody!

### Recording Your Performance
1. Click the **Record** button (turns red)
2. Play your performance
3. Click **Stop & Download**
4. File saves as `piano-[timestamp].webm`

### Switching Instruments
1. Select from **Instrument** dropdown
2. Sound changes immediately
3. Continue playing with new instrument

### Enabling Sustain Pedal
1. Click the **Sustain** button (🅿️)
2. Notes now decay slower (more legato)
3. Click again to disable

---

## ⌨️ Keyboard Controls Mapping

### Row 1 (A-L) - Primary Input
| Key | Note | Key | Note | Key | Note |
|-----|------|-----|------|-----|------|
| A   | C    | G   | G    | K   | C (next) |
| S   | D    | H   | A    | L   | D (next) |
| D   | E    | J   | B    |     |      |
| F   | F    |     |      |     |      |

### Row 2 (Z-.) - Extended Input
| Key | Note    | Key | Note     | Key | Note     |
|-----|---------|-----|----------|-----|----------|
| Z   | C (prev)| B   | G (prev) | ,   | C (curr) |
| X   | D (prev)| N   | A (prev) | .   | D (curr) |
| C   | E (prev)| M   | B (prev) |     |          |
| V   | F (prev)|     |          |     |          |

**Notes**:
- Octave range adjusts with +/- buttons
- Row 1 plays current octave (default) to octave+1
- Row 2 plays octave-1 to current octave

---

## 🎚️ Feature Guide

### Volume Control
- **Range**: 0-100%
- **Default**: 50%
- **Effect**: Adjusts master output volume
- **Use Case**: Prevent distortion or increase volume

### Octave Navigation
- **Available**: Octaves 2-6
- **Display**: 2 octaves visible at once
- **Current**: Shown in center (default 4)
- **Navigation**: Click +/- buttons

### BPM (Tempo)
- **Range**: 40-240 BPM
- **Default**: 120 BPM
- **Effect**: Controls metronome speed
- **Display**: Real-time number update

### Instrument Selector
| Instrument | Character | Best For |
|------------|-----------|----------|
| **Piano** | Warm, natural decay | General playing, acoustic sound |
| **Organ** | Sustained, smooth | Long held notes, traditional sound |
| **Guitar** | Plucked, quick decay | Percussive, rhythmic patterns |
| **Synth** | Electronic, bold | Modern, electronic music |

### Sustain Pedal (🅿️)
- **Status**: Click to toggle (red when active)
- **Effect**: Doubles release time
- **Purpose**: Legato transitions between notes
- **Audio**: Smooth, connected sound

### Metronome (⏱️)
- **Status**: Click to toggle (red when active)
- **Sync**: Updates with BPM slider
- **Sound**: Audible click on each beat
- **Use**: Practice timing and rhythm

### Recording (⏺️)
- **Start**: Click "Record" button
- **Stop**: Click "Stop & Download"
- **Format**: WebM audio
- **Naming**: Auto-named with timestamp
- **Save Location**: Browser downloads folder

### Dark Mode (🌙)
- **Status**: Click to toggle
- **Persistence**: Saved to browser storage
- **Auto-Apply**: Loads on next visit
- **Effect**: Full interface theme switch

---

## 🏗️ Architecture

### Module Structure

#### AudioEngine Class
**Responsibility**: Web Audio API operations and recording
```
Methods:
- resume() - Activate audio context
- setVolume(value) - Set master gain
- startRecording() - Begin WebM recording
- stopRecording() - End recording, return blob
- downloadRecording(blob, filename) - Save to disk
- playMetronomeClick() - Generate click sound
```

#### NoteManager Class
**Responsibility**: Note data and frequencies
```
Methods:
- getFrequency(noteName, octave) - Calculate frequency
- getNotesInRange(startOctave, endOctave) - Get note array
- detectChord(noteNames) - Identify played chord
```

#### InstrumentConfig Class
**Responsibility**: Sound characteristics
```
Properties:
- piano: ADSR parameters
- organ: ADSR parameters
- guitar: ADSR parameters
- synth: ADSR parameters
```

#### Synth Class
**Responsibility**: Oscillator creation and playback
```
Methods:
- playNote(noteName, frequency, element) - Start oscillator
- stopNote(noteName, element) - Stop with release envelope
- stopAll() - Stop all active notes
- setSustainPedal(active) - Toggle sustain
- setInstrument(instrument) - Change sound
```

#### UIManager Class
**Responsibility**: Keyboard rendering and UI interactions
```
Methods:
- renderKeyboard() - Create visual keyboard
- createKeyElement(note) - Generate key DOM
- setupKeyboardMapping() - Map keyboard input
- updateChordDisplay() - Show detected chord
- toggleDarkMode() - Theme switch
- startMetronome(bpm) - Begin click track
- stopMetronome() - End click track
- setupControls() - Attach event listeners
```

#### DigitalPiano Class
**Responsibility**: Main orchestrator
```
Methods:
- initialize() - Setup all modules
- loadDarkModePreference() - Restore theme setting
```

### ADSR Envelope Explained

**A - Attack** (How quickly sound reaches full volume)
- Piano: 10ms (instant)
- Organ: 50ms (smooth)
- Guitar: 20ms (quick)
- Synth: 50ms (electric)

**D - Decay** (Time to drop from peak to sustain level)
- Piano: 100ms
- Organ: 50ms
- Guitar: 150ms
- Synth: 100ms

**S - Sustain** (Level maintained while key is held)
- Piano: 50%
- Organ: 80%
- Guitar: 20%
- Synth: 60%

**R - Release** (Time to fade after releasing key)
- Piano: 150ms
- Organ: 200ms
- Guitar: 50ms
- Synth: 100ms
- With sustain pedal: Doubled

---

## 👨‍💻 Developer Guide

### Adding a New Instrument

1. Edit `app.js`, find `InstrumentConfig` class:
```javascript
constructor() {
    this.instruments = {
        // ... existing instruments ...
        flute: {
            waveform: 'sine',
            attack: 0.08,
            decay: 0.12,
            sustain: 0.4,
            release: 0.2,
            attackGain: 0.6
        }
    };
}
```

2. Edit `index.html`, add to instrument select:
```html
<select id="instrument">
    <option value="piano">Piano</option>
    <option value="organ">Organ</option>
    <option value="guitar">Guitar</option>
    <option value="synth">Synth</option>
    <option value="flute">Flute</option>  <!-- Add this -->
</select>
```

3. Done! No other changes needed.

### Adding a New Keyboard Mapping

Edit `UIManager.setupKeyboardMapping()`:
```javascript
const keyMap3 = { '1': 0, '2': 2, '3': 4, '4': 5, '5': 7 };
// Then add to listener...
const noteIndex = keyMap1[key] !== undefined ? keyMap1[key] : 
                  keyMap2[key] !== undefined ? keyMap2[key] :
                  keyMap3[key];
```

### Adding Audio Effects

1. Create filter in `AudioEngine`:
```javascript
this.filter = this.audioContext.createBiquadFilter();
this.filter.frequency.value = 5000;
this.filter.connect(this.masterGain);
```

2. Update connection in `Synth.playNote()`:
```javascript
osc.connect(this.audioEngine.filter);
this.audioEngine.filter.connect(gainNode);
```

3. Add UI control for effect parameter

### Adding MIDI Support

1. In `DigitalPiano.initialize()`:
```javascript
navigator.requestMIDIAccess().then(onMIDISuccess);
```

2. Create listener:
```javascript
const onMIDISuccess = (midiAccess) => {
    for (let input of midiAccess.inputs.values()) {
        input.addEventListener('midimessage', handleMIDIMessage);
    }
};
```

3. Map MIDI notes to frequencies:
```javascript
function handleMIDIMessage(event) {
    const [command, note, velocity] = event.data;
    const frequency = 440 * Math.pow(2, (note - 69) / 12);
    // Call synth.playNote(name, frequency, null);
}
```

### Performance Optimization Tips

1. **Cache DOM elements** - Store element references instead of querying repeatedly
2. **Debounce slider changes** - Throttle rapid updates
3. **Lazy-load instruments** - Only load configs when selected
4. **Event delegation** - Use single listener for multiple keys
5. **Minimize reflows** - Batch DOM changes

### Memory Management

- Oscillators explicitly stopped to prevent leaks
- `activeOscillators` Map cleaned up on note stop
- Keyboard rebuilt only on octave change (not constantly)
- Event listeners attached once during initialization

---

## 🐛 Troubleshooting

### No Sound

**Problem**: Buttons press but no audio plays

**Solutions**:
1. Check volume slider is above 0% ✓
2. Verify browser audio permissions ✓
3. Click a key first to activate audio context ✓
4. Check browser console for errors ✓
5. Try different browser ✓

### Keyboard Not Responding

**Problem**: Keyboard keys don't play notes

**Solutions**:
1. Ensure browser window is focused ✓
2. Verify keys are in valid range (A-L, Z-.) ✓
3. Check current octave (shown in center) ✓
4. Try clicking a key with mouse first ✓
5. Refresh page and try again ✓

### Recording Not Working

**Problem**: Can't record or no audio captured

**Solutions**:
1. Verify microphone permissions granted ✓
2. Check volume is not at 0% ✓
3. Try playing a note before recording ✓
4. Use Chrome or Firefox (best support) ✓
5. Check browser console for errors ✓

### Dark Mode Not Persisting

**Problem**: Dark mode resets on page refresh

**Solutions**:
1. Disable private/incognito mode ✓
2. Clear browser cache and reload ✓
3. Check localStorage is enabled ✓
4. Try different browser ✓
5. Check browser privacy settings ✓

### Chord Detection Not Working

**Problem**: Chord names not appearing

**Solutions**:
1. Play at least 2 notes simultaneously ✓
2. Ensure notes form a recognized chord ✓
3. Check chord display area is visible ✓
4. Try common chords: C-E-G (C Major) ✓

### Mobile Keys Too Small

**Problem**: Difficult to tap on mobile device

**Solutions**:
1. Rotate to landscape mode ✓
2. Use keyboard input instead of mouse ✓
3. Increase browser zoom ✓
4. Try tablet for larger screen ✓

### Audio Quality Issues

**Problem**: Sound is distorted, crackly, or poor quality

**Solutions**:
1. Lower volume to prevent clipping ✓
2. Reduce simultaneous notes (under 10) ✓
3. Close other browser tabs ✓
4. Restart browser application ✓
5. Check system audio settings ✓

---

## 🔧 Extension Ideas

### Short Term (Easy)
- [ ] Touch support optimization for tablets
- [ ] Sound level meter visualization
- [ ] Key velocity visualization
- [ ] More instrument sounds (bells, strings, winds)
- [ ] Transpose up/down buttons

### Medium Term (Moderate)
- [ ] Sequencer for looping patterns
- [ ] Visual piano roll display
- [ ] Scale mode selector (major, minor, pentatonic)
- [ ] Chord suggestion system
- [ ] Multiple recording tracks (overdub)

### Long Term (Complex)
- [ ] DAW (Digital Audio Workstation) integration
- [ ] MIDI input support
- [ ] Audio analysis and note detection
- [ ] Sheet music display
- [ ] Multiplayer jam session
- [ ] VR piano interface

### Community Features
- [ ] Sound preset library
- [ ] Performance sharing/social
- [ ] Tutorial videos integrated
- [ ] Leaderboard for practice
- [ ] Community chord library

---

## 📊 Control Reference Table

| Control | Input | Range | Default | Purpose |
|---------|-------|-------|---------|---------|
| Volume | Slider | 0-100% | 50% | Master output volume |
| Octave | Buttons | 2-6 | 4 | Select octave range |
| BPM | Slider | 40-240 | 120 | Metronome tempo |
| Instrument | Dropdown | 4 options | Piano | Sound selection |
| Sustain | Button | On/Off | Off | Extend note decay |
| Metronome | Button | On/Off | Off | Click track |
| Record | Button | - | - | Start recording |
| Stop Record | Button | - | - | End and download |
| Dark Mode | Button | On/Off | Off | Theme toggle |

---

## 🎵 Instrument Details

### Piano
- **Waveform**: Sine wave
- **Character**: Warm, natural, acoustic-like
- **Attack**: 10ms (instant hit)
- **Decay**: 100ms
- **Sustain**: 50%
- **Release**: 150ms
- **Best For**: General playing, melodies, traditional music

### Organ
- **Waveform**: Sine wave
- **Character**: Sustained, smooth, continuous
- **Attack**: 50ms (smooth start)
- **Decay**: 50ms
- **Sustain**: 80% (high level)
- **Release**: 200ms
- **Best For**: Long held notes, religious music, traditional organ sound

### Guitar
- **Waveform**: Triangle wave
- **Character**: Plucked, percussive, articulate
- **Attack**: 20ms (quick strike)
- **Decay**: 150ms (fast fade)
- **Sustain**: 20% (low level)
- **Release**: 50ms (short tail)
- **Best For**: Rhythmic patterns, percussive playing, staccato notes

### Synth
- **Waveform**: Square wave
- **Character**: Electronic, bold, modern
- **Attack**: 50ms (electric feel)
- **Decay**: 100ms
- **Sustain**: 60% (mid level)
- **Release**: 100ms
- **Best For**: Electronic music, modern sounds, synthesizer effects

---

## 🌐 Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Best support, all features |
| Firefox | ✅ Full | Excellent support |
| Safari | ✅ Full | iOS 14.1+ required |
| Edge | ✅ Full | Chromium-based, full support |
| Opera | ✅ Full | Chromium-based |
| IE 11 | ❌ None | No Web Audio API support |

### Known Limitations
- **Mobile Safari**: Limited recording support
- **Private Mode**: localStorage not available (dark mode won't persist)
- **Older Browsers**: Web Audio API unavailable

---

## 💾 File Structure

```
piano/
├── index.html          (Markup - 3.5 KB)
├── styles.css          (Styling - 8.1 KB)
├── app.js              (JavaScript - 20.5 KB)
└── DOCUMENTATION.md    (This file)

Total Size: ~32 KB (easily deployable)
```

---

## 📝 Version History

### v2.0 (Current - Production Ready)
- ✅ Modular architecture (6 classes)
- ✅ Fixed keyboard mapping for all octaves
- ✅ 10 new features (sustain, recording, metronome, etc.)
- ✅ Dark mode with persistence
- ✅ Chord detection
- ✅ Mobile responsive
- ✅ Production-ready code
- ✅ Comprehensive documentation

### v1.0 (Initial)
- Basic piano functionality
- 4 instruments
- Single octave display
- Mouse and keyboard input
- Volume control

---

## 🎓 Tips & Tricks

### Playing Melodies
- Use Row 1 (A-L) for smooth melodies in current octave
- Practice slowly, let sustain pedal create legato

### Bass Lines
- Use Row 2 (Z-.) to access lower octaves
- Lower notes are more impactful

### Chord Progressions
- Enable sustain pedal
- Layer 3 notes together to form chords
- Watch chord display show detected chord name

### Performance Practice
1. Enable metronome
2. Adjust BPM to comfortable tempo
3. Record your performance
4. Listen back and improve

### Sound Exploration
- Try each instrument with same keys
- Notice different attack and release characteristics
- Experiment with sustain pedal on/off

### Recording Tips
- Wait for metronome count-in before starting
- End recording with brief silence for clean fade
- Name your file descriptively when saving
- Practice multiple takes and compare

---

## 🚀 Getting Started Checklist

- [ ] Open `index.html` in browser
- [ ] Click a piano key - hear sound?
- [ ] Try keyboard key (A-L or Z-.)
- [ ] Switch instruments - Piano, Organ, Guitar, Synth
- [ ] Enable sustain pedal and play legato
- [ ] Try metronome with different BPMs
- [ ] Record a short performance
- [ ] Toggle dark mode
- [ ] Try playing a chord (C-E-G)
- [ ] Navigate to different octaves

---

## 📞 Support & Questions

For issues or questions:
1. Check **Troubleshooting** section above
2. Verify browser is latest version
3. Try different browser for comparison
4. Check browser console for error messages
5. Verify Web Audio API is supported

---

## 📄 License

Free to use and modify for personal or commercial projects.

---

**Built with ❤️ using Web Audio API**  
**Version 2.0 | Production Ready | January 2026**
