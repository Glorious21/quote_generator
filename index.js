import express from "express";

const app = express();
const port = 3000;

const quotes = `[
  {
    "text": "In the end, it is not the mountain that you must master, but yourself",
    "author": "Brianna Wiest",
    "link": "BriannaWiest"
  },
  {
    "text": "In the gym, the weight doesn't get easier to lift;\\nYou get stronger. In life, events don't get easier to handle; you become better equipped to handle them.\\nKeep growing.",
    "author": "Vex King",
    "link": "vexking"
  },
  {
    "text": "You are no one's backup plan.\\nChoose people who choose you.\\nPour into people who pour into you.",
    "author": null,
    "link": null
  },
  {
    "text": "It was never about finding your other half. It was about remembering your wholeness and then finding someone that reflects it back to you.",
    "author": "@raise.the.vibe.tribe",
    "link": "raise.the.vibe.tribe"
  },
  {
    "text": "Growth is not linear.\\nRelapses are part of the process, not the end of progress.\\nCelebrate every single win, practice discipline and grace, and please just keep going.",
    "author": "@wetheurban",
    "link": "wetheurban"
  },
  {
    "text": "You deserve nice things. You deserve to be happy. You deserve to be heard. You deserve to be confident.",
    "author": "@wetheurban",
    "link": "wetheurban"
  },
  {
    "text": "People make an effort when they want to.",
    "author": "@wetheurban",
    "link": "wetheurban"
  },
  {
    "text": "Say it with me:\\nEverything is going to be okay.\\nEverything is going to work out.",
    "author": "@wetheurban",
    "link": "wetheurban"
  },
  {
    "text": "I'm just trying to get as close as possible to the happiest version of myself.",
    "author": "@wetheurban",
    "link": "wetheurban"
  },
  {
    "text": "Be with someone who is proud of you ♥️",
    "author": null,
    "link": null
  },
  {
    "text": "Wake up each day with a clean heart, renewed mind, and inspiration to succeed.",
    "author": "@ThirdEyeThoughts",
    "link": "ThirdEyeThoughts"
  },
  {
    "text": "Getting lost is part of the journey.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "Stop creating competitions that don't exist.",
    "author": "@thescatteredfeelings",
    "link": "thescatteredfeelings"
  },
  {
    "text": "Some things have to end for better ones to begin.",
    "author": "@thescatteredfeelings",
    "link": "thescatteredfeelings"
  },
  {
    "text": "You cannot see your reflection in boiling water. Similarly, you cannot see the truth in a state of anger. When the waters calm, clarity comes.",
    "author": "@healing_out.loud",
    "link": "healing_out.loud"
  },
  {
    "text": "Forgive yourself for the bad decisions you've made. What matters most is that you're willing to move forward with a better mindset.",
    "author": "Vex King",
    "link": "vexking"
  },
  {
    "text": "It's not the years in your life that count but the life in your years.",
    "author": "Abraham Lincoln",
    "link": null
  },
  {
    "text": "When we are no longer able to change a situation, we are challenged to change ourselves.",
    "author": "Viktor Frankl",
    "link": "dailystoic"
  },
  {
    "text": "'Who hurt you?'\\nMy own expectations.",
    "author": null,
    "link": null
  },
  {
    "text": "Acceptance is peace.",
    "author": "@wetheurban",
    "link": "wetheurban"
  },
  {
    "text": "Don't compare your past with your present.",
    "author": null,
    "link": null
  },
  {
    "text": "Get back up when you fail. Celebrate behaving like a human.",
    "author": "Marcus Aurelius",
    "link": "dailystoic"
  },
  {
    "text": "Self love is the best love.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "The best investment is yourself.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "Your direction matters more than your speed.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "Protect your peace.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "Growth isn't linear.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "True happiness comes from within.",
    "author": "@poetscafe",
    "link": "poetscafe"
  },
  {
    "text": "Everyone's journey is different.",
    "author": "@poetscafe",
    "link": "poetscafe"
  },
  {
    "text": "Smiles can spread joy to others.",
    "author": "@poetscafe",
    "link": "poetscafe"
  },
  {
    "text": "Every journey is one step at a time.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "Enjoy where you are.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "Growth happens even when you don't see it.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "Everything falls into place.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "If it's meant for you, it will find you.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "Flow more than you force.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  },
  {
    "text": "Half the journey is the first step.",
    "author": "@findingpoeta",
    "link": "findingpoeta"
  }
]`;

const quoteData = JSON.parse(quotes);

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs", {
    quote: "Click the button to get a motivational quote!"
  });
});

app.post("/quote", (req, res) => {
  const randomIndex = Math.floor(Math.random() * quoteData.length);
  const randomQuote = quoteData[randomIndex];

  res.render("index.ejs", {
    quote: randomQuote
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});