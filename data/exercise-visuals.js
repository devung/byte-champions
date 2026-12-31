// One animated clip per exercise step (same order as the steps in each module).
// k = which animation to play. See visuals.js for the options.
COURSE.visuals = {
  m1ex: [
    { k: 'folder', name: 'MyCoding' },
    { k: 'newfile', file: 'hello.html' },
    { k: 'typecode', file: 'hello.html', save: true, lines: ['<!DOCTYPE html>', '<html>', '<head> ... </head>', '<body>', '  <h1>Hello, World!</h1>', '  <p>I am a coder now.</p>', '</body>', '</html>'], out: ['# Hello, World!', 'I am a coder now.'] },
    { k: 'refresh', file: 'hello.html', tag: 'h1', from: 'Hello, World!', to: 'Hello, I am Sam!' },
    { k: 'open', file: 'hello.html', lines: ['# Hello, I am Sam!', 'I am a coder now.'] },
    { k: 'refresh', file: 'hello.html', tag: 'p', from: 'I like pizza', to: 'I like tacos' }
  ],
  m2ex: [
    { k: 'newfile', file: 'about-me.html' },
    { k: 'typecode', file: 'about-me.html', save: true, lines: ['<h1>Sam</h1>', '<p>I love soccer and pizza.</p>'], out: ['# Sam', 'I love soccer and pizza.'] },
    { k: 'image', html: 'about-me.html', img: 'me.jpg' },
    { k: 'typecode', file: 'about-me.html', save: true, lines: ['<ul>', '  <li>Pizza</li>', '  <li>Soccer</li>', '  <li>Dinosaurs</li>', '</ul>'], out: ['- Pizza', '- Soccer', '- Dinosaurs'] },
    { k: 'typecode', file: 'about-me.html', save: true, lines: ['<a href="https://wikipedia.org">', '  My favorite website', '</a>'], out: ['My favorite website'] },
    { k: 'typecode', file: 'about-me.html', save: true, lines: ['<style>', '  body {', '    background-color: gold;', '  }', '  h1 { color: purple; }', '</style>'], out: ['# Sam', 'I love soccer and pizza.'], bg: '#ffe680', hc: '#7b1fa2' },
    { k: 'typecode', file: 'about-me.html', save: true, lines: ['h1 { text-align: center; }', 'img {', '  border: 5px solid gold;', '}'], out: ['# Sam', '[img]'], ctr: true, imgb: '#ffc107' }
  ],
  m3ex: [
    { k: 'typecode', file: 'madlibs.html', save: true, lines: ['<body>', '  <script>', '    // JavaScript here', '  </script>', '</body>'] },
    { k: 'prompt', q: 'Your name?', a: 'Mia' },
    { k: 'typecode', file: 'madlibs.html', save: true, lines: ['let animal = prompt("Animal?");', 'let food = prompt("Food?");', 'let place = prompt("Place?");'] },
    { k: 'prompt', result: 'Mia rode a giant cat to Paris!' },
    { k: 'typecode', file: 'madlibs.html', save: true, lines: ['document.write(story);'], out: ['Mia rode a giant cat to Paris!'] },
    { k: 'open', file: 'madlibs.html', lines: ['Zed rode a giant dog to Rome!'] }
  ],
  m4ex: [
    { k: 'typecode', file: 'guess.html', save: true, lines: ['let secret =', '  Math.floor(Math.random() * 10) + 1;'] },
    { k: 'prompt', q: 'Your guess?', a: '7' },
    { k: 'typecode', file: 'guess.html', save: true, lines: ['if (guess === secret) {', '  alert("You win!");', '} else if (guess > secret) {', '  alert("Too high!");', '} else {', '  alert("Too low!");', '}'] },
    { k: 'typecode', file: 'guess.html', save: true, lines: ['for (let tries = 1; tries <= 3;', '     tries = tries + 1) {', '  // ask and check here', '}'] },
    { k: 'typecode', file: 'guess.html', save: true, lines: ['if (guess === secret) {', '  alert("You win!");', '  break;', '}'] },
    { k: 'prompt', result: 'The secret number was 4' }
  ],
  m5ex: [
    { k: 'click', btn: 'Change title', before: 'Click the magic button', after: 'Magic! ✨' },
    { k: 'click', btn: '+1', before: '0', after: '1' },
    { k: 'click', btn: 'Random color', before: 'Pick a color', after: 'Surprise!', bg2: '#ffc1e3' },
    { k: 'click', btn: 'Greet', typed: 'Mia', before: 'Type your name', after: 'Hello, Mia!' },
    { k: 'click', btn: 'Hide', before: '🎁 This is a secret!', after: '' },
    { k: 'typecode', file: 'magic.html', save: true, lines: ['body { text-align: center; }', 'h1 { color: hotpink; }', 'button { font-size: 20px; }'] }
  ],
  m6ex: [
    { k: 'newfile', file: 'index.html', folder: 'MyWebsite' },
    { k: 'refresh', file: 'index.html', tag: 'h1', from: 'All About Me', to: 'My Hamster Page' },
    { k: 'image', html: 'index.html', img: 'hamster.jpg' },
    { k: 'typecode', file: 'index.html', save: true, lines: ['<ul>', '  <li>Runs on a wheel</li>', '  <li>Eats seeds</li>', '</ul>'], out: ['- Runs on a wheel', '- Eats seeds'] },
    { k: 'typecode', file: 'index.html', save: true, lines: ['<nav>', '  <a href="#about">About</a>', '  <a href="#fun">Fun</a>', '</nav>'], out: ['About  ·  Fun'] },
    { k: 'typecode', file: 'index.html', save: true, lines: ['header {', '  background-color: purple;', '  color: white;', '}'], out: ['# My Hamster Page'], bg: '#d1c4e9', hc: '#4a148c' },
    { k: 'click', btn: 'Fun fact!', before: 'Click the button!', after: 'Hamsters carry food in their cheeks.' },
    { k: 'checks', title: 'Test everything', items: ['Every link works', 'Every picture shows', 'Buttons do their job', 'No typos'] },
    { k: 'show' }
  ],
  m7ex: [
    { k: 'game', mode: 'stage' },
    { k: 'game', mode: 'move' },
    { k: 'game', mode: 'timer' },
    { k: 'game', mode: 'catch' },
    { k: 'game', mode: 'over' },
    { k: 'game', mode: 'custom' },
    { k: 'typecode', file: 'index.html', save: true, lines: ['var timeLeft = 20;', '', '<span id="time">20</span>'] },
    { k: 'show' }
  ]
};
