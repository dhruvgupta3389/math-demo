# Fraction Line

A small math game that teaches where a fraction sits on a number line from 0 to 1.
Plain HTML, CSS and JavaScript, with no libraries and no build step.

## Run it

Open `index.html` in a browser. To serve it locally instead:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## How to play

1. Read the fraction, for example 3/4.
2. Move the slider to where you think it belongs.
3. Press **Check**. The line splits into equal parts and the correct point turns green.
4. Press **Next** for a new fraction.

## Rules

- A guess is correct if it is within 0.03 of the true value (`t` in `script.js`).
- The largest denominator is `min(12, 4 + streak)`, so questions get harder as you keep answering correctly.
- A wrong answer resets the streak.

## Accessibility

The slider is a native range input, so it supports keyboard and touch. Feedback is announced
to screen readers through `role="status"`.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Colours and layout |
| `script.js` | Game logic. Variable names are single letters, explained in a comment at the end |
