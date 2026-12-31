# 🏆 Byte Champions

A game-like coding course for kids aged **7–10**. Kids learn programming basics, HTML and JavaScript. By the end they build **their own website** and **a mini game**.

Plain HTML and JavaScript. No install, no server, no build step.

## Quick start
1. Download or clone this repo.
2. Double-click `index.html`.
3. Make a player and press **Start**.

Kids write their own code in [VS Code](https://code.visualstudio.com/) while the course shows the lessons. Grown-ups, please read the [Parent Guide](PARENT-GUIDE.md).

## Features
- 🗺️ **7 modules, 22 sections**, a quiz after each section, an exercise after each module
- 🎬 **"Show me how" clips**: animated SVG instructions for every exercise step
- ⌨️ **Typing Dojo**: type code like Monkeytype, with WPM, accuracy and stars
- ⭐ **Game feel**: XP, levels, stars, badges, streaks, confetti, printable certificate
- ⏰ **30 minutes a day**: a friendly timer stops the day's session
- 👧👦 **Several players** on one computer, each with their own progress
- 🧪 **Try-it boxes** to run small code samples right in the lesson

## What kids build
| Project | Module |
|---|---|
| A personal website with pictures, links, colors and a button | Module 6 |
| **Star Catcher**: a keyboard game with a timer and score | Module 7 |

See the full list in [CURRICULUM.md](CURRICULUM.md).

## Project files
| File | What it does |
|---|---|
| `index.html` | Page and styles |
| `app.js` | The app: players, map, lessons, quizzes, exercises, Typing Dojo |
| `visuals.js` | Draws the animated SVG clips |
| `data/m1-…m7-*.js` | The course content (slides, quizzes, exercises) |
| `data/exercise-visuals.js` | Which clip shows on which exercise step |
| `data/typing.js` | Typing drills |

Want to change or add lessons? See [CONTRIBUTING.md](CONTRIBUTING.md).

## Notes
- Progress is saved in the browser (`localStorage`) on that computer. A different browser starts fresh.
- Course data is in `.js` files (not `.json`) so it works when opened straight from disk.
- Works in current Chrome, Edge, Firefox and Safari.

## License
**Byte Champions** by Lim Ung is shared under
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (see [LICENSE](LICENSE)).

- ✅ Use it with your kids, in class, and share it.
- ✅ Change it and make your own version.
- 📛 **Give credit** to the original ("Byte Champions by Lim Ung") and say if you made changes.
- 🚫 **No selling** it or using it for profit.
- 🔁 Share changed versions under the **same license**, so they stay free and open.

Want to use it in a way the license does not allow? Ask first.
