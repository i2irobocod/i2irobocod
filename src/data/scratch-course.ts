export interface Lesson {
  id: string;
  title: string;
  intro: string;
  explanation: string;
  exercise: string[];
  challenge: string;
  closingLine: string;
}

export const scratchLessons: Lesson[] = [
  {
    id: "lesson-1",
    title: "Welcome to Scratch",
    intro: "Today you'll learn what Scratch is and meet your very first digital friend!",
    explanation: "Welcome to Scratch! Scratch is like a digital playground where you can build your own games, stories, and animations. Instead of typing complicated words, you build your code by snapping colorful blocks together, just like LEGOs!\n\nIn this playground, we have a few special areas. The big white square on the right is called the **Stage**. This is where all the action happens! The characters that live on the Stage are called **Sprites**. By default, you'll see a friendly orange cat waiting for you. That's the Scratch Cat, and he's ready to play!",
    exercise: [
      "Look at the screen and find the white square on the right. That's your Stage!",
      "Say hello to the Scratch Cat in the middle of the Stage.",
      "Try clicking and dragging the cat with your mouse to move him around.",
      "Look below the Stage to find a little box that says 'Sprite1'. This is your Sprite's control panel."
    ],
    challenge: "Can you find the button that looks like a trash can with an 'X' on it? Don't click it yet, but see if you can find it!",
    closingLine: "Awesome job exploring! You're already getting the hang of this."
  },
  {
    id: "lesson-2",
    title: "Making Your Sprite Move",
    intro: "Today you'll learn how to write your very first code to make the cat move across the screen.",
    explanation: "Now that we know our way around, let's make things move! On the left side of your screen, you'll see a big menu of colorful blocks. The blue ones at the very top are called **Motion blocks**.\n\nMotion blocks are like instructions you give to your sprite. Imagine telling a dog to 'fetch' or 'sit'. When you drag a blue 'move 10 steps' block into the big empty space in the middle (your workspace), you are telling your sprite to take a walk! Every time you click that block, the sprite will follow your instruction.",
    exercise: [
      "Find the blue circle that says 'Motion' on the far left.",
      "Click and drag the blue block that says 'move 10 steps' into the big empty white space in the middle.",
      "Click right on the blue block you just dragged. Watch the cat on the Stage!",
      "Keep clicking the block to make the cat walk all the way across the screen."
    ],
    challenge: "What happens if you click the white circle where it says '10' and type '50' instead? Try it and click the block again!",
    closingLine: "Great work! You just wrote your first piece of code. You're a programmer now!"
  },
  {
    id: "lesson-3",
    title: "Costumes and Looks",
    intro: "Today you'll learn how to change how your sprite looks and make it talk!",
    explanation: "Our cat is great, but what if we want him to say something or look different? That's where the purple **Looks blocks** come in! \n\nSprites in Scratch can change their clothes or their pose. These different poses are called **Costumes**. Just like you might wear a coat in the winter and a swimsuit in the summer, sprites can swap costumes instantly! You can also use Looks blocks to make speech bubbles appear above your sprite, just like in a comic book.",
    exercise: [
      "Click the purple circle that says 'Looks' on the left side.",
      "Find the block that says 'say Hello! for 2 seconds' and drag it into your workspace.",
      "Click the block and watch the Stage. Your cat is talking!",
      "Now find the 'next costume' block and drag it into your workspace.",
      "Click the 'next costume' block a few times. Watch the cat run in place!"
    ],
    challenge: "Can you snap the 'move 10 steps' block and the 'next costume' block together like puzzle pieces? Click them to see what happens!",
    closingLine: "Look at that! Your cat is really coming to life. Keep up the amazing work!"
  },
  {
    id: "lesson-4",
    title: "Events — Making Things Happen",
    intro: "Today you'll learn how to start your programs automatically using the Green Flag.",
    explanation: "Clicking blocks one by one is fun, but real games start automatically! To do that, we use the yellow **Events blocks**.\n\nEvents are like starting pistols at a race. They tell the code *when* to start running. The most important event is the Green Flag. At the top of your Stage, there is a Green Flag button. When you snap a 'when green flag clicked' block to the top of your code, your code will wait patiently. The moment you click the flag, *zoom!* Your code takes off running all by itself.",
    exercise: [
      "Click the yellow 'Events' circle on the left.",
      "Drag the 'when green flag clicked' block (it has a bump on top!) into your workspace.",
      "Go to the blue 'Motion' blocks and drag 'move 10 steps'. Snap it under the yellow block.",
      "Now, don't click the blocks! Instead, click the Green Flag button above your Stage.",
      "Watch your cat move!"
    ],
    challenge: "Can you add a yellow 'when [space] key pressed' block to your workspace, snap a 'say Hello!' block under it, and press the spacebar on your keyboard?",
    closingLine: "Hooray! You now know the secret to starting any Scratch game."
  },
  {
    id: "lesson-5",
    title: "Loops — Doing Things Again and Again",
    intro: "Today you'll learn a super-secret coder trick to save time using Loops.",
    explanation: "Imagine you wanted your cat to take 10 steps, then change costume, 100 times in a row. You *could* drag out 100 blocks, but that would take forever and your hand would get tired! \n\nInstead, coders use **Loops**. You can find them in the orange **Control blocks**. A loop is like a hug. You put a block (like 'move 10 steps') *inside* the loop's hug, and the loop will automatically repeat whatever is inside it again and again, like doing a dance move on repeat!",
    exercise: [
      "Click the orange 'Control' circle on the left.",
      "Drag the 'repeat 10' block into your workspace. Notice how it looks like a mouth waiting to eat other blocks?",
      "Drag a blue 'move 10 steps' block and drop it *inside* the mouth of the 'repeat 10' block.",
      "Snap a yellow 'when green flag clicked' block on top.",
      "Click the Green Flag and watch your cat zoom!"
    ],
    challenge: "What happens if you use the 'forever' block instead of the 'repeat 10' block? Try it out, but be ready to click the red Stop sign to catch your cat!",
    closingLine: "Fantastic! Loops are one of the most powerful tools in coding."
  },
  {
    id: "lesson-6",
    title: "Sounds and Music",
    intro: "Today you'll learn how to add funny noises and music to your programs.",
    explanation: "A game without sound is like a movie with the volume turned all the way down. Luckily, Scratch has a whole section just for noises! It's the pink **Sound blocks**.\n\nEvery sprite comes with its own sounds. The Scratch Cat naturally has a 'Meow' sound ready to go. You can use these blocks to make your sprite bark, pop, or play a musical note whenever you want. You can even record your own voice if you have a microphone!",
    exercise: [
      "Click the pink 'Sound' circle on the left.",
      "Drag the 'play sound Meow until done' block into your workspace.",
      "Snap it under a 'when green flag clicked' block.",
      "Click the Green Flag. Did you hear it?",
      "Now, put the sound block inside a 'repeat 3' loop!"
    ],
    challenge: "Look near the top left of your screen for a tab that says 'Sounds' (next to 'Costumes'). Click it, then click the speaker icon at the bottom left to pick a brand new sound!",
    closingLine: "Your code sounds great! Oops, I mean, it *runs* great!"
  },
  {
    id: "lesson-7",
    title: "Variables — Remembering Things",
    intro: "Today you'll learn how to give your game a memory by keeping score.",
    explanation: "Have you ever played a game that kept track of your score? How does the computer remember that number? It uses a **Variable**! You can find them in the dark orange **Variables blocks** section.\n\nA variable is like a sticky note or a small box. You can write a name on the box (like 'Score') and put a number inside it. Whenever you want, your code can open the box, look at the number, add to it, or take away from it. It's the perfect way to remember things while a game is running.",
    exercise: [
      "Click the dark orange 'Variables' circle on the left.",
      "Click the 'Make a Variable' button.",
      "Type 'Score' as the name and click 'OK'. You should see 'Score: 0' appear on your Stage!",
      "Drag the 'change [Score] by 1' block into your workspace.",
      "Snap a 'when [space] key pressed' event block on top of it.",
      "Press the spacebar on your keyboard a few times and watch your score go up!"
    ],
    challenge: "Can you figure out how to make the score reset to 0 every time you click the Green Flag? (Hint: Look for the 'set [Score] to 0' block!).",
    closingLine: "You did it! Now you can keep score in any game you create."
  },
  {
    id: "lesson-8",
    title: "Conditionals — Making Decisions",
    intro: "Today you'll learn how to make your code smart enough to make its own decisions.",
    explanation: "Sometimes, we only want things to happen *if* something else is true. For example: *If* it is raining outside, *then* you bring an umbrella. \n\nIn coding, we call these **Conditionals**. You can find them in the orange **Control blocks**. The 'if ... then' block has a little diamond-shaped hole in it. You can put a light blue Sensing block in that hole to check if something is happening (like 'touching mouse pointer?'). If it is true, the code inside the block runs. If it's false, the code gets skipped entirely!",
    exercise: [
      "Drag a yellow 'when green flag clicked' block.",
      "Snap a 'forever' loop under it.",
      "Put an orange 'if ... then' block *inside* the 'forever' loop.",
      "Go to the light blue 'Sensing' blocks and drag 'touching [mouse-pointer]?' into the diamond hole of the 'if' block.",
      "Put a 'say Hello!' block inside the 'if' block.",
      "Click the Green Flag, then move your mouse to touch the cat!"
    ],
    challenge: "Instead of saying Hello, can you make the cat play a 'Meow' sound ONLY when you touch it?",
    closingLine: "Incredible! You just taught your computer how to think for itself."
  },
  {
    id: "lesson-9",
    title: "Mini Project: Make It Move",
    intro: "Today you'll combine what you've learned to make a fully controllable character!",
    explanation: "It's time for our first mini-project! We are going to combine Event blocks and Motion blocks so that you can drive your cat around the screen using your keyboard arrow keys.\n\nBy using different 'when key pressed' blocks, we can tell the cat to go right when we press the right arrow, and left when we press the left arrow. This is how almost every video game character is controlled!",
    exercise: [
      "Drag four yellow 'when [space] key pressed' blocks into your workspace. Keep them separate.",
      "Change the dropdowns on the blocks so you have one for 'up arrow', 'down arrow', 'right arrow', and 'left arrow'.",
      "Go to the blue Motion blocks. Drag a 'change x by 10' block and snap it under the 'right arrow' block.",
      "Drag another 'change x by 10', change the 10 to -10, and snap it under the 'left arrow' block.",
      "Drag 'change y by 10' under 'up arrow', and 'change y by -10' under 'down arrow'.",
      "Press the arrow keys on your keyboard and drive your cat around!"
    ],
    challenge: "Can you add a 'next costume' block to every arrow key so the cat looks like it's running when you drive it?",
    closingLine: "You built your very own game controller! Give yourself a high-five!"
  },
  {
    id: "lesson-10",
    title: "Mini Project: Simple Game",
    intro: "Today you'll build your first complete game: Catch the Cat!",
    explanation: "For our final project, let's build a game using everything we know: Loops, Variables, Conditionals, and Motion. \n\nWe will make the cat jump to random spots on the screen, and you have to try and click it with your mouse to score points. If you click the cat, you get a point! It's a test of your reflexes and your coding skills.",
    exercise: [
      "Make a Variable named 'Score'.",
      "Start a new script: 'when green flag clicked' -> 'set Score to 0' -> 'forever' loop.",
      "Inside the forever loop, add a blue 'go to random position' block, and an orange 'wait 1 seconds' block.",
      "Start a SECOND script: 'when this sprite clicked' (from the yellow Events menu).",
      "Under 'when this sprite clicked', snap a 'change Score by 1' block.",
      "Click the Green Flag and try to catch the cat with your mouse!"
    ],
    challenge: "Is the game too easy? Try changing the 'wait 1 seconds' block to 'wait 0.5 seconds' to make the cat move faster!",
    closingLine: "CONGRATULATIONS! You have built a complete game and finished the Intro to Scratch course. You are officially a master coder!"
  }
];
