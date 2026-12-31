# Contributing

Ideas and fixes are welcome. Open an issue or a pull request.

## Where things are
- Lessons: `data/m1-welcome.js` … `data/m7-game-project.js`
- Typing drills: `data/typing.js`
- Exercise clips: `data/exercise-visuals.js` (drawn by `visuals.js`)
- The app: `app.js`

## Data format
```js
// Module
{ id, title, emoji, color, badge:{e,n}, intro, sections:[...], exercise }
// Slide
{ e, t, x, code?, tip?, try? }
// Quiz question
{ q, o:[...options], a:index, h:hint, x:explanation, code? }
// Exercise
{ title, minutes, goal, steps:[{t, h?}], challenge, solution }
```

Text markup: `~code~`, `**bold**`, and lines starting with `- ` become bullets.

## Rules of thumb
- Write for ages 7–10: short sentences, one idea per slide.
- Keep each section about 10–15 minutes.
- Data strings are template literals. Do not put backticks or `${` inside kid code.
- Keep it plain HTML and JavaScript. No build step, no libraries.
- Keep sample code simple enough to type.

## Checking your change
```
node --check app.js
node --check data/m1-welcome.js    # repeat for the file you changed
```
Then open `index.html` and click through the part you changed.

## License
By contributing you agree your work is shared under [CC BY-NC-SA 4.0](LICENSE), the same as the rest of the project.
