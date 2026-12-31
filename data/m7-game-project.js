// Module 7 - Project 2: Game Maker (Star Catcher)
COURSE.modules.push({
  id: 'm7', title: 'Project 2: Star Catcher Game', emoji: '🎮', color: '#ef4444',
  badge: { e: '🎮', n: 'Game Maker' },
  intro: 'Build your own mini game: move a rocket with the keyboard and catch the stars!',
  sections: [
    {
      title: 'The Game Stage', minutes: 15,
      slides: [
        { e: '🎮', t: 'Parts of a game', x: `Every game has:\n- 🚀 a **player** you control\n- 🎯 a **goal** (catch stars!)\n- 🏆 a **score**\n- ⏱️ **rules** (like a timer)\n- 🏁 a **game over**\nOur game: **Star Catcher**. Move the rocket, catch the stars in 30 seconds!` },
        { e: '📐', t: 'Position things anywhere', x: `With CSS ~position: absolute;~ we can put things anywhere inside a box using ~left~ and ~top~ (in pixels).\nThe box needs ~position: relative;~.`, try: `<style>
  #box { position: relative; width: 300px; height: 150px; background: black; }
  #rocket { position: absolute; left: 50px; top: 60px; font-size: 40px; }
</style>
<div id="box"><div id="rocket">🚀</div></div>` },
        { e: '🛠️', t: 'Build the stage', x: `Make a folder **StarCatcher** and a file ~index.html~. Type or copy this. You should see a black box with a rocket and a star.`, code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Star Catcher</title>
  <style>
    body { background-color: midnightblue; color: white; text-align: center; font-family: Arial; }
    #game { position: relative; width: 600px; height: 400px; margin: 0 auto; background-color: black; border: 4px solid gold; overflow: hidden; }
    #player { position: absolute; left: 280px; top: 340px; font-size: 40px; }
    #star { position: absolute; left: 100px; top: 60px; font-size: 32px; }
  </style>
</head>
<body>
  <h1>Star Catcher</h1>
  <h2>Score: <span id="score">0</span> | Time: <span id="time">30</span></h2>
  <div id="game">
    <div id="player">🚀</div>
    <div id="star">⭐</div>
  </div>

  <!-- JavaScript goes here -->
</body>
</html>` }
      ],
      quiz: [
        { q: 'Which is NOT usually a part of a game?', o: ['A player', 'A score', 'A goal', 'A bug-free guarantee'], a: 3, h: 'Even pro games have bugs!', x: 'Every game has bugs sometimes.' },
        { q: 'What do you need for ~left~ and ~top~ to move something anywhere?', o: ['position: absolute;', 'color: red;', 'font-size: 10px;', 'text-align: center;'], a: 0, h: 'Absolutely!', x: 'position: absolute lets us place it with left and top.' },
        { q: 'What unit do we use for sizes in the stage?', o: ['px (pixels)', 'kg', 'cm of water', 'minutes'], a: 0, h: 'Tiny dots on the screen.', x: 'px means pixels.' }
      ]
    },
    {
      title: 'Move with the Keyboard', minutes: 15,
      slides: [
        { e: '⌨️', t: 'Listening to keys', x: `~addEventListener~ waits for something to happen. ~"keydown"~ means a key was pressed. ~event.key~ tells us which key.`, try: `<p>Click here, then press keys</p>
<p id="k">...</p>
<script>
  document.addEventListener("keydown", function (event) {
    document.getElementById("k").innerText = "You pressed " + event.key;
  });
</script>` },
        { e: '📍', t: 'x and y', x: `We keep the rocket's spot in two variables:\n- ~x~ = how far from the left\n- ~y~ = how far from the top\nPress left: ~x = x - 20~. Press right: ~x = x + 20~.\nThen set ~style.left~ and ~style.top~.` },
        { e: '🧱', t: 'Stay inside the box', x: `Add this **inside** your ~body~, where the JavaScript comment is. Now the rocket moves with the arrow keys and cannot leave the stage!`, code: `<script>
  var player = document.getElementById("player");
  var x = 280;
  var y = 340;

  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") { x = x - 20; }
    if (event.key === "ArrowRight") { x = x + 20; }
    if (event.key === "ArrowUp") { y = y - 20; }
    if (event.key === "ArrowDown") { y = y + 20; }

    if (x < 0) { x = 0; }
    if (x > 550) { x = 550; }
    if (y < 0) { y = 0; }
    if (y > 350) { y = 350; }

    player.style.left = x + "px";
    player.style.top = y + "px";
    event.preventDefault();
  });
</script>`, tip: 'Click on the page once before pressing keys so the browser listens to them.' }
      ],
      quiz: [
        { q: 'Which event happens when a key is pressed?', o: ['keydown', 'mouseover', 'load', 'shout'], a: 0, h: 'The key goes down.', x: 'keydown fires when a key is pressed.' },
        { q: 'To move the rocket right, what do we do to ~x~ ?', o: ['Make it bigger', 'Make it smaller', 'Delete it', 'Make it 0'], a: 0, h: 'More left space pushes it right.', x: 'x = x + 20 moves right.' },
        { q: 'What does ~if (x < 0) { x = 0; }~ do?', o: ['Stops the rocket going off the left side', 'Makes it faster', 'Deletes the rocket', 'Adds score'], a: 0, h: 'Think walls.', x: 'It keeps the rocket inside the box.' }
      ]
    },
    {
      title: 'Timers & Randomness', minutes: 15,
      slides: [
        { e: '⏱️', t: 'setInterval repeats every so often', x: `~setInterval(function, milliseconds)~ runs a function again and again.\n1000 milliseconds = 1 second.\n~clearInterval~ stops it.`, try: `<h1 id="t">5</h1>
<script>
  let time = 5;
  let timer = setInterval(function () {
    time = time - 1;
    document.getElementById("t").innerText = time;
    if (time === 0) {
      clearInterval(timer);
      document.getElementById("t").innerText = "Boom! 💥";
    }
  }, 1000);
</script>` },
        { e: '🎲', t: 'Put the star in a random place', x: `Math.random() gives 0 to 1. Multiply by the room you have, then round down with Math.floor.`, try: `<script>
  console.log(Math.floor(Math.random() * 550));
  console.log(Math.floor(Math.random() * 350));
</script>` },
        { e: '🧩', t: 'Add the star and the clock', x: `Add this code inside your game ~script~ (under the player code, above the closing script tag). It builds the countdown. The function ~gameOver~ comes in the next section, so ignore it for now.`, code: `  var star = document.getElementById("star");
  var starX = 100;
  var starY = 60;

  function moveStar() {
    starX = Math.floor(Math.random() * 550);
    starY = Math.floor(Math.random() * 350);
    star.style.left = starX + "px";
    star.style.top = starY + "px";
  }

  var timeLeft = 30;
  var timeBox = document.getElementById("time");
  var timer = setInterval(function () {
    timeLeft = timeLeft - 1;
    timeBox.innerText = timeLeft;
    if (timeLeft === 0) {
      clearInterval(timer);
      gameOver();
    }
  }, 1000);`, tip: 'The game will show an error at 0 seconds until you write gameOver(). That is OK for now!' }
      ],
      quiz: [
        { q: 'How many milliseconds are in 1 second?', o: ['10', '100', '1000', '1'], a: 2, h: 'Three zeros.', x: '1 second = 1000 milliseconds.' },
        { q: 'What stops a ~setInterval~ ?', o: ['clearInterval', 'stopTime', 'break', 'end'], a: 0, h: 'Clear it.', x: 'clearInterval stops it.' },
        { q: 'What does ~Math.floor(Math.random() * 10)~ give?', o: ['A whole number from 0 to 9', 'Always 10', 'A word', 'A color'], a: 0, h: 'A random whole number, never reaching 10.', x: 'It gives 0 to 9.' }
      ]
    },
    {
      title: 'Catch & Score', minutes: 15,
      slides: [
        { e: '💥', t: 'Did we touch the star?', x: `Two things are close when the distance between them is small.\n~Math.abs(a - b)~ gives the distance between two numbers (always positive).\nIf both the x distance and the y distance are less than 40, we caught the star!` },
        { e: '🏆', t: 'Score and game over', x: `When we catch the star:\n- Add 1 to ~score~\n- Show the score\n- Move the star somewhere new\nWhen time runs out, set ~playing = false~ and show "Game Over".` },
        { e: '🚀', t: 'The full game', x: `Here is the **whole game**. If your code does not work, compare it carefully. Look for missing quotes, brackets and semicolons.`, code: `<script>
  var player = document.getElementById("player");
  var star = document.getElementById("star");
  var scoreBox = document.getElementById("score");
  var timeBox = document.getElementById("time");
  var game = document.getElementById("game");

  var x = 280;
  var y = 340;
  var starX = 100;
  var starY = 60;
  var score = 0;
  var timeLeft = 30;
  var playing = true;

  function moveStar() {
    starX = Math.floor(Math.random() * 550);
    starY = Math.floor(Math.random() * 350);
    star.style.left = starX + "px";
    star.style.top = starY + "px";
  }

  function checkCatch() {
    if (Math.abs(x - starX) < 40 && Math.abs(y - starY) < 40) {
      score = score + 1;
      scoreBox.innerText = score;
      moveStar();
    }
  }

  function gameOver() {
    playing = false;
    game.innerHTML = "<h2>Game Over! You caught " + score + " stars!</h2>";
  }

  document.addEventListener("keydown", function (event) {
    if (playing === false) { return; }

    if (event.key === "ArrowLeft") { x = x - 20; }
    if (event.key === "ArrowRight") { x = x + 20; }
    if (event.key === "ArrowUp") { y = y - 20; }
    if (event.key === "ArrowDown") { y = y + 20; }

    if (x < 0) { x = 0; }
    if (x > 550) { x = 550; }
    if (y < 0) { y = 0; }
    if (y > 350) { y = 350; }

    player.style.left = x + "px";
    player.style.top = y + "px";
    checkCatch();
    event.preventDefault();
  });

  var timer = setInterval(function () {
    timeLeft = timeLeft - 1;
    timeBox.innerText = timeLeft;
    if (timeLeft === 0) {
      clearInterval(timer);
      gameOver();
    }
  }, 1000);
</script>` }
      ],
      quiz: [
        { q: 'What does ~Math.abs(3 - 10)~ give?', o: ['-7', '7', '13', '3'], a: 1, h: 'abs makes it positive.', x: 'The distance is 7.' },
        { q: 'What do we do to the score when a star is caught?', o: ['score = score + 1;', 'score = 0;', 'score = score - 1;', 'alert(score);'], a: 0, h: 'Add one.', x: 'We add 1 to the score.' },
        { q: 'What does ~playing = false~ do in our game?', o: ['Stops the keys from moving the rocket', 'Plays music', 'Adds a star', 'Nothing'], a: 0, h: 'Look at the first line of the keydown function.', x: 'The keydown function returns early when not playing.' }
      ]
    }
  ],
  exercise: {
    title: 'Build & Customize Star Catcher', minutes: 40,
    goal: `Build your game in ~StarCatcher/index.html~, one piece at a time, then **make it yours**. Test after each step!`,
    steps: [
      { t: 'Build the stage. You should see the black box, the rocket and the star.' },
      { t: 'Add the keyboard code. The rocket moves with the arrow keys and stays inside the box.', h: 'Click the page first so it can hear your keys.' },
      { t: 'Add ~moveStar~ and the timer. The time counts down.' },
      { t: 'Add ~checkCatch~ so catching the star adds to the score and moves the star.', h: 'Call checkCatch() at the end of the keydown function.' },
      { t: 'Add ~gameOver~. After 30 seconds the game ends and shows your score.' },
      { t: 'Make it yours: change the 🚀 and ⭐ to other emojis, change the colors, and change the title.' },
      { t: 'Change the time to 20 or 45 seconds.', h: 'Change timeLeft and the number in the HTML.' },
      { t: 'Challenge a family member to beat your score! 🏆' }
    ],
    challenge: 'Add a bomb 💣 that moves to a random place too. If you touch it, the score goes down by 1. Hint: copy ~star~, ~moveStar~ and ~checkCatch~ and change them.',
    solution: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Star Catcher</title>
  <style>
    body { background-color: midnightblue; color: white; text-align: center; font-family: Arial; }
    #game { position: relative; width: 600px; height: 400px; margin: 0 auto; background-color: black; border: 4px solid gold; overflow: hidden; }
    #player { position: absolute; left: 280px; top: 340px; font-size: 40px; }
    #star { position: absolute; left: 100px; top: 60px; font-size: 32px; }
  </style>
</head>
<body>
  <h1>Star Catcher</h1>
  <h2>Score: <span id="score">0</span> | Time: <span id="time">30</span></h2>
  <div id="game">
    <div id="player">🚀</div>
    <div id="star">⭐</div>
  </div>

  <script>
    var player = document.getElementById("player");
    var star = document.getElementById("star");
    var scoreBox = document.getElementById("score");
    var timeBox = document.getElementById("time");
    var game = document.getElementById("game");

    var x = 280;
    var y = 340;
    var starX = 100;
    var starY = 60;
    var score = 0;
    var timeLeft = 30;
    var playing = true;

    function moveStar() {
      starX = Math.floor(Math.random() * 550);
      starY = Math.floor(Math.random() * 350);
      star.style.left = starX + "px";
      star.style.top = starY + "px";
    }

    function checkCatch() {
      if (Math.abs(x - starX) < 40 && Math.abs(y - starY) < 40) {
        score = score + 1;
        scoreBox.innerText = score;
        moveStar();
      }
    }

    function gameOver() {
      playing = false;
      game.innerHTML = "<h2>Game Over! You caught " + score + " stars!</h2>";
    }

    document.addEventListener("keydown", function (event) {
      if (playing === false) { return; }

      if (event.key === "ArrowLeft") { x = x - 20; }
      if (event.key === "ArrowRight") { x = x + 20; }
      if (event.key === "ArrowUp") { y = y - 20; }
      if (event.key === "ArrowDown") { y = y + 20; }

      if (x < 0) { x = 0; }
      if (x > 550) { x = 550; }
      if (y < 0) { y = 0; }
      if (y > 350) { y = 350; }

      player.style.left = x + "px";
      player.style.top = y + "px";
      checkCatch();
      event.preventDefault();
    });

    var timer = setInterval(function () {
      timeLeft = timeLeft - 1;
      timeBox.innerText = timeLeft;
      if (timeLeft === 0) {
        clearInterval(timer);
        gameOver();
      }
    }, 1000);
  </script>
</body>
</html>`
  }
});
