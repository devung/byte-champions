// Module 2 - HTML & CSS: Build a Web Page
COURSE.modules.push({
  id: 'm2', title: 'HTML & CSS: Build a Web Page', emoji: '🌐', color: '#00a0d6',
  badge: { e: '🧱', n: 'Page Builder' },
  intro: 'Use tags to build a page, then make it beautiful with colors.',
  sections: [
    {
      title: 'Tags, Headings & Paragraphs', minutes: 12,
      slides: [
        { e: '🏷️', t: 'HTML uses tags', x: `A **tag** is a label that tells the browser what something is.\nTags use angle brackets: ~<p>~\nMost tags come in a pair: an **opening** tag and a **closing** tag with a slash ~/~.`, code: `<p>This is a paragraph.</p>` , tip: 'Opening tag: <p>   Closing tag: </p>   Always close what you open!' },
        { e: '🔠', t: 'Headings', x: `Headings are titles. ~h1~ is the biggest. ~h6~ is the smallest.`, try: `<h1>Big title</h1>
<h2>Smaller title</h2>
<h3>Even smaller</h3>
<p>A normal paragraph.</p>` },
        { e: '🏠', t: 'The shape of a page', x: `Every page has the same skeleton:\n- ~html~ holds everything\n- ~head~ holds the **title** shown on the browser tab\n- ~body~ holds everything you can **see**` },
        { e: '📦', t: 'Tags inside tags', x: `Tags can sit inside other tags. Like toys in a box! Put the inner tag **fully** inside.\n- ~<b>~ makes **bold** words\n- ~<i>~ makes italic words\n- ~<br>~ starts a new line (it has no closing tag)`, try: `<p>I love <b>pizza</b> and <i>ice cream</i>!<br>Yum yum!</p>` },
        { e: '💬', t: 'Comments', x: `A comment is a note to yourself. The computer ignores it.`, code: `<!-- This is my note. Nobody sees it on the page. -->` }
      ],
      quiz: [
        { q: 'What does the closing tag for ~<p>~ look like?', o: ['<p>', '</p>', '<end>', '/p'], a: 1, h: 'It has a slash.', x: 'The closing tag has a slash: </p>' },
        { q: 'Which tag makes the BIGGEST heading?', o: ['h6', 'h3', 'h1', 'p'], a: 2, h: 'Number one is the biggest.', x: 'h1 is the biggest heading.' },
        { q: 'Where do you put things you want to SEE on the page?', o: ['In the head', 'In the body', 'In the title', 'Nowhere'], a: 1, h: 'Your body is what people see.', x: 'The body holds what we see.' },
        { q: 'Which tag makes words bold?', o: ['<b>', '<h1>', '<br>', '<i>'], a: 0, h: 'b for bold.', x: '<b> makes bold text.' }
      ]
    },
    {
      title: 'Pictures, Links & Lists', minutes: 13,
      slides: [
        { e: '🖼️', t: 'Pictures', x: `Put a picture file (like ~dog.jpg~) in the **same folder** as your page. Then use the ~img~ tag.\n- ~src~ = the picture file name\n- ~alt~ = words that describe the picture\n- ~width~ = how wide it is`, code: `<img src="dog.jpg" alt="My dog" width="300">`, tip: 'The ~img~ tag has no closing tag. The file name must match exactly, even the .jpg ending!' },
        { e: '🔗', t: 'Links', x: `Links take you to other pages. Use the ~a~ tag with ~href~ (the address).`, try: `<a href="https://www.wikipedia.org">Click me to visit Wikipedia</a>` },
        { e: '📋', t: 'Bullet lists', x: `~ul~ is an **unordered list** (bullets). Each item is an ~li~.`, try: `<h3>My favorite fruits</h3>
<ul>
  <li>Apple</li>
  <li>Mango</li>
  <li>Grapes</li>
</ul>` },
        { e: '🔢', t: 'Number lists', x: `~ol~ is an **ordered list** (1, 2, 3...). Same ~li~ items.`, try: `<h3>Top 3 games</h3>
<ol>
  <li>Game one</li>
  <li>Game two</li>
  <li>Game three</li>
</ol>` }
      ],
      quiz: [
        { q: 'Which tag shows a picture?', o: ['<pic>', '<img>', '<photo>', '<a>'], a: 1, h: 'Short for image.', x: '<img> shows pictures.' },
        { q: 'Which tag makes a link?', o: ['<a>', '<l>', '<go>', '<li>'], a: 0, h: 'Starts with the first letter of the alphabet.', x: '<a href="..."> makes a link.' },
        { q: 'What does ~alt~ do in an image tag?', o: ['Makes it bigger', 'Describes the picture in words', 'Deletes it', 'Moves it'], a: 1, h: 'Helps people who cannot see the picture.', x: 'alt describes the picture.' },
        { q: 'Each item in a list uses which tag?', o: ['<li>', '<item>', '<ul>', '<p>'], a: 0, h: 'List Item.', x: '<li> means list item.' }
      ]
    },
    {
      title: 'Make It Pretty with CSS', minutes: 14,
      slides: [
        { e: '🎨', t: 'CSS is the paint', x: `**CSS** tells the page how things should look. We put it in a ~style~ tag inside the ~head~.\nA CSS rule has a **who**, and then **what to change** inside curly braces ~{ }~.`, try: `<style>
  h1 { color: red; }
</style>
<h1>I am a red title</h1>` },
        { e: '🌈', t: 'Colors and backgrounds', x: `- ~color~ changes the **text** color\n- ~background-color~ changes the **background**\nUse color names like ~blue~, ~hotpink~, ~gold~, ~lightgreen~.\nEach line ends with a semicolon ~;~`, try: `<style>
  body { background-color: lightyellow; }
  h1 { color: purple; }
  p { color: darkgreen; }
</style>
<h1>Colorful!</h1>
<p>Nice and green.</p>` },
        { e: '📏', t: 'Size, font and position', x: `- ~font-size: 30px;~ makes text bigger\n- ~font-family: Arial;~ changes the letter style\n- ~text-align: center;~ centers it\n- ~border: 3px solid blue;~ draws a line around it`, try: `<style>
  h1 { text-align: center; font-size: 50px; font-family: Arial; }
  p { border: 3px solid blue; font-size: 24px; }
</style>
<h1>Big and centered</h1>
<p>I have a blue border.</p>` },
        { e: '🏷️', t: 'Classes: style just some things', x: `Give a tag a **class** name. In CSS, write a dot ~.~ then the class name.`, try: `<style>
  .special { color: white; background-color: orange; padding: 10px; }
</style>
<p>I am normal.</p>
<p class="special">I am special!</p>
<p>I am normal again.</p>` }
      ],
      quiz: [
        { q: 'Which CSS makes text blue?', o: ['color: blue;', 'text = blue', 'blue: color;', 'paint blue'], a: 0, h: 'property: value;', x: 'color: blue; changes the text color.' },
        { q: 'What goes at the end of each CSS line?', o: ['A dot .', 'A semicolon ;', 'A star *', 'Nothing'], a: 1, h: 'It looks like a comma on top of a dot.', x: 'Each CSS line ends with ;' },
        { q: 'How do you center text?', o: ['text-align: center;', 'middle: yes;', 'center-it;', 'font-center: on;'], a: 0, h: 'It has the word align.', x: 'text-align: center;' },
        { q: 'In CSS, how do you pick things with class ~special~?', o: ['special', '.special', '#special', '<special>'], a: 1, h: 'A dot comes first.', x: 'A class starts with a dot: .special' }
      ]
    }
  ],
  exercise: {
    title: 'All About Me Page', minutes: 25,
    goal: `Build a web page all about you! Make a new file called ~about-me.html~ in your MyCoding folder.`,
    steps: [
      { t: 'Create ~about-me.html~ with the page skeleton (html, head, body) and a ~title~.', h: 'Copy the code from your hello.html and change the title.' },
      { t: 'Add an ~h1~ with your name and a ~p~ that tells about you.' },
      { t: 'Add a picture (a photo or drawing saved in the same folder) with the ~img~ tag.', h: 'Use width="300" so it is not huge.' },
      { t: 'Add a bullet list (~ul~) of 3 favorite things.' },
      { t: 'Add a link (~a~) to a website you like.' },
      { t: 'Use CSS: change the background color and the color of your ~h1~.', h: 'Add a style tag in the head.' },
      { t: 'Use CSS: center your ~h1~ and add a border around your picture.', h: 'img { border: 5px solid gold; }' }
    ],
    challenge: 'Add a numbered list (~ol~) of your top 3 games and make one list item a different color using a class.',
    solution: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>All About Sam</title>
  <style>
    body { background-color: lightyellow; font-family: Arial; }
    h1 { color: purple; text-align: center; }
    img { border: 5px solid gold; }
  </style>
</head>
<body>
  <h1>All About Sam</h1>
  <p>Hi! I am 8 years old and I love to code.</p>
  <img src="me.jpg" alt="Me" width="300">
  <h2>My favorite things</h2>
  <ul>
    <li>Pizza</li>
    <li>Soccer</li>
    <li>Dinosaurs</li>
  </ul>
  <a href="https://www.wikipedia.org">My favorite website</a>
</body>
</html>`
  }
});
