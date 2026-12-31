// Module 6 - Project 1: My Website
COURSE.modules.push({
  id: 'm6', title: 'Project 1: My Website', emoji: '🏆', color: '#8b5cf6',
  badge: { e: '🌐', n: 'Web Designer' },
  intro: 'Put it all together and build a real website about something YOU love.',
  sections: [
    {
      title: 'Plan Your Website', minutes: 10,
      slides: [
        { e: '💡', t: 'Pick a topic', x: `Every great website starts with an idea. Pick something you love and know a lot about:\n- 🐹 my pet\n- 🎮 my favorite game\n- 🦖 dinosaurs or space\n- ⚽ my favorite sport or team\n- 🍕 my favorite foods` },
        { e: '✏️', t: 'Sketch it on paper', x: `Before coding, draw your page on paper. Boxes are fine!\nYour site needs:\n- A **title** at the top\n- An **About** part with words\n- A **Photos** part with 1 or more pictures\n- A **Fun** part with a list and a button\n- A **footer** with your name` },
        { e: '🧩', t: 'Collect your pieces', x: `Make a new folder called **MyWebsite**. Put your pictures in it. Use small names like ~pet.jpg~.\nWrite your words on paper first. 3 or 4 sentences are enough!` }
      ],
      quiz: [
        { q: 'Why do we sketch before coding?', o: ['To plan what goes where', 'Because the computer needs paper', 'To make bugs', 'No reason'], a: 0, h: 'Plans save time.', x: 'A plan makes building faster and easier.' },
        { q: 'Where should your pictures be saved?', o: ['In the same folder as your page', 'Anywhere', 'In the trash', 'On the moon'], a: 0, h: 'The img tag looks in the same folder.', x: 'Keep pictures in your website folder.' },
        { q: 'Which is a good picture file name?', o: ['My Cute Pet!!.jpg', 'pet.jpg', 'pic pic pic.jpg', '😀.jpg'], a: 1, h: 'Short, small letters, no spaces.', x: 'pet.jpg is simple and safe.' }
      ]
    },
    {
      title: 'Build the Page', minutes: 20,
      slides: [
        { e: '🏗️', t: 'Building blocks', x: `HTML has tags to organize a page:\n- ~header~ top part\n- ~nav~ links to move around\n- ~section~ a part of the page\n- ~footer~ bottom part\nThey look alike, but they give your page a **clear shape**.` },
        { e: '↔️', t: 'Padding and margin', x: `- ~padding~ = space **inside** a box\n- ~margin~ = space **outside** a box\nUse ~max-width~ to keep text from stretching too wide.` },
        { e: '🧭', t: 'Links inside your page', x: `Give a section an ~id~. Then a link with ~href="#id"~ jumps there!`, code: `<a href="#about">About</a>
...
<section id="about"> ... </section>` },
        { e: '📄', t: 'Starter template', x: `Make ~index.html~ in your MyWebsite folder. Copy this, then **change the words** to your topic. Keep going: add pictures, more sections, more colors!`, code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>All About My Hamster</title>
  <style>
    body { font-family: Arial; background-color: lightyellow; margin: 0; }
    header { background-color: purple; color: white; text-align: center; padding: 20px; }
    nav a { color: yellow; margin: 0 10px; }
    section { padding: 20px; max-width: 700px; margin: 0 auto; }
    img { border: 5px solid purple; border-radius: 10px; }
    footer { background-color: purple; color: white; text-align: center; padding: 10px; }
  </style>
</head>
<body>
  <header>
    <h1>All About My Hamster</h1>
    <nav>
      <a href="#about">About</a>
      <a href="#photos">Photos</a>
      <a href="#fun">Fun</a>
    </nav>
  </header>

  <section id="about">
    <h2>About</h2>
    <p>My hamster is called Nibbles. He loves sunflower seeds.</p>
  </section>

  <section id="photos">
    <h2>Photos</h2>
    <img src="hamster.jpg" alt="My hamster" width="300">
  </section>

  <section id="fun">
    <h2>Fun things</h2>
    <ul>
      <li>He runs on his wheel</li>
      <li>He stuffs his cheeks</li>
    </ul>
  </section>

  <footer>
    <p>Made by Sam</p>
  </footer>
</body>
</html>` }
      ],
      quiz: [
        { q: 'Which gives space INSIDE a box?', o: ['padding', 'margin', 'border', 'color'], a: 0, h: 'Like padding in a coat.', x: 'padding is space inside.' },
        { q: 'How do you make a link jump to a part with ~id="fun"~ ?', o: ['href="#fun"', 'href="fun"', 'go="fun"', 'href=".fun"'], a: 0, h: 'Use the # sign.', x: 'href="#fun" jumps to id="fun".' },
        { q: 'Which tag goes at the bottom of the page?', o: ['header', 'footer', 'nav', 'title'], a: 1, h: 'Like your foot.', x: 'footer is the bottom part.' }
      ]
    },
    {
      title: 'Add a Superpower', minutes: 15,
      slides: [
        { e: '🦸', t: 'Make it interactive', x: `A good website DOES something! Pick one superpower to add:\n- 🎲 a **fun fact** button\n- 🌈 a **color theme** button\n- 👋 a **greeting** box that asks the visitor's name\n- 🙈 a **hide/show** secret` },
        { e: '🎲', t: 'Fun fact generator', x: `Put this in a section of your page. Change the facts to be about YOUR topic!`, code: `<button onclick="newFact()">Tell me a fun fact!</button>
<p id="fact">Click the button!</p>
<script>
  let facts = [
    "Hamsters can run 5 miles in one night.",
    "Hamster teeth never stop growing.",
    "Hamsters carry food in their cheeks."
  ];
  function newFact() {
    let n = Math.floor(Math.random() * facts.length);
    document.getElementById("fact").innerText = facts[n];
  }
</script>` },
        { e: '🌗', t: 'Color theme button', x: `Or add a button that changes the whole page.`, try: `<button onclick="dark()">Dark mode</button>
<button onclick="light()">Light mode</button>
<script>
  function dark() {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
  }
  function light() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
  }
</script>` }
      ],
      quiz: [
        { q: 'What makes a website interactive?', o: ['Buttons and JavaScript', 'More colors only', 'A longer title', 'Nothing'], a: 0, h: 'Think about what JavaScript does.', x: 'JavaScript makes pages react.' },
        { q: 'In the fun fact code, what holds all the facts?', o: ['An array (list)', 'A picture', 'A loop', 'A link'], a: 0, h: 'Square brackets [ ].', x: 'facts is an array.' },
        { q: 'What picks a random fact?', o: ['Math.random()', 'alert()', 'push()', 'return'], a: 0, h: 'Random!', x: 'Math.random() picks a surprise number.' }
      ]
    },
    {
      title: 'Polish & Show Off', minutes: 10,
      slides: [
        { e: '🔍', t: 'Test like a detective', x: `Click on EVERYTHING:\n- Does every link work?\n- Does every picture show?\n- Does your button do its job?\n- Are there typos?\nIf something is broken, look at the Console (F12) for red messages.` },
        { e: '🧹', t: 'Keep it tidy', x: `- Press **Tab** to indent lines inside tags\n- Use comments like ~<!-- About part -->~ to label parts\n- Press **Ctrl + Z** to undo a mistake\n- Save often with **Ctrl + S**` },
        { e: '🎤', t: 'Show your family!', x: `Every coder shows their work. Open your website and show someone. Tell them:\n- What it is about\n- What was the hardest part\n- What you are proudest of` }
      ],
      quiz: [
        { q: 'Where do you look for red error messages?', o: ['The Console (F12)', 'The fridge', 'The title', 'The footer'], a: 0, h: 'The coder\'s secret notebook.', x: 'The Console shows errors.' },
        { q: 'What does Ctrl + Z do?', o: ['Saves', 'Undoes your last change', 'Closes the file', 'Prints'], a: 1, h: 'Oops button!', x: 'Ctrl + Z undoes.' },
        { q: 'Why should you test your page?', o: ['To find and fix bugs', 'To make it slower', 'To delete it', 'You should not'], a: 0, h: 'Debugging!', x: 'Testing finds bugs.' }
      ]
    }
  ],
  exercise: {
    title: 'Launch My Website', minutes: 40,
    goal: `Build your website in ~MyWebsite/index.html~. You can do this over 2 days. Tick each step when it works!`,
    steps: [
      { t: 'Make the folder ~MyWebsite~ and ~index.html~ using the starter template.' },
      { t: 'Change the title, heading and words so it is about **your topic**.' },
      { t: 'Add at least **2 pictures** that show up.', h: 'Check the file name and that the picture is in the same folder.' },
      { t: 'Add a ~ul~ or ~ol~ list with at least 3 items.' },
      { t: 'Add a link to a site you like and a nav menu that jumps to your sections.' },
      { t: 'Use CSS to choose your own colors and fonts.' },
      { t: 'Add a button with JavaScript (fun facts, dark mode, or your own idea) and test it.' },
      { t: 'Test everything and fix bugs.' },
      { t: 'Show your website to your family. 🎤' }
    ],
    challenge: 'Add a second page (like ~games.html~) and link between the pages with ~href~.',
    solution: `<!-- Use the "Starter template" slide plus the Fun fact generator. -->
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>All About My Hamster</title>
  <style>
    body { font-family: Arial; background-color: lightyellow; margin: 0; }
    header { background-color: purple; color: white; text-align: center; padding: 20px; }
    section { padding: 20px; max-width: 700px; margin: 0 auto; }
  </style>
</head>
<body>
  <header><h1>All About My Hamster</h1></header>
  <section>
    <h2>Fun fact</h2>
    <button onclick="newFact()">Tell me a fun fact!</button>
    <p id="fact">Click the button!</p>
  </section>
  <script>
    let facts = ["Hamsters carry food in their cheeks.", "Hamster teeth never stop growing."];
    function newFact() {
      let n = Math.floor(Math.random() * facts.length);
      document.getElementById("fact").innerText = facts[n];
    }
  </script>
</body>
</html>`
  }
});
