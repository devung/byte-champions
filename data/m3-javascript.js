// Module 3 - JavaScript: Talk to the Computer
COURSE.modules.push({
  id: 'm3', title: 'JavaScript: Talk to the Computer', emoji: '💬', color: '#f59e0b',
  badge: { e: '📦', n: 'Variable Master' },
  intro: 'Write your first JavaScript: say hello, store things in boxes, and do math.',
  sections: [
    {
      title: 'Say Hello! (alert & console.log)', minutes: 12,
      slides: [
        { e: '⚡', t: 'JavaScript goes in a script tag', x: `HTML makes the page. **JavaScript** makes it act.\nWe put JavaScript inside a ~script~ tag.\nThe computer reads it **top to bottom**, one line at a time.` },
        { e: '📣', t: 'alert() shows a pop-up', x: `~alert("...")~ pops up a message box.\nThe words go inside **quotes** ~" "~. Each instruction ends with ~;~`, try: `<script>
  alert("Hello, coder!");
</script>` },
        { e: '📝', t: 'document.write() writes on the page', x: `~document.write("...")~ writes words on your page.`, try: `<script>
  document.write("I wrote this with JavaScript!");
  document.write("<br>Line two.");
</script>` },
        { e: '🕵️', t: 'console.log() is a secret note', x: `~console.log("...")~ writes to the **Console**, a hidden notebook for coders. Perfect for finding bugs!\nIn your browser press **F12** and click **Console** to see it.`, try: `<script>
  console.log("Hi from the console!");
  console.log("Line 2");
</script>`, tip: 'In the Try-it box above, console messages show in the green box.' },
        { e: '⚠️', t: 'Careful! Typos break code', x: `JavaScript is picky. Capital letters matter!\n- ~alert~ ✅ works\n- ~Alert~ ❌ does not\nAlways match every opening quote and bracket with a closing one.` }
      ],
      quiz: [
        { q: 'Which tag holds JavaScript?', o: ['<js>', '<script>', '<code>', '<style>'], a: 1, h: 'Think of a movie script.', x: 'JavaScript goes in <script>.' },
        { q: 'Which line shows a pop-up message?', o: ['alert("Hi");', 'popup Hi', 'console.show(Hi)', 'say("Hi")'], a: 0, h: 'Starts with the word alert.', x: 'alert("Hi"); pops up a message.' },
        { q: 'What goes around words (text) in JavaScript?', o: ['Quotes " "', 'Stars * *', 'Dashes - -', 'Nothing'], a: 0, h: 'You use them when you talk too!', x: 'Text goes inside quotes.' },
        { q: 'Which one will NOT work?', o: ['alert("Hi");', 'Alert("Hi");', 'alert("Yo");', 'alert("Wow");'], a: 1, h: 'Look at the first letter.', x: 'Capital letters matter. Alert is not alert.' }
      ]
    },
    {
      title: 'Variables: Magic Boxes', minutes: 13,
      slides: [
        { e: '📦', t: 'A variable is a labeled box', x: `A **variable** stores something so you can use it later. Like a box with a name label.\n~let name = "Mia";~ means: make a box called ~name~ and put "Mia" in it.`, try: `<script>
  let name = "Mia";
  alert("Hello " + name);
</script>` },
        { e: '🔄', t: 'Change what is in the box', x: `You can put something new in the box any time.\nUse ~let~ **only the first time**.`, try: `<script>
  let score = 0;
  console.log(score);
  score = 10;
  console.log(score);
  score = score + 5;
  console.log(score);
</script>` },
        { e: '🔤', t: 'Words and numbers', x: `- **Text** (a "string") has quotes: ~"hello"~\n- **Numbers** have no quotes: ~42~\n~"5"~ is a word. ~5~ is a number!`, try: `<script>
  console.log(5 + 5);
  console.log("5" + "5");
</script>` },
        { e: '🏷️', t: 'Good names', x: `- Use a name that explains what is inside: ~playerName~, ~score~\n- No spaces. Start with a letter.\n- Use **camelCase**: ~favoriteColor~ (new word starts with a capital)\n- ~let~ = a box you can change. ~const~ = a box that never changes.` }
      ],
      quiz: [
        { q: 'What does ~let age = 8;~ do?', o: ['Prints 8', 'Makes a box called age holding 8', 'Deletes age', 'Adds 8 to the page'], a: 1, h: 'Think "box with a label".', x: 'It creates a variable called age with 8 in it.' },
        { q: 'After these lines, what is score?', code: 'let score = 3;\nscore = score + 2;', o: ['3', '2', '5', '32'], a: 2, h: '3 + 2', x: 'score was 3. Then 3 + 2 = 5.' },
        { q: 'Which is TEXT (a string)?', o: ['42', '"42"', '4 + 2', 'score'], a: 1, h: 'Text has quotes.', x: 'Quotes make it text.' },
        { q: 'Which is the best variable name for a player\'s points?', o: ['x1', 'thing', 'playerScore', 'my score'], a: 2, h: 'No spaces and a clear meaning.', x: 'playerScore is clear and has no spaces.' }
      ]
    },
    {
      title: 'Math & Words', minutes: 13,
      slides: [
        { e: '➕', t: 'Computers love math', x: `- ~+~ add\n- ~-~ subtract\n- ~*~ multiply (star)\n- ~/~ divide (slash)\nUse ~( )~ to do something first, like in school.`, try: `<script>
  console.log(10 + 5);
  console.log(10 * 3);
  console.log((2 + 3) * 4);
  console.log(20 / 4);
</script>` },
        { e: '🧵', t: 'Joining words', x: `The ~+~ sign also **joins** words together. We call this **concatenation** (a big word for "gluing").`, try: `<script>
  let first = "Super";
  let second = "Coder";
  console.log(first + " " + second);
</script>` },
        { e: '❓', t: 'Ask a question with prompt()', x: `~prompt("question")~ asks the user to type something. Save the answer in a variable!`, try: `<script>
  let name = prompt("What is your name?");
  alert("Nice to meet you, " + name + "!");
</script>` },
        { e: '🔧', t: 'Word tricks', x: `Words have super tools:\n- ~.length~ counts the letters\n- ~.toUpperCase()~ makes it LOUD`, try: `<script>
  let word = "dinosaur";
  console.log(word.length);
  console.log(word.toUpperCase());
</script>` },
        { e: '🔢', t: 'Turning text into a number', x: `~prompt~ always gives you **text**. To do math, wrap it in ~Number( )~.`, try: `<script>
  let age = Number(prompt("How old are you?"));
  alert("Next year you will be " + (age + 1));
</script>` }
      ],
      quiz: [
        { q: 'What does ~console.log(4 * 3)~ show?', o: ['7', '12', '43', '1'], a: 1, h: 'The star means times.', x: '4 times 3 is 12.' },
        { q: 'What does ~"Hi" + " " + "Bob"~ make?', o: ['Hi Bob', 'HiBob', '"Hi" "Bob"', 'Error'], a: 0, h: 'Join the three pieces.', x: 'It glues them: Hi Bob.' },
        { q: 'Which command asks the user to type something?', o: ['alert', 'prompt', 'console.log', 'document.write'], a: 1, h: 'It prompts you to answer.', x: 'prompt asks a question.' },
        { q: 'What is ~"cat".length~?', o: ['1', '2', '3', '"cat"'], a: 2, h: 'Count the letters.', x: 'c-a-t = 3 letters.' }
      ]
    }
  ],
  exercise: {
    title: 'Mad Libs Machine', minutes: 20,
    goal: `Make a silly story machine! Create ~madlibs.html~. It asks for words, then builds a funny story with them.`,
    steps: [
      { t: 'Make ~madlibs.html~ with the page skeleton and a ~script~ tag in the body.' },
      { t: 'Use ~prompt~ to ask for a name, and save it in a variable.', h: 'let name = prompt("Your name?");' },
      { t: 'Ask for an animal, a food and a place. Save each in its own variable.' },
      { t: 'Build a story using ~+~ to join words and variables. Show it with ~alert~.', h: 'alert(name + " rode a " + animal + " to " + place);' },
      { t: 'Also write the story on the page with ~document.write~.' },
      { t: 'Run it 3 times with different words. Laugh a lot!' }
    ],
    challenge: 'Ask for the player\'s age as a Number and tell them how old they will be in 10 years.',
    solution: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Mad Libs</title>
</head>
<body>
  <h1>Mad Libs Machine</h1>
  <script>
    let name = prompt("Your name?");
    let animal = prompt("Give me an animal:");
    let food = prompt("Give me a food:");
    let place = prompt("Give me a place:");

    let story = name + " rode a giant " + animal + " to " + place + " and ate a huge " + food + "!";
    alert(story);
    document.write(story);

    let age = Number(prompt("How old are you?"));
    document.write("<br>In 10 years you will be " + (age + 10) + ".");
  </script>
</body>
</html>`
  }
});
