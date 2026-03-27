# Digital Piano - Theme System Documentation

## Overview
The Digital Piano has been enhanced with a dynamic theme system that allows the interface to transform based on the selected instrument. Each instrument has its own visual identity with unique colors, animations, and styling.

## Features Implemented

### 1. **Theme Manager Module**
A new `ThemeManager` class handles all theme-related operations:
- Manages theme data for all instruments
- Applies themes dynamically to the document
- Persists user preference in localStorage
- Animates theme transitions smoothly

### 2. **Four Instrument Themes**

#### 🎹 **PIANO THEME** (Default)
- **Visual Style**: Classic, wooden appearance
- **Colors**: 
  - Background: Warm browns (#8B4513 to #D2B48C)
  - White Keys: Cream/light yellow (#FFFACD)
  - Black Keys: Dark brown (#2F1B0C)
- **Font**: Georgia serif (elegant, classical)
- **Animation**: Gentle scale animation on key press (scale 1 → 1.05)
- **Effect**: Glow with golden accent color

#### 🎸 **GUITAR THEME**
- **Visual Style**: Warm, stringed instrument aesthetic
- **Colors**:
  - Background: Brown/sienna tones (#8B4513 to #A0522D)
  - White Keys: Tan/beige (#D2B48C)
  - Black Keys: Dark brown (#3E2723)
- **Font**: Comic Sans MS (playful, modern)
- **Animation**: Vibration effect on key press (simulate string vibration)
- **Effect**: Keyboard vibrates when playing, orange accent glow

#### 🎛️ **ORGAN THEME**
- **Visual Style**: Dark, mystical, neon glow aesthetic
- **Colors**:
  - Background: Very dark blue/purple (#0a0e27 to #1a0a2e)
  - White Keys: Dark blue (#16213e)
  - Black Keys: Blue-grey (#0f3460)
  - Accent: Bright neon green (#00FF64)
- **Font**: Courier New monospace (technical, futuristic)
- **Animation**: Organ sustain effect (scale grows, holds 1.08)
- **Effects**:
  - Neon green glow on all keys
  - Glowing border around container
  - Continuous breathing animation on keyboard
  - Luminescent hover effect

#### 🎚️ **SYNTH THEME**
- **Visual Style**: Futuristic, colorful, energetic
- **Colors**:
  - Background: Vibrant gradient (#FF006E to #8338EC)
  - White Keys: Gradient blue to purple
  - Black Keys: Gradient orange to gold
  - Accent: Hot pink/magenta (#FF006E)
- **Font**: Arial (modern, sleek)
- **Animation**: Playful rotation + scale on key press (scale 1 → 1.1, rotate 0 → 2°)
- **Effects**:
  - Continuous pulse animation on keyboard
  - Gradient backgrounds on keys
  - Vibrant color transitions

### 3. **Animation System**
Each theme has its own key press animation:

```css
@keyframes keyPressDefault    /* Piano - gentle scale */
@keyframes keyPressGuitar     /* Guitar - vibration/skew */
@keyframes keyPressOrgan      /* Organ - sustained scale */
@keyframes keyPressSynth      /* Synth - spin + scale */
@keyframes organGlow          /* Organ - brightness pulse */
@keyframes synthPulse         /* Synth - opacity pulse */
@keyframes guitarVibration    /* Guitar - horizontal shake */
```

### 4. **CSS Variables System**
All theme properties use CSS custom properties for easy customization:

```css
--theme-gradient-start      /* Background gradient start */
--theme-gradient-end        /* Background gradient end */
--white-key-color           /* White key base color */
--white-key-active          /* White key when pressed */
--black-key-color           /* Black key base color */
--black-key-active          /* Black key when pressed */
--container-shadow          /* Box shadow color */
--font-family               /* Instrument-specific font */
--key-press-animation       /* Key press animation name */
--accent-glow               /* Glow effect color */
```

### 5. **Smooth Transitions**
- 600ms cubic-bezier animation when switching themes
- Fade-in/fade-out header effect during transition
- All keys animate to new colors smoothly

### 6. **Realistic Piano Keyboard Layout**
- Maintains proper piano key arrangement
- White keys follow C-D-E-F-G-A-B pattern
- Black keys properly positioned between white keys (2,2,3,2,2,3 pattern)
- Two octaves displayed for realistic range

### 7. **Header Updates**
When switching instruments, the header updates with:
- Instrument emoji icon
- Instrument name (e.g., "🎸 Digital Guitar")
- Smooth fade transition

## How to Use

### Switching Themes
1. Use the **Instrument** dropdown in the controls
2. Select: Piano, Guitar, Organ, or Synth
3. Watch the entire interface transform in 600ms

### Theme Persistence
- Selected theme is automatically saved to `localStorage`
- When returning to the app, your last selected theme loads automatically

### Customization
To modify a theme, edit the CSS variables in `styles.css`:

```css
body.theme-custom {
    --theme-gradient-start: #your-color;
    --theme-gradient-end: #your-color;
    /* ... other variables ... */
}
```

## Technical Details

### JavaScript Structure
- **ThemeManager**: Main theme handler class
  - `applyTheme(instrumentName)`: Switch to new theme
  - `getCurrentTheme()`: Get current theme name
  - `loadThemePreference()`: Load saved theme

### CSS Structure
- **Root Variables**: Default (Piano) theme
- **Theme Classes**: `body.theme-piano|guitar|organ|synth`
- **Animations**: Keyframe animations for each theme
- **Transitions**: Smooth 600ms animations

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires CSS custom properties support
- Uses localStorage for persistence
- No external dependencies

## Performance Notes
- CSS transitions use `cubic-bezier()` for smooth animation
- Hardware acceleration enabled via `transform` properties
- Minimal JavaScript overhead for theme switching
- Efficient DOM manipulation (no re-renders)

## File Changes
- **index.html**: No changes to structure, already supports themes
- **styles.css**: Added 200+ lines for theme system
- **app.js**: Added ThemeManager class, updated UIManager and DigitalPiano class

## Future Enhancements
- Custom theme creator interface
- Theme export/import functionality
- Additional instruments (Violin, Drums, etc.)
- User-defined color schemes
- Preset theme library

---

Enjoy playing your digital piano with multiple instrument themes! 🎵
