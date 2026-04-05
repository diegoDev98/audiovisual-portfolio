# GuionesShowcase Typewriter Prop Documentation

## Overview

The `GuionesShowcase` component now supports a new prop called `characterTypewriter` that allows you to switch between two different typewriter animation modes:

1. **Line-by-line mode** (default): Text appears line by line with a pause between each line
2. **Character-by-character mode**: Text appears character by character, creating a more traditional typewriter effect

## Prop Details

### `characterTypewriter`
- **Type**: `boolean`
- **Default**: `false`
- **Description**: When set to `true`, enables character-by-character typewriter effect instead of line-by-line

## Usage Examples

### Default Line-by-Line Mode
```jsx
import GuionesShowcase from './components/GuionesShowcase'

// Default behavior - line by line
<GuionesShowcase />

// Explicitly set to false (same as default)
<GuionesShowcase characterTypewriter={false} />
```

### Character-by-Character Mode
```jsx
import GuionesShowcase from './components/GuionesShowcase'

// Character by character typewriter effect
<GuionesShowcase characterTypewriter={true} />
```

## Behavior Differences

### Line-by-Line Mode (Default)
- Each complete line appears at once
- 1.5 second pause between lines (0.5s for empty lines)
- Cursor appears at the end of the current line
- Faster overall completion time

### Character-by-Character Mode
- Each character appears individually
- 50ms delay between characters
- 800ms pause between lines (300ms for empty lines)
- Cursor appears after the last typed character
- More immersive, traditional typewriter feel
- Slower overall completion time

## Technical Implementation

The component uses different timing logic based on the prop:

- **Character mode**: Uses `currentChar` state to track position within the current line
- **Line mode**: Uses only `currentLine` state to track completed lines
- Both modes support auto-scrolling for video-enabled scripts
- Both modes maintain the same visual styling and color coding
- Both modes restart automatically after completion

## Backward Compatibility

The new prop is fully backward compatible:
- Existing usage without the prop continues to work exactly as before
- Default behavior remains unchanged
- All other features (music, video, script selection) work identically in both modes

## Performance Considerations

- Character-by-character mode creates more frequent DOM updates
- Line-by-line mode is more performant for longer scripts
- Both modes use `setTimeout` for timing control
- Memory usage is similar between both modes
