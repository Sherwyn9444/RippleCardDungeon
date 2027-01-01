const questions = [
    {
        name: "Complete House",
        question: "What kind of room has no doors or windows?",
        difficulty: "Easy",
        answers: ["A bathroom", "A mushroom", "A classroom", "A bedroom"],
        correct_answer: "A mushroom",
        explanation: "A mushroom has the word 'room' in its name, but it's not an actual room in a house."
    },
    {
        name: "The Invisible Clock",
        question: "What has hands but cannot clap?",
        difficulty: "Easy",
        answers: ["A robot", "A clock", "A mannequin", "A statue"],
        correct_answer: "A clock",
        explanation: "A clock has hands that point to the time, but they can't clap."
    },
    {
        name: "The Never-Ending Calendar",
        question: "How many months have 28 days?",
        difficulty: "Easy",
        answers: ["1", "2", "6", "12"],
        correct_answer: "12",
        explanation: "Every month has at least 28 days, even though some months have more."
    },
    {
        name: "The Tired Bicycle",
        question: "Why did the bicycle fall over?",
        difficulty: "Easy",
        answers: ["It was tired", "It lost its balance", "It was broken", "It got dizzy"],
        correct_answer: "It was tired",
        explanation: "It's a play on words. A bicycle has two tires, so it was 'two-tired'!"
    },
    {
        name: "The Fake Pasta",
        question: "What do you call a fake noodle?",
        difficulty: "Easy",
        answers: ["An impasta", "A fraud-ucine", "A sham-ramen", "A fake spaghetti"],
        correct_answer: "An impasta",
        explanation: "'Impasta' sounds like 'imposter', someone pretending to be something they're not."
    },
    {
        name: "The Toothless Bear",
        question: "What do you call a bear with no teeth?",
        difficulty: "Easy",
        answers: ["A gummy bear", "A teddy bear", "A sleepy bear", "A polar bear"],
        correct_answer: "A gummy bear",
        explanation: "It's a reference to gummy bear candies, which are soft and have no teeth."
    },
    {
        name: "The Drying Machine",
        question: "What gets wetter the more it dries?",
        difficulty: "Easy",
        answers: ["A sponge", "A towel", "A bathtub", "A cloud"],
        correct_answer: "A towel",
        explanation: "A towel absorbs water from whatever it dries, making the towel itself wetter."
    },
    {
        name: "The Foot Problem",
        question: "Why can't your nose be 12 inches long?",
        difficulty: "Easy",
        answers: ["Because it would be a foot", "Because it would be too heavy", "Because it would fall off", "Because it would touch the ground"],
        correct_answer: "Because it would be a foot",
        explanation: "12 inches equals one foot, so a 12-inch nose would technically be a foot!"
    },
    {
        name: "The Eggless Rooster",
        question: "If a rooster lays an egg on a roof, which side will the egg roll down?",
        difficulty: "Easy",
        answers: ["Left", "Right", "Neither", "Roosters don't lay eggs"],
        correct_answer: "Roosters don't lay eggs",
        explanation: "A rooster is a male chicken, so it cannot lay eggs."
    },
    {
        name: "The Second Winner",
        question: "If you pass the person in second place during a race, what position are you in?",
        difficulty: "Medium",
        answers: ["First place", "Second place", "Third place", "Last place"],
        correct_answer: "Second place",
        explanation: "You take the position of the person you passed. You are now second, not first."
    },
    {
        name: "The Garbage Flyer",
        question: "What has four wheels and flies?",
        difficulty: "Easy",
        answers: ["An airplane", "A garbage truck", "A race car", "A flying bicycle"],
        correct_answer: "A garbage truck",
        explanation: "Garbage trucks have four wheels, and flies are often attracted to garbage."
    },
    {
        name: "The Missing Survivors",
        question: "A plane crashes on the border of two countries. Where do they bury the survivors?",
        difficulty: "Medium",
        answers: ["Country A", "Country B", "At the border", "They don't bury survivors"],
        correct_answer: "They don't bury survivors",
        explanation: "Survivors are alive, so there's no reason to bury them!"
    },
    {
        name: "The Stolen Cheese",
        question: "What do you call cheese that isn't yours?",
        difficulty: "Easy",
        answers: ["Nacho cheese", "Fake cheese", "Borrowed cheese", "Stolen cheddar"],
        correct_answer: "Nacho cheese",
        explanation: "'Nacho' sounds like 'not your', so it's nacho cheese!"
    },
    {
        name: "The Mountain Mystery",
        question: "Before Mount Everest was discovered, what was the tallest mountain in the world?",
        difficulty: "Medium",
        answers: ["K2", "Mount Kilimanjaro", "Mount Everest", "Mount Fuji"],
        correct_answer: "Mount Everest",
        explanation: "Mount Everest was already the tallest mountain before people discovered it. Discovering something doesn't change its existence."
    },
    {
        name: "The Farmer's Math",
        question: "A farmer has 17 sheep. All but 9 run away. How many sheep are left?",
        difficulty: "Easy",
        answers: ["8", "9", "17", "0"],
        correct_answer: "9",
        explanation: "'All but 9' means every sheep except 9 ran away. So 9 sheep remain."
    },
    {
        name: "The Corner Traveler",
        question: "What can travel around the world while staying in one corner?",
        difficulty: "Medium",
        answers: ["A satellite", "A stamp", "A passport", "A postcard"],
        correct_answer: "A stamp",
        explanation: "A stamp stays in the corner of an envelope while the envelope travels around the world."
    },
    {
        name: "The Problematic Book",
        question: "Why did the math book look sad?",
        difficulty: "Easy",
        answers: ["It failed an exam", "It had too many problems", "Nobody read it", "It lost its numbers"],
        correct_answer: "It had too many problems",
        explanation: "Math books contain mathematical problems, but the phrase also suggests personal troubles."
    },
    {
        name: "The Two Apples",
        question: "You have 5 apples and take away 2. How many apples do you have?",
        difficulty: "Easy",
        answers: ["2", "3", "5", "7"],
        correct_answer: "2",
        explanation: "You took away 2 apples, so those are the 2 apples you now have."
    },
    {
        name: "The Clockwork Hands",
        question: "What has a face and two hands but no arms or legs?",
        difficulty: "Easy",
        answers: ["A doll", "A clock", "A painting", "A mannequin"],
        correct_answer: "A clock",
        explanation: "A clock has a face (the dial) and two hands (hour and minute hands), but no actual limbs."
    },
    {
        name: "The Vestigator",
        question: "What do you call an alligator wearing a vest?",
        difficulty: "Easy",
        answers: ["An investigator", "A fashionable reptile", "A crocodile businessman", "A vestigator"],
        correct_answer: "An investigator",
        explanation: "'Investigator' sounds like 'in-vest-igator', combining the word vest with alligator."
    },
    {
        name: "The Hungry Computer",
        question: "Why was the computer hungry?",
        difficulty: "Easy",
        answers: [
            "It lost its memory",
            "It needed more bytes",
            "It ate its keyboard",
            "It ran out of power"
        ],
        correct_answer: "It needed more bytes",
        explanation: "A computer uses bytes to store data, while humans eat bites of food. It's a play on words!"
    },
    {
        name: "The Quiet Ocean",
        question: "What did the ocean say to the beach?",
        difficulty: "Easy",
        answers: [
            "Nothing, it just waved",
            "Hello, sand!",
            "You're beautiful",
            "Stop getting wet"
        ],
        correct_answer: "Nothing, it just waved",
        explanation: "Ocean waves look like the ocean is waving hello!"
    },
    {
        name: "The Broken Pencil",
        question: "Why was the pencil disappointed?",
        difficulty: "Easy",
        answers: [
            "It couldn't draw attention",
            "It was pointless",
            "It lost its color",
            "Nobody sharpened it"
        ],
        correct_answer: "It was pointless",
        explanation: "A broken pencil has no usable point, and being pointless also means having no purpose."
    },
    {
        name: "The Cold Calculator",
        question: "Why was the calculator always so calm?",
        difficulty: "Easy",
        answers: [
            "It had no feelings",
            "It knew how to keep its cool",
            "It was turned off",
            "It never made mistakes"
        ],
        correct_answer: "It knew how to keep its cool",
        explanation: "Keeping your cool means staying calm, even though a calculator doesn't actually feel emotions."
    },
    {
        name: "The Invisible Man",
        question: "What is something you can hold without ever touching it?",
        difficulty: "Medium",
        answers: [
            "A balloon",
            "Your breath",
            "A shadow",
            "A cloud"
        ],
        correct_answer: "Your breath",
        explanation: "You can hold your breath by temporarily stopping yourself from breathing."
    },
    {
        name: "The Expensive Dinner",
        question: "What has a head, a tail, but no body?",
        difficulty: "Easy",
        answers: [
            "A snake",
            "A coin",
            "A dragon",
            "A lizard"
        ],
        correct_answer: "A coin",
        explanation: "Coins have a heads side and a tails side, but obviously no actual body."
    },
    {
        name: "The Forgetful Thief",
        question: "What can you steal without anyone noticing?",
        difficulty: "Medium",
        answers: [
            "A wallet",
            "Someone's attention",
            "A bicycle",
            "A sandwich"
        ],
        correct_answer: "Someone's attention",
        explanation: "You can steal someone's attention by making them focus on you without physically taking anything."
    },
    {
        name: "The Endless Hole",
        question: "What gets bigger the more you take away from it?",
        difficulty: "Medium",
        answers: [
            "A bank account",
            "A hole",
            "A balloon",
            "A mountain"
        ],
        correct_answer: "A hole",
        explanation: "The more dirt you remove from a hole, the bigger the hole becomes."
    },
    {
        name: "The Hungry Dictionary",
        question: "Which word is always spelled incorrectly?",
        difficulty: "Easy",
        answers: [
            "Wrong",
            "Incorrectly",
            "Mistake",
            "Misspelled"
        ],
        correct_answer: "Incorrectly",
        explanation: "The question asks which word is spelled 'incorrectly'. The word itself is literally spelled I-N-C-O-R-R-E-C-T-L-Y."
    },
    {
        name: "The One-Eyed Potato",
        question: "What has one eye but cannot see?",
        difficulty: "Easy",
        answers: [
            "A potato",
            "A needle",
            "A pirate",
            "A camera"
        ],
        correct_answer: "A needle",
        explanation: "The hole at the top of a needle where the thread passes through is called its eye."
    },
    {
        name: "The Lazy River",
        question: "What runs but never walks?",
        difficulty: "Easy",
        answers: [
            "A dog",
            "A river",
            "A marathon runner",
            "A clock"
        ],
        correct_answer: "A river",
        explanation: "Water in a river is described as running, even though it doesn't have legs."
    },
    {
        name: "The Talking Wall",
        question: "What has ears but cannot hear?",
        difficulty: "Easy",
        answers: [
            "A rabbit",
            "A cornfield",
            "A telephone",
            "A dog"
        ],
        correct_answer: "A cornfield",
        explanation: "Corn grows in ears, but those ears cannot hear anything."
    },
    {
        name: "The Unpaid Worker",
        question: "What works all day but never gets tired or paid?",
        difficulty: "Easy",
        answers: [
            "A robot",
            "A clock",
            "A teacher",
            "A businessman"
        ],
        correct_answer: "A clock",
        explanation: "A clock works continuously by keeping time, but it doesn't need rest or a salary."
    },
    {
        name: "The Invisible Food",
        question: "What kind of food is always sad?",
        difficulty: "Easy",
        answers: [
            "Blueberries",
            "Crying onions",
            "A broken egg",
            "A lonely sandwich"
        ],
        correct_answer: "Blueberries",
        explanation: "Blue is commonly associated with feeling sad, and blueberries are literally blue."
    },
    {
        name: "The Paper Thief",
        question: "What has many keys but cannot open a single door?",
        difficulty: "Easy",
        answers: [
            "A locksmith",
            "A piano",
            "A security guard",
            "A keychain"
        ],
        correct_answer: "A piano",
        explanation: "A piano has many keys, but they are musical keys, not keys for unlocking doors."
    },
    {
        name: "The Invisible Bridge",
        question: "What can you break without touching it?",
        difficulty: "Easy",
        answers: [
            "A glass",
            "A promise",
            "A plate",
            "A window"
        ],
        correct_answer: "A promise",
        explanation: "A promise can be broken simply by failing to keep your word."
    },
    {
        name: "The Unlucky Driver",
        question: "What goes up and down but never moves?",
        difficulty: "Easy",
        answers: [
            "An elevator",
            "A staircase",
            "A seesaw",
            "A roller coaster"
        ],
        correct_answer: "A staircase",
        explanation: "A staircase goes up and down between floors, but the staircase itself stays in place."
    },
    {
        name: "The Shy Mirror",
        question: "What can you see once in a minute, twice in a moment, but never in a thousand years?",
        difficulty: "Medium",
        answers: [
            "The letter M",
            "The sun",
            "Your reflection",
            "The moon"
        ],
        correct_answer: "The letter M",
        explanation: "The letter M appears once in 'minute', twice in 'moment', and not at all in 'a thousand years'."
    },
    {
        name: "The Hungry Calendar",
        question: "What eats everything but never gets full?",
        difficulty: "Medium",
        answers: [
            "A monster",
            "Time",
            "A black hole",
            "A vacuum cleaner"
        ],
        correct_answer: "Time",
        explanation: "Time consumes everything eventually. It's a poetic way of saying nothing lasts forever."
    },
    {
        name: "The Confused Barber",
        question: "What goes around the world but stays in the same spot?",
        difficulty: "Easy",
        answers: [
            "A satellite",
            "A clock hand",
            "A spinning globe",
            "A traveler"
        ],
        correct_answer: "A clock hand",
        explanation: "A clock hand goes around the clock face repeatedly but remains attached to the same center point."
    },
    {
        name: "The Unbreakable Glass",
        question: "What is easy to lift but hard to throw?",
        difficulty: "Medium",
        answers: [
            "A feather",
            "A balloon",
            "A piano",
            "A shadow"
        ],
        correct_answer: "A feather",
        explanation: "A feather is extremely light to lift, but throwing it accurately is difficult because it floats and moves with the air."
    },
    {
        name: "The Sleepy Shoe",
        question: "What has a sole but no soul?",
        difficulty: "Easy",
        answers: [
            "A shoe",
            "A ghost",
            "A person",
            "A fish"
        ],
        correct_answer: "A shoe",
        explanation: "A shoe has a sole on its bottom, while a soul is associated with a living being."
    },
    {
        name: "The Invisible Fence",
        question: "What can fill an entire room without taking up any space?",
        difficulty: "Easy",
        answers: [
            "A giant balloon",
            "Light",
            "Furniture",
            "Smoke"
        ],
        correct_answer: "Light",
        explanation: "Light can illuminate an entire room without occupying physical space like an object."
    },
    {
        name: "The Lonely Island",
        question: "What has cities but no houses, forests but no trees, and rivers but no water?",
        difficulty: "Medium",
        answers: [
            "A dream",
            "A map",
            "A painting",
            "A video game"
        ],
        correct_answer: "A map",
        explanation: "A map shows symbols and drawings representing cities, forests, and rivers rather than the actual places."
    },
    {
        name: "The Dangerous Smile",
        question: "What has teeth but cannot bite?",
        difficulty: "Easy",
        answers: [
            "A shark",
            "A comb",
            "A crocodile",
            "A wolf"
        ],
        correct_answer: "A comb",
        explanation: "A comb has teeth, but they are the little pointed parts used to arrange hair."
    },
    {
        name: "The Impossible Answer",
        question: "What question can you never answer yes to honestly?",
        difficulty: "Medium",
        answers: [
            "Are you hungry?",
            "Are you sleeping?",
            "Do you like pizza?",
            "Are you happy?"
        ],
        correct_answer: "Are you sleeping?",
        explanation: "If you're actually sleeping, you cannot consciously answer the question."
    },
    {
        name: "The Noisy Silence",
        question: "What gets louder the more you take away from it?",
        difficulty: "Medium",
        answers: [
            "A radio",
            "Silence",
            "A drum",
            "An alarm"
        ],
        correct_answer: "Silence",
        explanation: "The less noise there is, the more noticeable the silence becomes. It's a play on perception rather than literal volume."
    },
    {
        name: "The Hungry Hole",
        question: "What has a mouth but never eats?",
        difficulty: "Easy",
        answers: [
            "A river",
            "A baby",
            "A monster",
            "A crocodile"
        ],
        correct_answer: "A river",
        explanation: "A river mouth is where a river flows into another body of water, not an actual mouth."
    },
    {
        name: "The Unpaid Actor",
        question: "What can play but has no toys, and can run but has no legs?",
        difficulty: "Medium",
        answers: [
            "A computer",
            "A playground",
            "A television",
            "A river"
        ],
        correct_answer: "A computer",
        explanation: "A computer can play games and run programs, even though it has no legs or physical toys."
    },
    {
        name: "The Last Laugh",
        question: "Why don't skeletons fight each other?",
        difficulty: "Easy",
        answers: [
            "They're too scared",
            "They don't have the guts",
            "They're too weak",
            "They have no weapons"
        ],
        correct_answer: "They don't have the guts",
        explanation: "Skeletons don't have internal organs, including guts. The phrase 'don't have the guts' also means lacking courage."
    }
];

export default questions;