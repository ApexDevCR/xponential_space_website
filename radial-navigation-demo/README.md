# Interactive radial navigation

Files:
- `index.html` — responsive layout and right-side content region.
- `styles.css` — page/content styling and responsive behavior.
- `script.js` — placeholder content data and fade/slide synchronization.
- `radial-navigation.svg` — the supplied SVG artwork with interaction hooks added around the original four arch paths.

Run through a local web server for the most consistent SVG `<object>` behavior, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Replace content
Edit only the `radialContent` object in `script.js`.

## Replace labels in the SVG
The visible labels in the supplied design are vector paths (not `<text>` elements). To visually change those labels, update the source SVG artwork in Figma/Illustrator and preserve the four interactive groups / `data-key` values (`who`, `what`, `create`, `deliver`), or reapply the same hooks to the replacement SVG.

## Active styling
Edit the `.radial-arch.is-active` and `.arch-highlight` rules inside `radial-navigation.svg`.
