/* All book text supplied by Mrs.Shabnam Naz Lakho (Parts 1, 2 and 3). */
const CREDIT = "Made by Mrs.Shabnam Naz Lakho";

const ANIMALS = [
  { k: "lion", name: "Lion", baby: "Cub", home: "Grassland", scene: "savanna", sound: "Roar!", say: "Roar!", pitch: 0.4 },
  { k: "elephant", name: "Elephant", baby: "Calf", home: "Forest and grassland", scene: "meadow", sound: "Trumpet!", say: "Trumpet!", pitch: 0.7 },
  { k: "tiger", name: "Tiger", baby: "Cub", home: "Forest", scene: "forest", sound: "Growl!", say: "Growl!", pitch: 0.3 },
  { k: "zebra", name: "Zebra", baby: "Foal", home: "Grassland", scene: "savanna", sound: "Bray!", say: "Bray!", pitch: 1.1 },
  { k: "fox", name: "Fox", baby: "Kit", home: "Den", scene: "den", sound: "Bark!", say: "Bark!", pitch: 1.3 },
  { k: "bear", name: "Bear", baby: "Cub", home: "Forest or mountain habitat", scene: "mountain", sound: "Growl!", say: "Growl!", pitch: 0.3 },
  { k: "monkey", name: "Monkey", baby: "Infant", home: "Trees and forests", scene: "jungle", sound: "Chatter!", say: "Chatter!", pitch: 1.5 },
  { k: "giraffe", name: "Giraffe", baby: "Calf", home: "Grassland and woodland", scene: "savanna", sound: "Usually quiet; makes some soft sounds", say: "Giraffes are usually quiet. They make some soft sounds.", pitch: 1.0 },
  { k: "deer", name: "Deer", baby: "Fawn", home: "Forest and grassland", scene: "meadow", sound: "Bleat (varies by species)", say: "Bleat!", pitch: 1.4 },
  { k: "wolf", name: "Wolf", baby: "Pup", home: "Den and wilderness habitats", scene: "night", sound: "Howl!", say: "Howl! Awooooo!", pitch: 0.5 }
];

const WELCOME = {
  title: "WELCOME TO THE WILD",
  paras: [
    "Hello, little explorers!",
    "Are you ready for an exciting adventure?",
    "Today, we are going to visit the wonderful world of wild animals. We will meet big animals, small animals, animal families, and adorable baby animals.",
    "We will listen, learn, count, play games, and answer fun questions.",
    "Let's begin our adventure!"
  ],
  activity: "Interactive Activity: Tap the animal picture to hear its name."
};

const COVER = {
  title: "My First Wild Animals Book",
  tagline: "Let's Explore the Wonderful World of Wild Animals!",
  lines: [
    "Meet amazing animals and their adorable babies.",
    "Learn their names, homes, food, sounds and interesting facts."
  ]
};

/* q: question, c: choices (first one is correct), shown in a shuffled order */
const STORIES = [
  {
    n: 1, k: "lion", title: "STORY 1: LEO THE LION", head: "Meet Leo!", adult: "Leo", babyName: "Lenny",
    paras: [
      "Leo is a big, beautiful lion. He has golden fur and a thick, fluffy mane around his head.",
      "He lives in the grasslands of Africa. He walks proudly and has a loud roar.",
      "Leo is called the King of the Jungle.",
      "One sunny morning, Leo heard a tiny sound.",
      "\"Roar! Who is there?\" asked Leo.",
      "It was his little cub, Lenny!",
      "Lenny wanted to explore the grassland. Leo smiled and said, \"Stay close to me, little one. The world is full of wonderful things to discover!\"",
      "Together, they walked through the golden grass."
    ],
    learn: [["Animal", "Lion"], ["Baby", "Cub"], ["Home", "Grassland"], ["Food", "Meat"], ["Sound", "Roar!"]],
    fact: "A lion's mane makes it look bigger and stronger.",
    qs: [
      { q: "What is a baby lion called?", c: ["Cub", "Calf", "Foal"] },
      { q: "What sound does a lion make?", c: ["Roar!", "Quack!", "Moo!"] },
      { q: "What colour is Leo's fur?", c: ["Golden", "Blue", "Green"] }
    ],
    activity: "Count the lion cubs in the picture.", act: { type: "tapcount", what: "lion cubs" }
  },
  {
    n: 2, k: "elephant", title: "STORY 2: ELLIE THE ELEPHANT", head: "Meet Ellie!", adult: "Ellie", babyName: "Eli",
    paras: [
      "Ellie is a huge and gentle elephant. She has big ears, four strong legs, and a long trunk.",
      "She lives in forests and grasslands.",
      "Ellie uses her trunk to drink water, pick up food, and spray water over her body.",
      "One day, Ellie found a little elephant near a waterhole.",
      "\"Hello, little one!\" she said.",
      "The baby elephant was called Eli.",
      "Eli loved playing in the water. Ellie gently sprayed water into the air, and Eli happily splashed around.",
      "They had a wonderful day together!"
    ],
    learn: [["Animal", "Elephant"], ["Baby", "Calf"], ["Home", "Forest and grassland"], ["Food", "Grass, leaves, and fruit"], ["Sound", "Trumpet!"]],
    fact: "An elephant uses its trunk to smell, breathe, drink, and pick things up.",
    qs: [
      { q: "What is a baby elephant called?", c: ["Calf", "Foal", "Kit"] },
      { q: "What does an elephant use to drink water?", c: ["Its trunk", "Its tail", "Its ears"] },
      { q: "How many legs does Ellie have?", c: ["Four", "Two", "Six"] }
    ],
    activity: "Find and count three elephants.", act: { type: "findelephants" }
  },
  {
    n: 3, k: "tiger", title: "STORY 3: TARA THE TIGER", head: "Meet Tara!", adult: "Tara", babyName: "Timi",
    paras: [
      "Tara is a beautiful tiger with orange fur and black stripes.",
      "She lives in forests and grasslands in parts of Asia.",
      "Tara is a strong animal. She can run, jump, and swim.",
      "One afternoon, Tara's little cub, Timi, came out to play.",
      "Timi looked at his mother's stripes.",
      "\"Mummy, why do we have stripes?\" he asked.",
      "Tara smiled. \"Our stripes help us blend into the tall grass and shadows.\"",
      "Timi was excited to learn something new!"
    ],
    learn: [["Animal", "Tiger"], ["Baby", "Cub"], ["Home", "Forest"], ["Food", "Meat"], ["Sound", "Growl!"]],
    fact: "Every tiger has its own unique stripe pattern.",
    qs: [
      { q: "What colour is a tiger?", c: ["Orange with black stripes", "Purple with dots", "Green"] },
      { q: "What is a baby tiger called?", c: ["Cub", "Pup", "Fawn"] },
      { q: "What do tiger stripes look like?", c: ["Black stripes on orange fur", "Pink spots", "Blue squares"] }
    ],
    activity: "Match the tiger with its cub.", act: { type: "match", adult: "tiger", baby: "tiger", others: ["lion", "bear", "fox"] }
  },
  {
    n: 4, k: "zebra", title: "STORY 4: ZIGGY THE ZEBRA", head: "Meet Ziggy!", adult: "Ziggy", babyName: "Zuzu",
    paras: [
      "Ziggy is a friendly zebra with beautiful black and white stripes.",
      "He lives in the African grasslands.",
      "Ziggy loves running with his friends and eating fresh grass.",
      "One morning, his little foal, Zuzu, wanted to play hide-and-seek.",
      "Zuzu hid behind a bush.",
      "\"Where are you, Zuzu?\" called Ziggy.",
      "Zuzu's black and white stripes peeked out from behind the bush!",
      "Ziggy laughed. \"I can see you, little one!\"",
      "They ran happily across the grassland."
    ],
    learn: [["Animal", "Zebra"], ["Baby", "Foal"], ["Home", "Grassland"], ["Food", "Grass"], ["Sound", "Bray!"]],
    fact: "A zebra's stripe pattern is unique, just like a fingerprint.",
    qs: [
      { q: "Which two colours does a zebra have?", c: ["Black and white", "Red and blue", "Green and yellow"] },
      { q: "What is a baby zebra called?", c: ["Foal", "Cub", "Kit"] },
      { q: "Where does Ziggy live?", c: ["African grasslands", "In the ocean", "On an iceberg"] }
    ],
    activity: "Colour the zebra using black and white.", act: { type: "colour", animal: "zebra" }
  },
  {
    n: 5, k: "fox", title: "STORY 5: FIONA THE FOX", head: "Meet Fiona!", adult: "Fiona", babyName: "Finn",
    paras: [
      "Fiona is a clever fox with orange-red fur, pointed ears, and a bushy tail.",
      "She lives in forests, grasslands, and other habitats.",
      "Fiona loves exploring and searching for food.",
      "One day, her little kit, Finn, saw a butterfly.",
      "\"Look, Mummy! A beautiful butterfly!\" he said.",
      "Fiona smiled. \"Nature is full of wonderful surprises.\"",
      "They quietly watched the butterfly fly from flower to flower."
    ],
    learn: [["Animal", "Fox"], ["Baby", "Kit"], ["Home", "Forest or den"], ["Food", "Small animals, insects, and fruit"], ["Sound", "Bark!"]],
    fact: "Foxes have excellent hearing.",
    qs: [
      { q: "What is a baby fox called?", c: ["Kit", "Calf", "Pup"] },
      { q: "What colour is Fiona?", c: ["Orange-red", "Blue", "Pink"] },
      { q: "What did Finn see?", c: ["A butterfly", "A fish", "A rocket"] }
    ],
    activity: "Find the fox hiding in the forest picture.", act: { type: "hide", who: "fox" }
  },
  {
    n: 6, k: "bear", title: "STORY 6: BENNY THE BEAR", head: "Meet Benny!", adult: "Benny", babyName: "Bobby",
    paras: [
      "Benny is a big, furry bear. He has strong legs and a round body.",
      "Bears live in different habitats, including forests and mountains.",
      "Benny loves looking for berries, plants, insects, and other food.",
      "One day, Benny's little cub, Bobby, found a colourful butterfly.",
      "Bobby followed it carefully.",
      "\"Wait, Bobby!\" said Benny. \"Always stay close to your family.\"",
      "Bobby returned to his father, and they continued exploring together."
    ],
    learn: [["Animal", "Bear"], ["Baby", "Cub"], ["Home", "Forest or mountain habitat"], ["Food", "Plants, berries, insects, and other foods"], ["Sound", "Growl!"]],
    fact: "Different bear species eat different kinds of food.",
    qs: [
      { q: "What is a baby bear called?", c: ["Cub", "Foal", "Fawn"] },
      { q: "What food does Benny enjoy?", c: ["Berries", "Pizza", "Cookies"] },
      { q: "Where do bears live?", c: ["Forests and mountains", "In the sea", "In a house"] }
    ],
    activity: "Help Bobby find his way back to Benny through a simple maze.", act: { type: "maze" }
  },
  {
    n: 7, k: "monkey", title: "STORY 7: MONKEY MIMO", head: "Meet Mimo!", adult: "Mimo", babyName: "Mimi",
    paras: [
      "Mimo is a playful monkey. He has a long tail, strong arms, and clever hands.",
      "He lives in tropical forests.",
      "Mimo loves climbing trees and eating fruit.",
      "One morning, his baby monkey, Mimi, tried to climb a small branch.",
      "\"Hold on tightly!\" said Mimo.",
      "Mimi climbed slowly and reached her father.",
      "\"Well done!\" Mimo cheered.",
      "Then they enjoyed some sweet bananas together."
    ],
    learn: [["Animal", "Monkey"], ["Baby", "Infant"], ["Home", "Forest"], ["Food", "Fruit, leaves, and other foods"], ["Sound", "Chatter!"]],
    fact: "Many monkeys use their hands to hold food and climb.",
    qs: [
      { q: "What is a baby monkey called?", c: ["Infant", "Calf", "Pup"] },
      { q: "What fruit did Mimo and Mimi eat?", c: ["Bananas", "Cake", "Fish"] },
      { q: "What do monkeys use to climb?", c: ["Hands and arms", "Wings", "Fins"] }
    ],
    activity: "Count the bananas from 1 to 5.", act: { type: "bananas" }
  },
  {
    n: 8, k: "giraffe", title: "STORY 8: GIGI THE GIRAFFE", head: "Meet Gigi!", adult: "Gigi", babyName: "Gino",
    paras: [
      "Gigi is a very tall giraffe. She has a long neck, long legs, and beautiful brown patches.",
      "She lives in African grasslands and open woodlands.",
      "Gigi loves eating leaves from tall trees.",
      "One day, her baby calf, Gino, tried to reach a leaf.",
      "He stretched his little neck.",
      "\"Keep trying!\" said Gigi.",
      "Gino stretched again and finally reached a delicious green leaf.",
      "\"Wonderful!\" said Gigi."
    ],
    learn: [["Animal", "Giraffe"], ["Baby", "Calf"], ["Home", "Grassland and woodland"], ["Food", "Leaves"], ["Sound", "Usually quiet; giraffes can make several soft sounds."]],
    fact: "Giraffes are the tallest land animals.",
    qs: [
      { q: "Which animal has a very long neck?", c: ["Giraffe", "Fox", "Wolf"] },
      { q: "What is a baby giraffe called?", c: ["Calf", "Cub", "Pup"] },
      { q: "What does Gigi eat?", c: ["Leaves", "Fish", "Meat"] }
    ],
    activity: "Compare the heights of the giraffe and other animals.", act: { type: "heights" }
  },
  {
    n: 9, k: "deer", title: "STORY 9: DEE DEE THE DEER", head: "Meet Dee Dee!", adult: "Dee Dee", babyName: "Daisy",
    paras: [
      "Dee Dee is a gentle deer. She has slender legs and soft brown fur.",
      "Some male deer have beautiful antlers.",
      "Deer live in forests, grasslands, and other habitats.",
      "Dee Dee's little fawn, Daisy, loved jumping over tiny plants.",
      "One day, Daisy heard a bird singing.",
      "She stopped and listened carefully.",
      "\"Nature has beautiful music,\" said Dee Dee.",
      "They walked quietly through the green forest."
    ],
    learn: [["Animal", "Deer"], ["Baby", "Fawn"], ["Home", "Forest and grassland"], ["Food", "Grass, leaves, and plants"], ["Sound", "Bellow or bleat, depending on the species."]],
    fact: "Young deer are called fawns.",
    qs: [
      { q: "What is a baby deer called?", c: ["Fawn", "Kit", "Pup"] },
      { q: "Where do deer live?", c: ["Forests and grasslands", "Under the sea", "In the sky"] },
      { q: "What does a deer eat?", c: ["Grass, leaves, and plants", "Fish and chips", "Ice cream"] }
    ],
    activity: "Find the hidden fawn in the forest.", act: { type: "hide", who: "fawn" }
  },
  {
    n: 10, k: "wolf", title: "STORY 10: WOLFY THE WOLF", head: "Meet Wolfy!", adult: "Wolfy", babyName: "Wally",
    paras: [
      "Wolfy is a wild animal with thick fur, sharp ears, and strong legs.",
      "Wolves live in groups called packs.",
      "They communicate with howls, body language, and other sounds.",
      "Wolfy's little pup, Wally, loved listening to the sounds of the forest.",
      "One evening, Wolfy lifted his head and howled.",
      "\"Awooooo!\"",
      "Wally tried to howl too.",
      "\"Awoo!\"",
      "Wolfy smiled. They stayed close to their pack as the moon shone above the forest."
    ],
    learn: [["Animal", "Wolf"], ["Baby", "Pup"], ["Home", "Forest, mountains, and other habitats"], ["Food", "Meat"], ["Sound", "Howl!"]],
    fact: "Wolves are social animals and often live in family groups called packs.",
    qs: [
      { q: "What is a baby wolf called?", c: ["Pup", "Calf", "Foal"] },
      { q: "What sound does a wolf make?", c: ["Howl", "Quack", "Moo"] },
      { q: "What is a group of wolves called?", c: ["A pack", "A bag", "A box"] }
    ],
    activity: "Match the wolf with its pup.", act: { type: "match", adult: "wolf", baby: "wolf", others: ["fox", "deer", "bear"] }
  }
];

const RIDDLES = [
  { t: "I am the king of the jungle. I have a big mane. Who am I?", a: "lion", opts: ["lion", "bear", "fox"] },
  { t: "I have a long trunk and big ears. Who am I?", a: "elephant", opts: ["monkey", "elephant", "deer"] },
  { t: "I have a very long neck. Who am I?", a: "giraffe", opts: ["giraffe", "wolf", "tiger"] },
  { t: "I have black and white stripes. Who am I?", a: "zebra", opts: ["fox", "lion", "zebra"] },
  { t: "I howl at the moon. Who am I?", a: "wolf", opts: ["wolf", "elephant", "monkey"] }
];

const COUNTS = [
  { k: "lion", n: 3, plural: "lions" },
  { k: "elephant", n: 4, plural: "elephants" },
  { k: "monkey", n: 5, plural: "monkeys" },
  { k: "giraffe", n: 2, plural: "giraffes" },
  { k: "zebra", n: 6, plural: "zebras" }
];

const QUIZ = [
  { q: "Which animal is known as the king of the jungle?", o: ["Elephant", "Lion", "Zebra"], a: 1 },
  { q: "What is a baby elephant called?", o: ["Calf", "Cub", "Foal"], a: 0 },
  { q: "Which animal has a very long neck?", o: ["Fox", "Bear", "Giraffe"], a: 2 },
  { q: "Which animal has black and white stripes?", o: ["Zebra", "Lion", "Deer"], a: 0 },
  { q: "What is a baby deer called?", o: ["Kit", "Fawn", "Pup"], a: 1 },
  { q: "Which animal is famous for howling?", o: ["Wolf", "Elephant", "Monkey"], a: 0 },
  { q: "What is a baby lion called?", o: ["Calf", "Cub", "Foal"], a: 1 },
  { q: "Which animal loves climbing trees?", o: ["Monkey", "Zebra", "Giraffe"], a: 0 },
  { q: "What is a baby zebra called?", o: ["Kit", "Pup", "Foal"], a: 2 },
  { q: "Where do wild animals live?", o: ["Only in houses", "In natural habitats", "Only in schools"], a: 1 }
];
const QUIZ_KEY = ["B — Lion", "A — Calf", "C — Giraffe", "A — Zebra", "B — Fawn", "A — Wolf", "B — Cub", "A — Monkey", "C — Foal", "B — In natural habitats"]
  .map((s) => s.replace(" — ", " — "));

const WORDS = [
  ["Wild", "Wild animals live in nature, not in houses.", "tiger"],
  ["Animal", "A living creature that moves and eats food.", "elephant"],
  ["Forest", "A big place with lots of trees.", "scene:forest"],
  ["Grassland", "A big, open place with lots of grass.", "scene:savanna"],
  ["Jungle", "A thick, green forest full of plants.", "scene:jungle"],
  ["Baby", "A very young animal.", "deer:baby"],
  ["Cub", "A baby lion, tiger or bear.", "lion:baby"],
  ["Calf", "A baby elephant or giraffe.", "elephant:baby"],
  ["Foal", "A baby zebra.", "zebra:baby"],
  ["Fawn", "A baby deer.", "deer:baby"],
  ["Den", "A safe home where some animals rest.", "scene:den"],
  ["Roar", "The loud sound a lion makes.", "lion"],
  ["Growl", "A low, rumbly sound.", "bear"],
  ["Howl", "The long, loud sound a wolf makes.", "wolf"],
  ["Trunk", "An elephant's long nose.", "elephant"],
  ["Stripes", "Long lines of colour, like a tiger or a zebra has.", "zebra"],
  ["Mane", "The thick, fluffy fur around a lion's head.", "lion"],
  ["Tail", "The part at the back of an animal's body.", "monkey"],
  ["Fur", "Soft hair that covers an animal's body.", "fox"],
  ["Habitat", "The natural home where an animal lives.", "scene:meadow"]
];

const PROTECT = [
  "Love animals.",
  "Respect nature.",
  "Keep forests clean.",
  "Never disturb wild animals.",
  "Protect wildlife and their homes."
];

const GOODBYE = [
  "Well done, Little Explorer!",
  "You have met ten wonderful wild animals and learned about their babies, homes, sounds and habitats.",
  "Keep learning, keep exploring and always be kind to animals!",
  "Goodbye, and see you on your next adventure!"
];

const CERT = {
  title: "LITTLE WILD ANIMAL EXPLORER",
  presented: "This certificate is proudly presented to:",
  for: "For completing My First Wild Animals Book and learning about wild animals and their babies.",
  congrats: "Congratulations, Little Explorer!"
};
