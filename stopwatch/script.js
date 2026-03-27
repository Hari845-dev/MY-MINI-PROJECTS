/**
 * ============================================================================
 * Advanced Stopwatch Application - Main Script
 * Production-Ready with Multiple Timers, Lap Tracking, and Advanced Features
 * ============================================================================
 *
 * Features:
 * - Multiple stopwatch instances with independent state
 * - Precision timing using requestAnimationFrame
 * - Lap tracking with fastest/slowest highlighting
 * - Dark/Light mode with localStorage persistence
 * - Keyboard shortcuts for efficient control
 * - Mobile-responsive with touch support
 * - Accessibility features (ARIA labels, screen readers)
 * - localStorage persistence for complete state recovery
 * ============================================================================
 */

/**
 * Configuration Constants
 */
const CONFIG = {
    STORAGE_KEY: 'stopwatch_app_state',
    THEME_KEY: 'stopwatch_theme',
    LAP_SOUND: 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA==',
    DEFAULT_TITLE: 'Stopwatch',
    UPDATE_INTERVAL: 10, // milliseconds
};

/**
 * ============================================================================
 * Stopwatch Class - Core Timer Logic
 * ============================================================================
 */
class Stopwatch {
    constructor(id = Date.now()) {
        this.id = id;
        this.title = `${CONFIG.DEFAULT_TITLE} ${id}`;
        this.elapsedTime = 0; // milliseconds
        this.isRunning = false;
        this.isPaused = false;
        this.laps = [];
        this.lastUpdateTime = 0;
        this.animationFrameId = null;
        this.startTime = null;
        this.pausedTime = null;
    }

    /**
     * Start the stopwatch
     */
    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.isPaused = false;
        this.startTime = performance.now() - this.pausedTime;
        this.animate();
    }

    /**
     * Pause the stopwatch
     */
    pause() {
        if (!this.isRunning) return;
        this.isRunning = false;
        this.isPaused = true;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    /**
     * Resume the stopwatch
     */
    resume() {
        if (this.isRunning || !this.isPaused) return;
        this.start();
    }

    /**
     * Reset the stopwatch
     */
    reset() {
        this.pause();
        this.elapsedTime = 0;
        this.pausedTime = 0;
        this.laps = [];
        this.startTime = null;
    }

    /**
     * Add a lap
     */
    addLap() {
        if (!this.isRunning && !this.isPaused) return null;
        
        const lapTime = this.elapsedTime;
        this.laps.push({
            id: Date.now(),
            time: lapTime,
            timestamp: new Date().toISOString(),
        });
        
        return {
            number: this.laps.length,
            time: lapTime,
        };
    }

    /**
     * Delete a lap by ID
     */
    deleteLap(lapId) {
        const index = this.laps.findIndex(lap => lap.id === lapId);
        if (index !== -1) {
            this.laps.splice(index, 1);
            return true;
        }
        return false;
    }

    /**
     * Animate - Update elapsed time using requestAnimationFrame
     * Provides precise timing without relying on setInterval
     */
    animate = () => {
        if (!this.isRunning) return;

        const currentTime = performance.now();
        this.elapsedTime = Math.round(currentTime - this.startTime);
        this.pausedTime = this.elapsedTime;

        // Update UI every CONFIG.UPDATE_INTERVAL milliseconds
        if (currentTime - this.lastUpdateTime >= CONFIG.UPDATE_INTERVAL) {
            app.updateStopwatchDisplay(this.id);
            this.lastUpdateTime = currentTime;
        }

        this.animationFrameId = requestAnimationFrame(this.animate);
    }

    /**
     * Get formatted time string HH:MM:SS:Milliseconds
     */
    getFormattedTime() {
        const totalSeconds = Math.floor(this.elapsedTime / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = Math.floor((this.elapsedTime % 1000) / 10);

        return [
            String(hours).padStart(2, '0'),
            String(minutes).padStart(2, '0'),
            String(seconds).padStart(2, '0'),
            String(milliseconds).padStart(2, '0'),
        ].join(':');
    }

    /**
     * Get stopwatch state for persistence
     */
    getState() {
        return {
            id: this.id,
            title: this.title,
            elapsedTime: this.elapsedTime,
            isRunning: false, // Always false when saving
            isPaused: this.isPaused,
            laps: this.laps,
        };
    }

    /**
     * Restore stopwatch state from persistence
     */
    setState(state) {
        this.title = state.title || this.title;
        this.elapsedTime = state.elapsedTime || 0;
        this.isPaused = state.isPaused || false;
        this.laps = state.laps || [];
        this.pausedTime = this.elapsedTime;
    }
}

/**
 * ============================================================================
 * Application Class - Main Application Logic
 * ============================================================================
 */
class StopwatchApp {
    constructor() {
        this.stopwatches = [];
        this.activeStopwatchId = null;
        this.isDarkMode = this.loadThemePreference();
        this.isFullscreen = false;
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.setupEventListeners();
        this.applyTheme();
        this.loadState();
        if (this.stopwatches.length === 0) {
            this.addStopwatch();
        } else {
            this.activeStopwatchId = this.stopwatches[0].id;
        }
        this.renderAllStopwatches();
        this.setupKeyboardShortcuts();
        this.generateLapSound();
    }

    /**
     * Setup event listeners for header controls
     */
    setupEventListeners() {
        const themeToggle = document.getElementById('themeToggle');
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        const addStopwatchBtn = document.getElementById('addStopwatchBtn');

        themeToggle?.addEventListener('click', () => this.toggleTheme());
        fullscreenBtn?.addEventListener('click', () => this.toggleFullscreen());
        addStopwatchBtn?.addEventListener('click', () => this.addStopwatch());
    }

    /**
     * Setup keyboard shortcuts
     * Space: Start/Pause | R: Reset | L: Lap | D: Dark mode | F: Fullscreen
     * Arrow keys: Navigate between stopwatches
     */
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (event) => {
            // Ignore if typing in an input
            if (event.target.tagName === 'INPUT') return;

            const activeStopwatch = this.getActiveStopwatch();

            switch (event.code) {
                case 'Space':
                    event.preventDefault();
                    if (activeStopwatch) {
                        if (activeStopwatch.isRunning) {
                            activeStopwatch.pause();
                        } else if (activeStopwatch.isPaused) {
                            activeStopwatch.resume();
                        } else {
                            activeStopwatch.start();
                        }
                        this.updateStopwatchDisplay(activeStopwatch.id, true);
                    }
                    break;

                case 'KeyR':
                    event.preventDefault();
                    if (activeStopwatch) {
                        activeStopwatch.reset();
                        this.updateStopwatchDisplay(activeStopwatch.id, true);
                    }
                    break;

                case 'KeyL':
                    event.preventDefault();
                    if (activeStopwatch) {
                        const lap = activeStopwatch.addLap();
                        if (lap) {
                            this.playLapSound();
                            this.updateStopwatchDisplay(activeStopwatch.id, true);
                        }
                    }
                    break;

                case 'KeyD':
                    event.preventDefault();
                    this.toggleTheme();
                    break;

                case 'KeyF':
                    event.preventDefault();
                    this.toggleFullscreen();
                    break;

                case 'ArrowRight':
                    event.preventDefault();
                    this.selectNextStopwatch();
                    break;

                case 'ArrowLeft':
                    event.preventDefault();
                    this.selectPreviousStopwatch();
                    break;
            }
        });
    }

    /**
     * Get active stopwatch
     */
    getActiveStopwatch() {
        return this.stopwatches.find(sw => sw.id === this.activeStopwatchId);
    }

    /**
     * Select next stopwatch
     */
    selectNextStopwatch() {
        if (this.stopwatches.length === 0) return;
        const currentIndex = this.stopwatches.findIndex(sw => sw.id === this.activeStopwatchId);
        const nextIndex = (currentIndex + 1) % this.stopwatches.length;
        this.activeStopwatchId = this.stopwatches[nextIndex].id;
        this.renderAllStopwatches();
    }

    /**
     * Select previous stopwatch
     */
    selectPreviousStopwatch() {
        if (this.stopwatches.length === 0) return;
        const currentIndex = this.stopwatches.findIndex(sw => sw.id === this.activeStopwatchId);
        const prevIndex = (currentIndex - 1 + this.stopwatches.length) % this.stopwatches.length;
        this.activeStopwatchId = this.stopwatches[prevIndex].id;
        this.renderAllStopwatches();
    }

    /**
     * Add a new stopwatch
     */
    addStopwatch() {
        const stopwatch = new Stopwatch();
        this.stopwatches.push(stopwatch);
        this.activeStopwatchId = stopwatch.id;
        this.renderAllStopwatches();
        this.saveState();
    }

    /**
     * Delete a stopwatch by ID
     */
    deleteStopwatch(id) {
        const index = this.stopwatches.findIndex(sw => sw.id === id);
        if (index === -1) return;

        this.stopwatches[index].pause();
        this.stopwatches.splice(index, 1);

        // Update active stopwatch
        if (this.activeStopwatchId === id) {
            this.activeStopwatchId = this.stopwatches.length > 0 ? this.stopwatches[0].id : null;
        }

        this.renderAllStopwatches();
        this.saveState();
    }

    /**
     * Render all stopwatches
     */
    renderAllStopwatches() {
        const container = document.getElementById('stopwatchesContainer');
        container.innerHTML = '';

        this.stopwatches.forEach(stopwatch => {
            const card = this.createStopwatchCard(stopwatch);
            container.appendChild(card);
        });

        this.saveState();
    }

    /**
     * Create a stopwatch card element
     */
    createStopwatchCard(stopwatch) {
        const card = document.createElement('div');
        card.className = `stopwatch-card ${this.activeStopwatchId === stopwatch.id ? 'active' : ''}`;
        card.id = `stopwatch-${stopwatch.id}`;

        // Header with title and delete button
        const header = document.createElement('div');
        header.className = 'stopwatch-header';

        const title = document.createElement('div');
        title.className = 'stopwatch-title';
        title.textContent = stopwatch.title;
        title.setAttribute('aria-label', `Stopwatch title: ${stopwatch.title}`);
        title.setAttribute('role', 'button');
        title.setAttribute('tabindex', '0');

        let isEditing = false;

        const editTitle = () => {
            if (isEditing) return;
            isEditing = true;
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'stopwatch-title-input';
            input.value = stopwatch.title;
            input.setAttribute('aria-label', 'Edit stopwatch title');

            const save = () => {
                stopwatch.title = input.value || CONFIG.DEFAULT_TITLE;
                isEditing = false;
                this.renderAllStopwatches();
            };

            input.addEventListener('blur', save);
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') save();
                if (e.key === 'Escape') {
                    isEditing = false;
                    this.renderAllStopwatches();
                }
            });

            title.replaceWith(input);
            input.focus();
            input.select();
        };

        title.addEventListener('click', editTitle);
        title.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') editTitle();
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-stopwatch-btn';
        deleteBtn.textContent = '×';
        deleteBtn.setAttribute('aria-label', `Delete stopwatch: ${stopwatch.title}`);
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.deleteStopwatch(stopwatch.id);
        });

        header.appendChild(title);
        header.appendChild(deleteBtn);

        // Click to activate stopwatch (only if not already active)
        card.addEventListener('click', (e) => {
            // Prevent re-render if clicking on interactive elements
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') {
                return;
            }
            if (this.activeStopwatchId !== stopwatch.id) {
                this.activeStopwatchId = stopwatch.id;
                this.renderAllStopwatches();
            }
        });

        // Time display
        const timeDisplay = document.createElement('div');
        timeDisplay.className = `time-display ${stopwatch.isRunning ? 'running' : ''}`;
        timeDisplay.textContent = stopwatch.getFormattedTime();
        timeDisplay.setAttribute('aria-label', `Elapsed time: ${stopwatch.getFormattedTime()}`);

        // Status indicator
        const statusIndicator = document.createElement('div');
        statusIndicator.className = 'status-indicator';
        statusIndicator.setAttribute('aria-live', 'polite');
        statusIndicator.setAttribute('aria-label', this.getStatusLabel(stopwatch));

        let statusDot = document.createElement('div');
        statusDot.className = 'status-dot';
        statusIndicator.appendChild(statusDot);

        if (stopwatch.isRunning) {
            statusIndicator.innerHTML = '<div class="status-dot"></div> <span>Running</span>';
        } else if (stopwatch.isPaused) {
            statusIndicator.innerHTML = '<div class="status-dot"></div> <span>Paused</span>';
        } else {
            statusIndicator.innerHTML = '<div class="status-dot"></div> <span>Stopped</span>';
        }

        // Controls
        const controls = document.createElement('div');
        controls.className = 'controls';
        controls.setAttribute('role', 'group');
        controls.setAttribute('aria-label', 'Stopwatch controls');

        if (!stopwatch.isRunning && !stopwatch.isPaused) {
            const startBtn = this.createButton('Start', 'btn-start', () => {
                stopwatch.start();
                this.updateStopwatchDisplay(stopwatch.id, true);
            });
            startBtn.setAttribute('title', 'Start the stopwatch (Space)');
            startBtn.addEventListener('click', (e) => e.stopPropagation());
            controls.appendChild(startBtn);
        } else if (stopwatch.isRunning) {
            const pauseBtn = this.createButton('Pause', 'btn-pause', () => {
                stopwatch.pause();
                this.updateStopwatchDisplay(stopwatch.id, true);
            });
            pauseBtn.setAttribute('title', 'Pause the stopwatch (Space)');
            pauseBtn.addEventListener('click', (e) => e.stopPropagation());
            controls.appendChild(pauseBtn);
        } else {
            const resumeBtn = this.createButton('Resume', 'btn-resume', () => {
                stopwatch.resume();
                this.updateStopwatchDisplay(stopwatch.id, true);
            });
            resumeBtn.setAttribute('title', 'Resume the stopwatch (Space)');
            resumeBtn.addEventListener('click', (e) => e.stopPropagation());
            controls.appendChild(resumeBtn);
        }

        const resetBtn = this.createButton('Reset', 'btn-reset', () => {
            stopwatch.reset();
            this.updateStopwatchDisplay(stopwatch.id, true);
        });
        resetBtn.setAttribute('title', 'Reset the stopwatch (R)');
        resetBtn.addEventListener('click', (e) => e.stopPropagation());
        controls.appendChild(resetBtn);

        const lapBtn = this.createButton('Lap', 'btn-lap', () => {
            const lap = stopwatch.addLap();
            if (lap) {
                this.playLapSound();
                this.updateStopwatchDisplay(stopwatch.id, true);
            }
        });
        lapBtn.disabled = !stopwatch.isRunning && !stopwatch.isPaused;
        lapBtn.addEventListener('click', (e) => e.stopPropagation());
        lapBtn.setAttribute('title', 'Record a lap (L)');
        controls.appendChild(lapBtn);

        // Laps section
        const lapsSection = this.createLapsSection(stopwatch);

        card.appendChild(header);
        card.appendChild(timeDisplay);
        card.appendChild(statusIndicator);
        card.appendChild(controls);
        card.appendChild(lapsSection);

        return card;
    }

    /**
     * Create laps section
     */
    createLapsSection(stopwatch) {
        const container = document.createElement('div');
        container.className = 'laps-container';
        container.setAttribute('aria-label', 'Lap history');

        if (stopwatch.laps.length === 0) {
            const emptyMsg = document.createElement('div');
            emptyMsg.className = 'empty-laps';
            emptyMsg.textContent = 'No laps recorded';
            container.appendChild(emptyMsg);
            return container;
        }

        // Header
        const header = document.createElement('div');
        header.className = 'laps-header';
        header.innerHTML = '<div>#</div><div>Time</div><div></div>';
        container.appendChild(header);

        // Find fastest and slowest laps
        let fastestLapId = null;
        let slowestLapId = null;

        if (stopwatch.laps.length > 1) {
            const times = stopwatch.laps.map(lap => lap.time);
            const minTime = Math.min(...times);
            const maxTime = Math.max(...times);
            fastestLapId = stopwatch.laps.find(lap => lap.time === minTime)?.id;
            slowestLapId = stopwatch.laps.find(lap => lap.time === maxTime)?.id;
        }

        // Laps list
        const list = document.createElement('ul');
        list.className = 'laps-list';

        stopwatch.laps.forEach((lap, index) => {
            const item = document.createElement('li');
            item.className = 'lap-item';
            item.id = `lap-${lap.id}`;

            const isFastest = lap.id === fastestLapId;
            const isSlowest = lap.id === slowestLapId;

            if (isFastest) item.classList.add('fastest');
            if (isSlowest) item.classList.add('slowest');

            const lapNumber = document.createElement('div');
            lapNumber.className = 'lap-number';
            lapNumber.textContent = `#${index + 1}`;

            const formattedTime = this.formatLapTime(lap.time);
            const lapTime = document.createElement('div');
            lapTime.className = 'lap-time';
            lapTime.textContent = formattedTime;

            const actions = document.createElement('div');
            actions.style.display = 'flex';
            actions.style.gap = '0.5rem';
            actions.style.justifyContent = 'flex-end';
            actions.style.alignItems = 'center';

            // Badge
            if (isFastest || isSlowest) {
                const badge = document.createElement('span');
                badge.className = `lap-badge ${isFastest ? 'fastest' : 'slowest'}`;
                badge.textContent = isFastest ? 'Fastest' : 'Slowest';
                actions.appendChild(badge);
            }

            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-lap-btn';
            deleteBtn.textContent = '×';
            deleteBtn.setAttribute('aria-label', `Delete lap ${index + 1}`);
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                stopwatch.deleteLap(lap.id);
                this.updateStopwatchDisplay(stopwatch.id);
            });

            actions.appendChild(deleteBtn);

            item.appendChild(lapNumber);
            item.appendChild(lapTime);
            item.appendChild(actions);
            list.appendChild(item);
        });

        container.appendChild(list);
        return container;
    }

    /**
     * Create a button element
     */
    createButton(text, className, onClick) {
        const btn = document.createElement('button');
        btn.className = `btn ${className}`;
        btn.textContent = text;
        btn.addEventListener('click', onClick);
        return btn;
    }

    /**
     * Update stopwatch display
     */
    updateStopwatchDisplay(stopwatchId, fullRender = false) {
        const card = document.getElementById(`stopwatch-${stopwatchId}`);
        if (!card) return;

        const stopwatch = this.stopwatches.find(sw => sw.id === stopwatchId);
        if (!stopwatch) return;

        // Update time display
        const timeDisplay = card.querySelector('.time-display');
        if (timeDisplay) {
            timeDisplay.textContent = stopwatch.getFormattedTime();
            timeDisplay.setAttribute('aria-label', `Elapsed time: ${stopwatch.getFormattedTime()}`);
            timeDisplay.className = `time-display ${stopwatch.isRunning ? 'running' : ''}`;
        }

        // Update status indicator
        const statusIndicator = card.querySelector('.status-indicator');
        if (statusIndicator) {
            let statusText = 'Stopped';
            if (stopwatch.isRunning) statusText = 'Running';
            else if (stopwatch.isPaused) statusText = 'Paused';

            statusIndicator.innerHTML = `<div class="status-dot"></div> <span>${statusText}</span>`;
            statusIndicator.setAttribute('aria-label', statusText);
            statusIndicator.className = 'status-indicator';
            if (stopwatch.isRunning) statusIndicator.classList.add('running');
            else if (stopwatch.isPaused) statusIndicator.classList.add('paused');
            else statusIndicator.classList.add('stopped');
        }

        // Only update controls and laps on state change (fullRender = true)
        if (fullRender) {
            // Update controls
            const controls = card.querySelector('.controls');
            if (controls) {
                controls.innerHTML = '';

                if (!stopwatch.isRunning && !stopwatch.isPaused) {
                    const startBtn = this.createButton('Start', 'btn-start', () => {
                        stopwatch.start();
                        this.updateStopwatchDisplay(stopwatch.id, true);
                    });
                    startBtn.setAttribute('title', 'Start the stopwatch (Space)');
                    controls.appendChild(startBtn);
                } else if (stopwatch.isRunning) {
                    const pauseBtn = this.createButton('Pause', 'btn-pause', () => {
                        stopwatch.pause();
                        this.updateStopwatchDisplay(stopwatch.id, true);
                    });
                    pauseBtn.setAttribute('title', 'Pause the stopwatch (Space)');
                    controls.appendChild(pauseBtn);
                } else {
                    const resumeBtn = this.createButton('Resume', 'btn-resume', () => {
                        stopwatch.resume();
                        this.updateStopwatchDisplay(stopwatch.id, true);
                    });
                    resumeBtn.setAttribute('title', 'Resume the stopwatch (Space)');
                    controls.appendChild(resumeBtn);
                }

                const resetBtn = this.createButton('Reset', 'btn-reset', () => {
                    stopwatch.reset();
                    this.updateStopwatchDisplay(stopwatch.id, true);
                });
                resetBtn.setAttribute('title', 'Reset the stopwatch (R)');
                controls.appendChild(resetBtn);

                const lapBtn = this.createButton('Lap', 'btn-lap', () => {
                    const lap = stopwatch.addLap();
                    if (lap) {
                        this.playLapSound();
                        this.updateStopwatchDisplay(stopwatch.id, true);
                    }
                });
                lapBtn.disabled = !stopwatch.isRunning && !stopwatch.isPaused;
                lapBtn.setAttribute('title', 'Record a lap (L)');
                controls.appendChild(lapBtn);
            }

            // Update laps section
            const oldLapsContainer = card.querySelector('.laps-container');
            if (oldLapsContainer) {
                const newLapsContainer = this.createLapsSection(stopwatch);
                oldLapsContainer.replaceWith(newLapsContainer);
            }

            this.saveState();
        }
    }

    /**
     * Format lap time for display
     */
    formatLapTime(milliseconds) {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        const ms = Math.floor((milliseconds % 1000) / 10);

        return [
            String(hours).padStart(2, '0'),
            String(minutes).padStart(2, '0'),
            String(seconds).padStart(2, '0'),
            String(ms).padStart(2, '0'),
        ].join(':');
    }

    /**
     * Get status label for accessibility
     */
    getStatusLabel(stopwatch) {
        if (stopwatch.isRunning) return 'Stopwatch is running';
        if (stopwatch.isPaused) return 'Stopwatch is paused';
        return 'Stopwatch is stopped';
    }

    /**
     * Toggle dark/light mode
     */
    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        this.applyTheme();
        this.saveThemePreference();
    }

    /**
     * Apply theme to DOM
     */
    applyTheme() {
        const html = document.documentElement;
        if (this.isDarkMode) {
            html.classList.add('dark-mode');
            document.body.classList.add('dark-mode');
        } else {
            html.classList.remove('dark-mode');
            document.body.classList.remove('dark-mode');
        }

        // Update theme toggle icon
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.textContent = this.isDarkMode ? '☀️' : '🌙';
        }
    }

    /**
     * Toggle fullscreen mode
     */
    toggleFullscreen() {
        this.isFullscreen = !this.isFullscreen;
        document.body.classList.toggle('fullscreen-mode', this.isFullscreen);

        if (this.isFullscreen && document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(() => {
                this.isFullscreen = false;
                document.body.classList.remove('fullscreen-mode');
            });
        } else if (document.fullscreenElement) {
            document.exitFullscreen();
        }
    }

    /**
     * Generate lap sound using Web Audio API
     */
    generateLapSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const audioElement = document.getElementById('lapSound');

            if (audioElement) {
                // Create a simple beep sound
                const now = audioContext.currentTime;
                const oscillator = audioContext.createOscillator();
                const gain = audioContext.createGain();

                oscillator.connect(gain);
                gain.connect(audioContext.destination);

                oscillator.frequency.value = 800; // Hz
                oscillator.type = 'sine';

                gain.gain.setValueAtTime(0.3, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

                oscillator.start(now);
                oscillator.stop(now + 0.1);
            }
        } catch (error) {
            console.warn('Audio context error:', error);
        }
    }

    /**
     * Play lap sound
     */
    playLapSound() {
        try {
            this.generateLapSound();
        } catch (error) {
            console.warn('Failed to play lap sound:', error);
        }
    }

    /**
     * Save application state to localStorage
     */
    saveState() {
        const state = {
            stopwatches: this.stopwatches.map(sw => sw.getState()),
            activeStopwatchId: this.activeStopwatchId,
            timestamp: new Date().toISOString(),
        };
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(state));
    }

    /**
     * Load application state from localStorage
     */
    loadState() {
        try {
            const stateJson = localStorage.getItem(CONFIG.STORAGE_KEY);
            if (!stateJson) return;

            const state = JSON.parse(stateJson);
            this.stopwatches = (state.stopwatches || []).map(swState => {
                const stopwatch = new Stopwatch(swState.id);
                stopwatch.setState(swState);
                return stopwatch;
            });

            this.activeStopwatchId = state.activeStopwatchId || (this.stopwatches[0]?.id || null);
        } catch (error) {
            console.error('Error loading state:', error);
            this.stopwatches = [];
        }
    }

    /**
     * Save theme preference to localStorage
     */
    saveThemePreference() {
        localStorage.setItem(CONFIG.THEME_KEY, JSON.stringify({ isDarkMode: this.isDarkMode }));
    }

    /**
     * Load theme preference from localStorage
     */
    loadThemePreference() {
        try {
            const preference = localStorage.getItem(CONFIG.THEME_KEY);
            if (preference) {
                const { isDarkMode } = JSON.parse(preference);
                return isDarkMode;
            }
        } catch (error) {
            console.error('Error loading theme preference:', error);
        }

        // Default to dark mode if system prefers it
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
}

/**
 * ============================================================================
 * Application Initialization
 * ============================================================================
 */

let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new StopwatchApp();
});

// Handle visibility change to pause timers when page is hidden
document.addEventListener('visibilitychange', () => {
    if (document.hidden && app) {
        app.stopwatches.forEach(sw => {
            if (sw.isRunning) {
                sw.pause();
            }
        });
        app.renderAllStopwatches();
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (app) {
        app.stopwatches.forEach(sw => sw.pause());
        app.saveState();
    }
});
