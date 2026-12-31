// Module 1 - Welcome, Coder!
// Text markup: ~code~ = code word, **bold**, lines starting with "- " = bullets
COURSE.modules.push({
  id: 'm1', title: 'Welcome, Coder!', emoji: '🚀', color: '#7c4dff',
  badge: { e: '🚀', n: 'Launch Pad' },
  intro: 'Learn what coding is and set up your coding workshop.',
  sections: [
    {
      title: 'What is Coding?', minutes: 12,
      slides: [
        { e: '🤖', t: 'Computers are super fast... but not smart!', x: `A computer can do millions of things every second.\nBut it has **no brain of its own**. It only does exactly what it is told.\nWho tells it? **YOU** will, by coding!` },
        { e: '📝', t: 'Code = Instructions', x: `Code is a list of instructions for the computer. Just like a recipe!\n- Get a bowl\n- Add flour\n- Add water\n- Mix\nA computer follows the steps **in order**, one by one.`, tip: 'If you give the steps in the wrong order, the result is wrong. A cake before the oven = a mess!' },
        { e: '🐛', t: 'Bugs and Debugging', x: `Sometimes your code does something you did not plan. That is a **bug** 🐛.\nFixing a bug is called **debugging**.\nEven grown-up coders make bugs all day. It is totally normal!`, tip: 'Bugs are not failures. Finding them makes you a better coder.' },
        { e: '🦸', t: 'Our 3 Superpowers', x: `We will learn three coding languages:\n- **HTML** 🧱 builds what is on the page (words, pictures)\n- **CSS** 🎨 makes it pretty (colors, sizes)\n- **JavaScript** ⚡ makes it DO things (buttons, games)\nThink of a house: HTML is the walls, CSS is the paint, JavaScript is the electricity!` },
        { e: '🏆', t: 'Your Quest', x: `At the end of this course YOU will have built:\n- 🌐 your **own website**\n- 🎮 your **own game**\nEarn XP ⚡, stars ⭐ and badges 🏅 along the way. Let's go!` }
      ],
      quiz: [
        { q: 'What is code?', o: ['A secret message', 'A list of instructions for a computer', 'A kind of game', 'A computer part'], a: 1, h: 'Think about a recipe.', x: 'Code is instructions the computer follows in order.' },
        { q: 'A mistake in your code is called a...', o: ['Bug', 'Cake', 'Mouse', 'Key'], a: 0, h: 'It has six legs 🐛', x: 'Fixing bugs is called debugging.' },
        { q: 'Which language makes a page DO things like a game?', o: ['HTML', 'CSS', 'JavaScript', 'Cooking'], a: 2, h: 'It is the electricity of the house.', x: 'JavaScript adds action!' },
        { q: 'Which language adds colors and style?', o: ['CSS', 'HTML', 'Bug', 'Word'], a: 0, h: 'It is the paint.', x: 'CSS is the paint for your page.' }
      ]
    },
    {
      title: 'Meet VS Code', minutes: 12,
      slides: [
        { e: '📓', t: 'VS Code is your coding notebook', x: `**VS Code** is the program where you write code.\nIt colors your words to help you read them. It is like a super notebook! 🖊️` },
        { e: '📁', t: 'Make a Folder', x: `Every coder keeps their work in a folder.\n- Make a new folder on the Desktop called **MyCoding**\n- Open VS Code\n- Click **File → Open Folder** and choose MyCoding\nClick "Yes, I trust the authors" if it asks.` },
        { e: '📄', t: 'Make a File', x: `- In the left panel (the Explorer) click the **New File** icon 📄\n- Type the name ~hello.html~ and press Enter\nThe ending ~.html~ tells the computer it is a web page.`, tip: 'No spaces in file names! Use small letters, like ~my-page.html~.' },
        { e: '⌨️', t: 'Your first page', x: `Type this into your file (or press the Copy button and paste with Ctrl+V).\nThen **save** with **Ctrl + S**. Always save after changing something!`, code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>I am a coder now.</p>
</body>
</html>` },
        { e: '👀', t: 'See your page', x: `- Find your file in the folder in File Explorer\n- **Double-click** it. It opens in your web browser!\n- Changed something? Save in VS Code (Ctrl + S), then press **F5** in the browser to refresh.`, tip: 'Keep VS Code and your browser side by side. Type, save, refresh. Repeat!' },
        { e: '🧪', t: 'Try a mini web page here', x: `You can also play right here in the course. Change the words and press Run!`, try: `<h1>Hello, World!</h1>
<p>Change me!</p>` }
      ],
      quiz: [
        { q: 'What is VS Code used for?', o: ['Watching videos', 'Writing code', 'Drawing only', 'Playing games'], a: 1, h: 'It is your coding notebook.', x: 'VS Code is where we write code.' },
        { q: 'Which ending makes a web page file?', o: ['.pic', '.txt', '.html', '.mp3'], a: 2, h: 'We called our file hello.____', x: 'Web pages end in .html' },
        { q: 'What do you press to SAVE your file?', o: ['Ctrl + S', 'Ctrl + Z', 'F5', 'Esc'], a: 0, h: 'S is for Save.', x: 'Ctrl + S saves. Do it often!' },
        { q: 'You saved your file but the browser looks the same. What do you do?', o: ['Cry', 'Press F5 to refresh', 'Turn off the computer', 'Delete the file'], a: 1, h: 'The browser needs to load it again.', x: 'F5 refreshes the page.' }
      ]
    }
  ],
  exercise: {
    title: 'My First Page', minutes: 15,
    goal: `Set up your workshop and make a page that says hello with **your name**.`,
    steps: [
      { t: 'Make a folder called ~MyCoding~ and open it in VS Code.', h: 'File → Open Folder.' },
      { t: 'Make a new file called ~hello.html~.', h: 'Click the New File icon in the Explorer.' },
      { t: 'Type (or copy) the first page code and save it.', h: 'Go back to the "Your first page" slide to copy it.' },
      { t: 'Change the ~h1~ so it says Hello and **your name**. Save.', h: 'Change only the words between <h1> and </h1>.' },
      { t: 'Open the file in your browser and see your page!', h: 'Double-click the file in File Explorer.' },
      { t: 'Change the ~p~ line to say your favorite food. Save, then press F5 in the browser.', h: 'Save first, then refresh.' }
    ],
    challenge: 'Add a second ~p~ line that says your age and your favorite animal.',
    solution: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>Hello, I am Sam!</h1>
  <p>My favorite food is pizza.</p>
  <p>I am 8 and I love dolphins.</p>
</body>
</html>`
  }
});
