// Made by learn.mjs from styles.json. Edit that file, not this one.
window.CATALOGUE={
 "styles": [
  {
   "id": "zeph",
   "name": "Zeph Style",
   "code": "PM21",
   "status": "Approved 29 December 2026 on the truck video.",
   "blurb": "Natural and calm. The colour stays real, the words arrive as they are spoken, and one word per line glows in italic. Best for personal stories, incidents and anything filmed on location.",
   "faces": "ok",
   "featured": true,
   "theme": "char",
   "cover": "z-hook",
   "guide": "styles/zeph/STYLE.md",
   "spec": {
    "Type": "Inter 600 at 66 px, tight spacing. Keyword in Instrument Serif italic, about 1.4 times bigger, with a soft white glow.",
    "Movement": "Words fade in one by one on the voice. A light flash marks each big moment.",
    "Big words": "Small line, HUGE CAPS, small line. Only 4 to 6 times in a video.",
    "Pictures": "Drawn scenes, route map, clock, progress bar. B-roll for 1 to 2 seconds on the exact word, full screen or framed over a dimmed speaker.",
    "Sound": "Calm music (Serene View) well under the voice, real sounds such as a siren or sprinkler, and a loud, clean voice with fuller bass.",
    "Ending": "Last shot dims. “Follow” in italic, handle below.",
    "Adverts (trial)": "A narrator in 2 to 4 places over full-screen b-roll that matches the audience, a louder spoken call to action, and a booking card at the end.",
    "Always": "Label stock footage that could pass for the real event."
   },
   "anatomy": {
    "img": "z-list",
    "labels": [
     [
      12,
      "Dark card",
      "Facts, lists, time and damage, clear of the face"
     ],
     [
      39,
      "Real colour",
      "No black and white, no grade"
     ],
     [
      69,
      "Caption on the chest",
      "One or two lines, one glowing italic word"
     ]
    ]
   },
   "strip": [
    [
     "z-hook",
     "Hook: plain line, then a glowing word"
    ],
    [
     "z-drunk",
     "Huge caps on the strongest word"
    ],
    [
     "z-nothing",
     "Drawn scene with a big-word payoff"
    ],
    [
     "z-card",
     "Notification card for one fact"
    ],
    [
     "z-clock",
     "Clock card on the time he says"
    ],
    [
     "z-broll",
     "Framed b-roll over a dimmed speaker"
    ],
    [
     "z-full",
     "Full-screen b-roll on the word"
    ],
    [
     "z-before",
     "Section title"
    ],
    [
     "z-end",
     "Follow card"
    ]
   ]
  },
  {
   "id": "billionaire-mechanic",
   "name": "Billionaire Mechanic Style",
   "code": "PM22",
   "status": "Layout settled with you in December 2026 over the ads and class cuts.",
   "blurb": "Every point gets drawn while he says it, then the camera returns to his face and stays there. Best for business teaching, class recordings and adverts for a training.",
   "faces": "ok",
   "featured": true,
   "theme": "black",
   "cover": "bm-torch",
   "guide": "styles/billionaire-mechanic/STYLE.md",
   "spec": {
    "Two layouts": "Stage with speaker card, and full frame. Hard cuts between them.",
    "Full frame": "Held 6 to 9 seconds, about 35 to 40% of the video, so he and the graphics share attention.",
    "Type": "Inter Tight 800 with Instrument Serif italic. Captions swap hard, with no fade.",
    "Colour": "Black grid and white type. Red for cost or mistakes, green for gain.",
    "Glass cards": "In full frame, see-through cards sit at arm height, never over the chin.",
    "Sound": "Cinematic music under the voice, small sounds as each piece lands.",
    "Ending": "Red register banner two-thirds in, then a 5 second register card. Change the handle for other clients."
   },
   "anatomy": {
    "img": "bm-torch",
    "labels": [
     [
      9,
      "Two-line title",
      "Bold line, then italic. Red bar on the punch"
     ],
     [
      31,
      "One drawing",
      "It builds as he talks"
     ],
     [
      53,
      "Caption",
      "One or two words"
     ],
     [
      74,
      "Speaker, 36%",
      "Head breaks the top edge of his card"
     ]
    ]
   },
   "strip": [
    [
     "bm-cards",
     "Cards appear one by one, the cost in red"
    ],
    [
     "bm-torn",
     "A picture that acts out the warning"
    ],
    [
     "bm-people",
     "People, then the question"
    ],
    [
     "bm-gold",
     "Tiles light up as he names them"
    ],
    [
     "bm-bars",
     "Simple bars, only his own figures"
    ],
    [
     "bm-bank",
     "Stamps stack up"
    ],
    [
     "bm-list",
     "Rows with a red tab"
    ],
    [
     "bm-glass",
     "Glass card in full frame"
    ],
    [
     "bm-cta",
     "Register banner"
    ],
    [
     "bm-end",
     "Register card"
    ]
   ],
   "clips": [
    {
     "file": "bm-hook",
     "poster": "bm-torch",
     "text": "Torch finds the money"
    },
    {
     "file": "bm-split",
     "poster": "bm-torn",
     "text": "Family photo tears"
    }
   ],
   "clipsNote": "Two short silent samples from finished videos. The drawing starts on the word, tears or lights up, then hands back to him.",
   "split": [
    [
     62,
     "Drawn stage",
     "about 60 to 65%"
    ],
    [
     38,
     "Full frame",
     "35 to 40%"
    ]
   ],
   "timeline": {
    "Start": "Hook on the drawn stage, second line on a red bar.",
    "Middle": "Stage and full frame take turns. The switch lands on a new sentence.",
    "Two-thirds": "Register banner while he keeps talking.",
    "Last 5 s": "Register card with the handle."
   }
  },
  {
   "id": "warm-serif",
   "name": "Warm serif",
   "status": "Your default. Approved October 2026.",
   "blurb": "Warm and personal: white captions, one yellow italic word, and a tilted yellow pill on the hook.",
   "faces": "ok",
   "ready": true,
   "spec": {
    "Type": "Inter with Instrument Serif italic in yellow",
    "Pace": "Something changes every 1 to 3 seconds, with punch-ins hidden on the cuts",
    "Sound": "Soft interface sounds, music if you ask",
    "Codes": "PM1 to PM6, PM15, PM16"
   },
   "pics": [
    "ws-hook",
    "ws-emph",
    "ws-section",
    "ws-comment"
   ],
   "cover": "ws-emph",
   "guide": "styles/warm-serif/style.css",
   "code": "PM1 to PM6"
  },
  {
   "id": "explainer-layouts",
   "name": "Explainer layouts",
   "status": "Approved October 2026. Works inside Warm serif.",
   "blurb": "For tutorials. The frame re-arranges around you: full frame, panel on top, or you in a small card beside a big step number.",
   "faces": "ok",
   "ready": true,
   "spec": {
    "Type": "Heavy sans with a coral italic line",
    "Pace": "Layout changes every 3 to 10 seconds",
    "Colour": "Light grey panels with one coral accent",
    "Codes": "PM7, PM8"
   },
   "guide": "layouts/LAYOUTS.md",
   "code": "PM7"
  },
  {
   "id": "neon-breakdown",
   "name": "Neon breakdown",
   "status": "Approved 26 December 2026.",
   "blurb": "Your room falls dark while you stay bright. Glowing caps sit on the chest and neon boxes light one at a time above your head.",
   "faces": "ok",
   "ready": true,
   "spec": {
    "Type": "Montserrat 900, stretched wide, white and red glow",
    "Pace": "Something new every 1 to 3 seconds, few real cuts",
    "Colour": "Blue or yellow box to label, green for good, red for bad",
    "Sound": "Whoosh and light leak at each section"
   },
   "guide": "styles/neon-breakdown/STYLE.md",
   "code": "PM20"
  },
  {
   "id": "kallaway-split",
   "name": "Kallaway split",
   "status": "Studied 18 December 2026. The parent of Billionaire Mechanic.",
   "blurb": "The original version of the drawn stage. The speaker sits lower and smaller, and the graphics lead for about three-quarters of the video.",
   "faces": "ok",
   "ready": true,
   "spec": {
    "Type": "Inter Tight 800 with an italic phrase",
    "Pace": "New graphic every 0.5 to 1.5 seconds. Full face only 1.5 to 4.4 seconds",
    "Colour": "Black grid, flips to light for criticism",
    "Choose when": "The diagram matters more than the face"
   },
   "guide": "styles/kallaway-split/STYLE.md"
  },
  {
   "id": "explainer-3d",
   "name": "3D explainer",
   "status": "Look approved 18 December 2026. One film made: Liquidity.",
   "blurb": "No speaker on screen. One unbroken camera journey through a toy-like 3D world, with the exact thing being said always in view.",
   "faces": "ok",
   "ready": true,
   "spec": {
    "Type": "Bold sans, spoken word in a blue box",
    "Pace": "A new thing every 1 to 2 seconds. The camera almost never stops",
    "Colour": "Blue is normal, orange is danger, yellow is a number",
    "Voice": "A generated narrator"
   },
   "pics": [
    "lq-title",
    "lq-robot",
    "lq-bars",
    "lq-coins"
   ],
   "cover": "lq-title",
   "guide": "styles/explainer-3d/STYLE.md"
  },
  {
   "id": "documentary-film",
   "name": "Documentary film",
   "status": "Landscape 4K, 2:59. Version 2 made 27 December 2026.",
   "blurb": "A life story told with torn photos, paper clips and red string on black. Gold titles, and black and white that turns to colour near the end.",
   "faces": "ok",
   "ready": true,
   "spec": {
    "Type": "Montserrat Bold in glowing gold, typewriter notes",
    "Pace": "Slow. Photos hang, drift and pull focus",
    "Voice": "Deep male narrator, with 3 or more moments of the person speaking",
    "Needs": "Confirmed photos of the right person and plenty of video"
   },
   "pics": [
    "fl-open",
    "fl-line",
    "fl-books",
    "fl-end"
   ],
   "wide": true
  },
  {
   "id": "paper-promo",
   "name": "Paper promo",
   "status": "One video made, December 2026. The finished video is saved, but no build recipe.",
   "blurb": "A product advert with no speaker. Huge black letters, red marker highlights and handwriting on paper, with the real pages flying in.",
   "faces": "ok",
   "ready": true,
   "spec": {
    "Type": "Tall block capitals, red handwriting",
    "Pace": "New headline about every 2 seconds",
    "Colour": "Off-white, black and one red. Flips to black for the punch line",
    "Captions": "White word tiles, spoken word in red"
   },
   "pics": [
    "dz-hook",
    "dz-98",
    "dz-pages",
    "dz-dark"
   ],
   "cover": "dz-hook"
  },
  {
   "id": "hero-word",
   "name": "Hero word intro",
   "status": "Approved October 2026.",
   "blurb": "The first two seconds only. The key word sits in giant type behind your head, with a script word across it. Add it to the front of any style.",
   "faces": "ok",
   "ready": true,
   "spec": {
    "Type": "One very heavy word, small support words, one script accent",
    "Length": "As long as the hook line, about 2 seconds"
   },
   "guide": "intros/INTROS.md",
   "code": "PM3"
  },
  {
   "id": "two-camera",
   "name": "Two-camera podcast",
   "status": "Made for the Degxifi reels, December 2026.",
   "blurb": "A way of cutting, used with Warm serif. The picture follows whoever is talking, with short reaction shots in long answers.",
   "faces": "ok",
   "ready": true,
   "spec": {
    "Pace": "No shot under about 1.3 seconds, reactions about 2 seconds",
    "Split screen": "Only when both people talk over each other",
    "Sound": "Each microphone cleaned and levelled on its own"
   },
   "guide": "examples/two-camera/README.md"
  },
  {
   "id": "night-glass",
   "name": "Night glass",
   "status": "Studied October 2026.",
   "blurb": "A cinematic montage look. You are cut out over a night city, with frosted panels behind you and a bright flash on every cut.",
   "faces": "ok",
   "ready": false,
   "spec": {
    "Type": "Heavy wide caps, red then white",
    "Pace": "A cut about every 2.8 seconds, on the beat",
    "Sound": "A hit on every flash, music cut hard between items",
    "Needs": "A background clip and music you can use"
   },
   "guide": "styles/night-glass/STYLE.md"
  }
 ],
 "which": [
  [
   "A true story, an incident, a day out",
   "Zeph Style",
   "Real colour and calm sound keep it believable"
  ],
  [
   "Business lesson or class recording",
   "Billionaire Mechanic Style",
   "Each point becomes a picture"
  ],
  [
   "Advice to camera, personal brand",
   "Warm serif",
   "Your default, warm and quick"
  ],
  [
   "Step-by-step tutorial",
   "Explainer layouts",
   "Big step numbers and room for diagrams"
  ],
  [
   "Breaking down someone’s video or advert",
   "Neon breakdown",
   "Boxes point at one thing at a time"
  ],
  [
   "How something works, no speaker",
   "3D explainer",
   "One camera journey through the idea"
  ],
  [
   "A client’s life story",
   "Documentary film",
   "Photos, voice and slow pace, in landscape"
  ],
  [
   "Selling a guide or product, no speaker",
   "Paper promo",
   "Loud type and real pages"
  ]
 ],
 "recipes": [
  [
   "Hormozi",
   "Tips, offers, sales",
   "Heavy caps, punch-in on every cut, change about every 1.5 seconds"
  ],
  [
   "MrBeast",
   "Challenges, reveals, giveaways",
   "One or two giant words, change every second in the hook"
  ],
  [
   "Karaoke",
   "Fast talkers, Pidgin, podcasts",
   "Whole line dimmed, words light up as spoken"
  ],
  [
   "Ali Abdaal",
   "Lessons, book takeaways",
   "Calm lists and numbered sections, change every 3 to 5 seconds"
  ],
  [
   "Dan Koe",
   "Mindset, philosophy",
   "Almost no graphics, quiet music"
  ],
  [
   "Iman Gadzhi",
   "Agency and brand promos",
   "Glass cards, premium motion, change every 1 to 2 seconds"
  ],
  [
   "Johnny Harris / Vox",
   "News, “why it happened”",
   "Maps, charts and archive photos with a slow push-in"
  ],
  [
   "Greenscreen",
   "Reacting to a post or article",
   "You cut out beside the screenshot"
  ],
  [
   "Phone-native",
   "Reviews, testimonials, day in the life",
   "Few cuts, casual text, natural sound"
  ]
 ],
 "blocks": [
  [
   "PM1",
   "Warm-serif captions"
  ],
  [
   "PM2",
   "Serif hook title and yellow pill"
  ],
  [
   "PM3",
   "Hero word behind the head"
  ],
  [
   "PM4",
   "Sparkle section titles"
  ],
  [
   "PM5",
   "Payoff line that grows on each repeat"
  ],
  [
   "PM6",
   "Punch-in jump cuts"
  ],
  [
   "PM7",
   "Explainer layouts in coral"
  ],
  [
   "PM8",
   "Three-step process flow"
  ],
  [
   "PM9",
   "Card that draws itself above your head"
  ],
  [
   "PM10",
   "Dot grid counter for a number"
  ],
  [
   "PM11",
   "Emoji faces, red for pain, green for a win"
  ],
  [
   "PM12",
   "Particle halo"
  ],
  [
   "PM13",
   "Badges and a filling meter"
  ],
  [
   "PM14",
   "Recap list"
  ],
  [
   "PM15",
   "Comment card"
  ],
  [
   "PM16",
   "Handle end card"
  ],
  [
   "PM17",
   "Pamtech brand fonts"
  ],
  [
   "PM18",
   "House sound"
  ],
  [
   "PM19",
   "Three-corner framework triangle"
  ]
 ],
 "updated": "2027-01-01"
};
