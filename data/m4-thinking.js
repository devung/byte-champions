// Module 4 - Think Like a Computer: decisions, loops, lists
COURSE.modules.push({
  id: 'm4', title: 'Think Like a Computer', emoji: '🧠', color: '#10b981',
  badge: { e: '🔁', n: 'Loop Legend' },
  intro: 'Make choices with if/else, repeat things with loops, and keep lists.',
  sections: [
    {
      title: 'If / Else: Making Choices', minutes: 13,
      slides: [
        { e: '🚦', t: 'Computers can choose', x: `Like a traffic light: **IF** it is green, go. **ELSE**, stop.\nIn code we use ~if~ and ~else~.`, try: `<script>
  let light = "green";
  if (light === "green") {
    console.log("Go!");
  } else {
    console.log("Stop!");
  }
</script>` },
        { e: '⚖️', t: 'Comparing things', x: `- ~===~ is equal to (three equals!)\n- ~!==~ is NOT equal to\n- ~>~ bigger than, ~<~ smaller than\n- ~>=~ bigger or equal, ~<=~ smaller or equal\nOne ~=~ **puts** something in a box. Three ~===~ **asks** a question.`, tip: 'Mixing up = and === is a very common bug. Even pros do it!' },
        { e: '🎂', t: 'Many choices with else if', x: `Add as many ~else if~ as you like. The computer picks the first one that is true.`, try: `<script>
  let age = Number(prompt("How old are you?"));
  if (age < 5) {
    alert("You are a little one!");
  } else if (age < 11) {
    alert("You are a kid!");
  } else {
    alert("You are a big kid!");
  }
</script>` },
        { e: '🔑', t: 'Secret password', x: `Let's use it for real. Can you change the password and the messages?`, try: `<script>
  let guess = prompt("What is the secret word?");
  if (guess === "pizza") {
    alert("Correct! Come in!");
  } else {
    alert("Wrong word. Try again!");
  }
</script>` }
      ],
      quiz: [
        { q: 'Which symbol asks "are these equal?"', o: ['=', '===', '=>', '=='], a: 1, h: 'We use three.', x: '=== compares. A single = stores.' },
        { q: 'What does this show?', code: 'let n = 7;\nif (n > 10) {\n  console.log("big");\n} else {\n  console.log("small");\n}', o: ['big', 'small', 'nothing', 'error'], a: 1, h: 'Is 7 bigger than 10?', x: '7 is not bigger than 10, so else runs: small.' },
        { q: 'Which word covers "if it is not true, do this"?', o: ['then', 'else', 'but', 'stop'], a: 1, h: 'It is the other choice.', x: 'else runs when the if is false.' }
      ]
    },
    {
      title: 'Loops: Do It Again!', minutes: 12,
      slides: [
        { e: '🔁', t: 'Why loops?', x: `Imagine writing ~console.log("Hi")~ 100 times. Boring! A **loop** repeats code for you.` },
        { e: '🔂', t: 'The for loop', x: `A for loop has 3 parts in the brackets:\n- **Start**: ~let i = 0~\n- **Keep going while**: ~i < 5~\n- **Step**: ~i = i + 1~ (add one each time)\nThe code in curly braces runs again and again.`, try: `<script>
  for (let i = 0; i < 5; i = i + 1) {
    console.log("Round " + i);
  }
</script>` },
        { e: '🧮', t: 'Count and add', x: `Loops are great for counting. Try adding 1 + 2 + 3 + ... + 10!`, try: `<script>
  let total = 0;
  for (let i = 1; i <= 10; i = i + 1) {
    total = total + i;
  }
  console.log("Total: " + total);
</script>` },
        { e: '⭐', t: 'Draw with loops', x: `Loops can draw pictures. Change the number!`, try: `<script>
  for (let i = 0; i < 8; i = i + 1) {
    document.write("⭐ ");
  }
</script>` },
        { e: '🛑', t: 'Stopping early with break', x: `~break~ jumps out of the loop right away.`, try: `<script>
  for (let i = 1; i <= 10; i = i + 1) {
    console.log(i);
    if (i === 3) { break; }
  }
</script>` }
      ],
      quiz: [
        { q: 'How many times does this loop run?', code: 'for (let i = 0; i < 3; i = i + 1) {\n  console.log("Hi");\n}', o: ['1', '2', '3', '4'], a: 2, h: 'i is 0, 1, 2.', x: 'i = 0, 1, 2 so it runs 3 times.' },
        { q: 'What is a loop for?', o: ['Repeating code', 'Making colors', 'Saving files', 'Deleting bugs'], a: 0, h: 'Do it again!', x: 'Loops repeat code.' },
        { q: 'Which word stops a loop early?', o: ['stop', 'quit', 'break', 'end'], a: 2, h: 'Like breaking out of jail.', x: 'break exits the loop.' },
        { q: 'What does this make?', code: 'let t = 0;\nfor (let i = 1; i <= 3; i = i + 1) {\n  t = t + i;\n}', o: ['t is 3', 't is 6', 't is 0', 't is 9'], a: 1, h: '1 + 2 + 3', x: '1 + 2 + 3 = 6.' }
      ]
    },
    {
      title: 'Lists (Arrays)', minutes: 13,
      slides: [
        { e: '🎒', t: 'A list holds many things', x: `A variable holds one thing. An **array** (a list) holds many!\nUse square brackets ~[ ]~ and commas.`, try: `<script>
  let pets = ["cat", "dog", "fish"];
  console.log(pets);
  console.log(pets.length);
</script>` },
        { e: '🔢', t: 'Counting starts at 0!', x: `Computers start counting at **0**, not 1!\n- ~pets[0]~ is the first item\n- ~pets[1]~ is the second`, try: `<script>
  let pets = ["cat", "dog", "fish"];
  console.log(pets[0]);
  console.log(pets[2]);
</script>` },
        { e: '➕', t: 'Add to a list', x: `~push~ adds a new item to the end.`, try: `<script>
  let snacks = ["apple", "cookie"];
  snacks.push("popcorn");
  console.log(snacks);
</script>` },
        { e: '🔁', t: 'Loop over a list', x: `Loops and lists are best friends.`, try: `<script>
  let colors = ["red", "green", "blue"];
  for (let i = 0; i < colors.length; i = i + 1) {
    console.log("I like " + colors[i]);
  }
</script>` },
        { e: '🎲', t: 'Pick a random item', x: `~Math.random()~ gives a number between 0 and 1. Multiply, round down with ~Math.floor~, and use it as the spot in the list!`, try: `<script>
  let jokes = ["Why did the chicken cross the road?", "Knock knock!", "What do you call a sleeping dino? A dino-snore!"];
  let n = Math.floor(Math.random() * jokes.length);
  alert(jokes[n]);
</script>` }
      ],
      quiz: [
        { q: 'What is ~colors[0]~ ?', code: 'let colors = ["red", "green", "blue"];', o: ['red', 'green', 'blue', 'error'], a: 0, h: 'We start counting at 0.', x: 'Index 0 is the first item: red.' },
        { q: 'What is ~colors.length~ ?', code: 'let colors = ["red", "green", "blue"];', o: ['2', '3', '4', '0'], a: 1, h: 'How many items?', x: 'There are 3 items.' },
        { q: 'Which command adds an item to the end of a list?', o: ['add()', 'push()', 'put()', 'plus()'], a: 1, h: 'You push it onto the pile.', x: 'push adds to the end.' },
        { q: 'Why do we use ~Math.random()~?', o: ['To pick surprising numbers', 'To print text', 'To save a file', 'To make colors'], a: 0, h: 'It gives a random number.', x: 'Math.random() makes random numbers.' }
      ]
    }
  ],
  exercise: {
    title: 'Guess the Number Game', minutes: 25,
    goal: `Make a number guessing game in ~guess.html~! The computer thinks of a number from 1 to 10. You get 3 tries.`,
    steps: [
      { t: 'Create ~guess.html~ with a script tag. Make a variable ~secret~ with a random number from 1 to 10.', h: 'let secret = Math.floor(Math.random() * 10) + 1;' },
      { t: 'Use ~prompt~ and ~Number~ to ask for one guess.' },
      { t: 'Use ~if / else if / else~ to say "Too high", "Too low" or "You win!".', h: 'Compare guess with secret using >, < and ===.' },
      { t: 'Put it in a ~for~ loop so the player gets 3 tries.', h: 'for (let tries = 1; tries <= 3; tries = tries + 1) { ... }' },
      { t: 'Use ~break~ so the loop stops when the player wins.' },
      { t: 'After the loop, show the secret number with ~alert~.' }
    ],
    challenge: 'Fortune teller! Make an array of 5 fun fortunes and show a random one when the page opens.',
    solution: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Guess the Number</title>
</head>
<body>
  <h1>Guess my number (1 to 10)</h1>
  <script>
    let secret = Math.floor(Math.random() * 10) + 1;

    for (let tries = 1; tries <= 3; tries = tries + 1) {
      let guess = Number(prompt("Try " + tries + " of 3: your guess?"));
      if (guess === secret) {
        alert("You win! 🎉");
        break;
      } else if (guess > secret) {
        alert("Too high!");
      } else {
        alert("Too low!");
      }
    }
    alert("The secret number was " + secret);
  </script>
</body>
</html>`
  }
});
