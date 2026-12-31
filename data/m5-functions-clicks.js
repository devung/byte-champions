// Module 5 - Functions & Clicks: bring pages alive
COURSE.modules.push({
  id: 'm5', title: 'Functions & Clicks', emoji: '⚡', color: '#ec4899',
  badge: { e: '🦸', n: 'Function Hero' },
  intro: 'Make your own commands and make pages react to buttons and clicks.',
  sections: [
    {
      title: 'Functions: Your Own Commands', minutes: 12,
      slides: [
        { e: '🪄', t: 'A function is a spell', x: `A **function** is a group of instructions with a name. Write it **once**, use it **many times**.\nLike teaching your dog the trick "sit".` },
        { e: '📖', t: 'Make and call a function', x: `- ~function~ + a name + ~( )~ + curly braces ~{ }~ **creates** it\n- Writing its name with ~( )~ **calls** (runs) it`, try: `<script>
  function sayHi() {
    alert("Hi there!");
  }

  sayHi();
  sayHi();
</script>` },
        { e: '🎁', t: 'Give it something (parameters)', x: `Put a variable name in the brackets to give the function information.`, try: `<script>
  function greet(name) {
    alert("Hello, " + name + "!");
  }

  greet("Mom");
  greet("Dad");
</script>` },
        { e: '↩️', t: 'Get an answer back (return)', x: `~return~ sends an answer back.`, try: `<script>
  function double(n) {
    return n * 2;
  }

  console.log(double(5));
  console.log(double(21));
</script>` }
      ],
      quiz: [
        { q: 'What is a function?', o: ['A named group of instructions', 'A picture', 'A bug', 'A color'], a: 0, h: 'Like teaching a trick.', x: 'A function is a named group of instructions.' },
        { q: 'How do you RUN a function called ~jump~ ?', o: ['jump', 'jump()', 'run jump', 'function jump'], a: 1, h: 'Name plus brackets.', x: 'jump() calls it.' },
        { q: 'What does this show?', code: 'function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));', o: ['23', '5', 'add', 'nothing'], a: 1, h: '2 + 3', x: 'It returns 2 + 3 = 5.' }
      ]
    },
    {
      title: 'Buttons & Clicks', minutes: 14,
      slides: [
        { e: '🔘', t: 'Make a button', x: `The ~button~ tag makes a button. ~onclick~ tells it which function to run when clicked.`, try: `<button onclick="sayHi()">Click me!</button>
<script>
  function sayHi() {
    alert("You clicked me!");
  }
</script>` },
        { e: '🆔', t: 'Give things an id', x: `An ~id~ is a name tag for one thing on the page. JavaScript can find it with ~document.getElementById("name")~.`, code: `<p id="message">Hello</p>` },
        { e: '✏️', t: 'Change the page', x: `Use ~.innerText~ to change the words inside something.`, try: `<h1 id="title">Click the button</h1>
<button onclick="change()">Change it!</button>
<script>
  function change() {
    document.getElementById("title").innerText = "You did it! 🎉";
  }
</script>` },
        { e: '🔢', t: 'A click counter', x: `Combine a variable, a function, and a button. This is how every game scoreboard works!`, try: `<h1 id="num">0</h1>
<button onclick="add()">+1</button>
<script>
  let count = 0;
  function add() {
    count = count + 1;
    document.getElementById("num").innerText = count;
  }
</script>` }
      ],
      quiz: [
        { q: 'Which attribute runs a function when a button is clicked?', o: ['onclick', 'onrun', 'press', 'go'], a: 0, h: 'on + click', x: 'onclick runs your function.' },
        { q: 'What finds a thing on the page by its name tag?', o: ['document.getElementById("...")', 'find.id()', 'search()', 'page.look()'], a: 0, h: 'Get element by id.', x: 'getElementById finds it.' },
        { q: 'Which line changes the words of the element?', o: ['x.innerText = "Hi";', 'x.text("Hi");', 'x = Hi', 'change x Hi'], a: 0, h: 'Look for innerText.', x: 'innerText sets the words.' },
        { q: 'In the click counter, what makes the number go up?', o: ['count = count + 1;', 'count = 0;', 'alert(count);', 'count ==== 1'], a: 0, h: 'Add one to count.', x: 'count = count + 1 adds one each click.' }
      ]
    },
    {
      title: 'Change How Things Look', minutes: 13,
      slides: [
        { e: '🎨', t: 'Change style with JavaScript', x: `Use ~.style~ to change CSS from JavaScript.\n- ~style.color~\n- ~style.backgroundColor~ (no dash, capital C)\n- ~style.fontSize~`, try: `<h1 id="t">Colorful</h1>
<button onclick="paint()">Paint it</button>
<script>
  function paint() {
    document.getElementById("t").style.color = "hotpink";
    document.getElementById("t").style.fontSize = "60px";
  }
</script>` },
        { e: '🌈', t: 'Random colors', x: `Mix lists and random from Module 4 to get a surprise each click!`, try: `<button onclick="randomColor()">Surprise me!</button>
<script>
  let colors = ["red", "gold", "lightgreen", "skyblue", "violet"];
  function randomColor() {
    let n = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[n];
  }
</script>` },
        { e: '⌨️', t: 'Read what the user types', x: `~input~ makes a text box. Its ~.value~ is what the user typed.`, try: `<input id="box" placeholder="Your name">
<button onclick="hello()">Greet</button>
<p id="out"></p>
<script>
  function hello() {
    let name = document.getElementById("box").value;
    document.getElementById("out").innerText = "Hello, " + name + "!";
  }
</script>` },
        { e: '🙈', t: 'Hide and show', x: `~style.display = "none"~ hides something. ~style.display = "block"~ shows it again.`, try: `<p id="secret">🎁 Surprise!</p>
<button onclick="hide()">Hide</button>
<button onclick="show()">Show</button>
<script>
  function hide() { document.getElementById("secret").style.display = "none"; }
  function show() { document.getElementById("secret").style.display = "block"; }
</script>` }
      ],
      quiz: [
        { q: 'How do you set the background color in JavaScript?', o: ['style.backgroundColor', 'style.background-color', 'style.bgcolor', 'color.background'], a: 0, h: 'No dash. Capital C.', x: 'JS drops the dash and uses a capital: backgroundColor.' },
        { q: 'What gets the words a user typed into an input?', o: ['.value', '.text', '.typed', '.words'], a: 0, h: 'The value of the box.', x: '.value has what the user typed.' },
        { q: 'How do you hide an element?', o: ['style.display = "none";', 'style.hide();', 'delete it', 'style.gone = true;'], a: 0, h: 'display none.', x: 'display = "none" hides it.' }
      ]
    }
  ],
  exercise: {
    title: 'Magic Button Page', minutes: 25,
    goal: `Make a page called ~magic.html~ with 3 magic things on it.`,
    steps: [
      { t: 'Create ~magic.html~ with an ~h1~ that has an ~id~ and a button that changes its words.', h: 'Look at "Change the page".' },
      { t: 'Add a **click counter**: a number on the page and a "+1" button.' },
      { t: 'Add a **color changer** button that gives the page a random background color from a list.' },
      { t: 'Add an ~input~ and a button that says hello to the name you typed.' },
      { t: 'Add a **Hide / Show** button for a secret message.' },
      { t: 'Use CSS to make your page pretty (fonts, colors, centered text).' }
    ],
    challenge: 'Make the counter turn the number green when it gets higher than 10. Use ~if~!',
    solution: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Magic Page</title>
  <style>
    body { font-family: Arial; text-align: center; }
    button { font-size: 20px; margin: 6px; }
  </style>
</head>
<body>
  <h1 id="title">Click the magic button</h1>
  <button onclick="change()">Change title</button>

  <h2 id="num">0</h2>
  <button onclick="add()">+1</button>

  <br>
  <button onclick="randomColor()">Random color</button>

  <p><input id="box" placeholder="Your name">
  <button onclick="hello()">Greet</button></p>
  <p id="out"></p>

  <p id="secret">🎁 This is a secret!</p>
  <button onclick="hideIt()">Hide</button>
  <button onclick="showIt()">Show</button>

  <script>
    let count = 0;
    let colors = ["pink", "gold", "lightgreen", "skyblue", "violet"];

    function change() { document.getElementById("title").innerText = "Magic! ✨"; }

    function add() {
      count = count + 1;
      document.getElementById("num").innerText = count;
      if (count > 10) { document.getElementById("num").style.color = "green"; }
    }

    function randomColor() {
      let n = Math.floor(Math.random() * colors.length);
      document.body.style.backgroundColor = colors[n];
    }

    function hello() {
      let name = document.getElementById("box").value;
      document.getElementById("out").innerText = "Hello, " + name + "!";
    }

    function hideIt() { document.getElementById("secret").style.display = "none"; }
    function showIt() { document.getElementById("secret").style.display = "block"; }
  </script>
</body>
</html>`
  }
});
