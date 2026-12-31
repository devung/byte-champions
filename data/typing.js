// Typing Dojo drills. Each drill: {id, mod (module id or null = always open), title, e, wpm (target for 3 stars), lines[]}
// Lines are joined with newlines. Leading spaces on a line are skipped for the kid (VS Code does that for you).
// A drill with "rush" is a random word list that changes every time.
COURSE.typing = {
  groups: [
    { mod: null, title: 'Warm-up', e: '🔥', drills: [
      { id: 'tw1', title: 'Home row heroes', e: '🏠', wpm: 6, lines: ['a s d f   j k l ;', 'ask a lad   fall flag   slash dad'] },
      { id: 'tw2', title: 'Code symbols', e: '🔣', wpm: 6, lines: ['( ) { } [ ] < > ; : " "', '() {} [] <> "" =>'] },
      { id: 'tw3', title: 'Magic words', e: '🪄', wpm: 8, lines: ['html head body title', 'let const function return'] }
    ] },
    { mod: 'm2', title: 'HTML & CSS', e: '🌐', drills: [
      { id: 'th1', title: 'Big title', e: '📰', wpm: 8, lines: ['<h1>Hello World!</h1>'] },
      { id: 'th2', title: 'Paragraph', e: '📝', wpm: 8, lines: ['<p>I love pizza and tacos.</p>'] },
      { id: 'th3', title: 'Picture tag', e: '🖼️', wpm: 8, lines: ['<img src="cat.jpg" alt="cute cat">'] },
      { id: 'th4', title: 'Yummy list', e: '🍕', wpm: 9, lines: ['<ul>', '  <li>Pizza</li>', '  <li>Tacos</li>', '  <li>Ice cream</li>', '</ul>'] },
      { id: 'th5', title: 'Color it!', e: '🎨', wpm: 9, lines: ['h1 {', '  color: purple;', '  background: yellow;', '}'] },
      { id: 'th6', title: 'Whole web page', e: '🏗️', wpm: 10, lines: ['<!DOCTYPE html>', '<html>', '<head>', '  <title>My Page</title>', '</head>', '<body>', '  <h1>Hello!</h1>', '</body>', '</html>'] }
    ] },
    { mod: 'm3', title: 'JavaScript basics', e: '⚡', drills: [
      { id: 'tj1', title: 'Say hello', e: '👋', wpm: 8, lines: ['console.log("Hello!");'] },
      { id: 'tj2', title: 'Pop-up alert', e: '💬', wpm: 8, lines: ['alert("You win!");'] },
      { id: 'tj3', title: 'Variables', e: '📦', wpm: 9, lines: ['let name = "Sam";', 'let age = 8;', 'let score = 0;'] },
      { id: 'tj4', title: 'Math time', e: '➕', wpm: 9, lines: ['let apples = 3 + 4;', 'let double = apples * 2;', 'console.log(double);'] },
      { id: 'tj5', title: 'Ask & answer', e: '❓', wpm: 10, lines: ['let name = prompt("Your name?");', 'alert("Hi " + name + "!");'] }
    ] },
    { mod: 'm4', title: 'Think like a computer', e: '🧠', drills: [
      { id: 'tt1', title: 'If it is true', e: '🔀', wpm: 10, lines: ['if (score > 10) {', '  alert("You win!");', '} else {', '  alert("Try again!");', '}'] },
      { id: 'tt2', title: 'Count loop', e: '🔁', wpm: 10, lines: ['for (let i = 1; i <= 5; i++) {', '  console.log(i);', '}'] },
      { id: 'tt3', title: 'While loop', e: '♾️', wpm: 10, lines: ['let lives = 3;', 'while (lives > 0) {', '  lives = lives - 1;', '}'] },
      { id: 'tt4', title: 'Pet list', e: '🐶', wpm: 10, lines: ['let pets = ["cat", "dog", "fish"];', 'console.log(pets[0]);', 'console.log(pets.length);'] }
    ] },
    { mod: 'm5', title: 'Functions & clicks', e: '🔧', drills: [
      { id: 'tf1', title: 'My first function', e: '🦸', wpm: 10, lines: ['function sayHi() {', '  alert("Hi there!");', '}', 'sayHi();'] },
      { id: 'tf2', title: 'Add numbers', e: '➕', wpm: 10, lines: ['function add(a, b) {', '  return a + b;', '}', 'console.log(add(2, 3));'] },
      { id: 'tf3', title: 'Greet someone', e: '🙋', wpm: 11, lines: ['function greet(name) {', '  alert("Hello " + name);', '}', 'greet("Mia");'] },
      { id: 'tf4', title: 'Change the page', e: '✏️', wpm: 11, lines: ['function change() {', '  document.getElementById("title").innerHTML = "Wow!";', '}'] },
      { id: 'tf5', title: 'Random color', e: '🌈', wpm: 11, lines: ['function randomColor() {', '  let colors = ["red", "green", "blue"];', '  let n = Math.floor(Math.random() * 3);', '  return colors[n];', '}'] }
    ] },
    { mod: 'm6', title: 'Project: My Website', e: '🏠', drills: [
      { id: 'tp1', title: 'Link to a friend', e: '🔗', wpm: 10, lines: ['<a href="about.html">About me</a>'] },
      { id: 'tp2', title: 'Button', e: '🔘', wpm: 10, lines: ['<button onclick="change()">Click me!</button>'] },
      { id: 'tp3', title: 'Style the body', e: '💅', wpm: 11, lines: ['body {', '  font-family: Arial;', '  background: lightblue;', '  text-align: center;', '}'] }
    ] },
    { mod: 'm7', title: 'Project: Star Catcher', e: '🎮', drills: [
      { id: 'tg1', title: 'Move the star', e: '⭐', wpm: 11, lines: ['function moveStar() {', '  star.style.left = Math.random() * 400 + "px";', '  star.style.top = Math.random() * 300 + "px";', '}'] },
      { id: 'tg2', title: 'Arrow keys', e: '⌨️', wpm: 11, lines: ['document.addEventListener("keydown", function (event) {', '  if (event.key == "ArrowLeft") { x = x - 10; }', '  if (event.key == "ArrowRight") { x = x + 10; }', '});'] },
      { id: 'tg3', title: 'Game timer', e: '⏱️', wpm: 12, lines: ['let time = 30;', 'let timer = setInterval(function () {', '  time = time - 1;', '  if (time == 0) { gameOver(); }', '}, 1000);'] }
    ] }
  ],
  // Word Rush: random words from the course. Always open, play it again and again!
  rush: { id: 'trush', title: 'Word Rush', e: '🚀', count: 14, wpm: 15,
    words: ['let','const','if','else','for','while','function','return','alert','prompt','console','log','true','false','score','time','star','player','click','color','list','item','body','head','title','button','style','width','height','left','top','move','jump','catch','game','over','start','stop','add','name','age','count','array','html','div','span','href','src','id'] }
};
