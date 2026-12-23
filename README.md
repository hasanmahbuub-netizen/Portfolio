# The Mahbub Chronicle

The portfolio of Mahbub Hasan Anik as a newspaper that behaves like one: it unfolds, its photograph is made of dots, Brain Station 23's logo is built from 950 of them, what was learned in Odoo is a finished crossword, its results are stacked in copies, its pages turn, and its last front page is about the visitor.

- **Edit the words:** `src/content.js`. The front page is also printed on the paper in the opening, so after changing its words run the steps under "Printing again".
- **The page:** `src/App.jsx` puts the sections in order. Each interactive section has its own file: `Hero`, `Company`, `Dots`, `Stacks`, `Classifieds`, `Crossword`, `Proof`, `Book`, `Tomorrow`.
- **How scenes follow the scroll:** `src/scroll.js`. A scene left half way plays on to its end, so a number never rests on a wrong value.
- **The look:** `src/index.css`. Colours and typefaces are variables at the top.

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Printing again

Needs Blender 5.3, ffmpeg, Google Chrome and Python with Pillow and NumPy. `W` is a work folder outside the repo, and `npm run dev -- --port 5199` must be running.

```bash
python3 tools/halftone.py              # portrait and dots, from tools/art/portrait.jpg
tools/sheets.sh W                      # photographs the front page and the supplement pages
tools/render-front.sh W                # the paper spinning in and unfolding
tools/render-stacks.sh W               # the two stacks of newspapers
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P tools/loupe.py -- W/loupe.png 1000
python3 tools/encode.py W              # writes public/film, public/pages and public/loupe.webp
```

The Brain Station 23 dots (`src/mark.json`) and logo files come from `python3 tools/mark.py <folder with the brand logos>`.

After printing again, raise the number in `art()` in `src/film.js` and in `index.html`, or returning visitors keep seeing the old pictures for up to a week.

Rendering skips frames that already exist, so empty the folders in `W` first when the page has changed.

## Checking

- `tools/tour.sh <url> <out.jpg> <width> <height> <columns> <tile width> [reduce|-] <stops>` photographs many scroll positions.
- `node tools/act.mjs <url> <folder>` uses the site like a visitor: watches 2 become 950+, lights up crossword clues, turns pages, moves the loupe, fills in the form, opens the menu.
- `node tools/pace.mjs dist <width> <height> <runs> [slowdown]` scrolls the built site and lists slow frames. Close heavy programs first: a render running at the same time shows up as stutters.
- `tools/webkit.swift` photographs the built site in Safari's engine (usage in the file). Always test the build, not only the dev server.
