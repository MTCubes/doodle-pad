# Doodle Pad — Kaleidoscope Sketch

A small browser-based drawing toy. Move your mouse or finger across the canvas and it mirrors your strokes into a symmetric, glowing kaleidoscope pattern with a fading trail.

## Running it

No build step required — just open `index.html` in a browser, or serve the folder with any static file server:

```bash
npx serve .
```

## Controls

| Control | Effect |
| --- | --- |
| **Symmetry** | Number of mirrored arms (1–16) |
| **Brush size** | Line thickness |
| **Trail fade** | How quickly strokes fade out |
| **Rainbow mode** | Cycle hue while drawing vs. a fixed color |
| **Clear** | Wipe the canvas |
| **Save PNG** | Download the current canvas as an image |
| <kbd>H</kbd> | Toggle the control panel |

Works with both mouse and touch input.
