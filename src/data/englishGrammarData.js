const questions = [
  {
    id: 1,
    level: "Beginner",
    category: "To Be",
    question: "I ___ a student.",
    options: ["am", "is", "are", "be"],
    correctAnswer: 0,
    explanation: "We use 'am' with the subject 'I'."
  },
  {
    id: 2,
    level: "Beginner",
    category: "To Be",
    question: "She ___ my sister.",
    options: ["am", "is", "are", "be"],
    correctAnswer: 1,
    explanation: "We use 'is' with he, she and it."
  },
  {
    id: 3,
    level: "Beginner",
    category: "To Be",
    question: "They ___ from England.",
    options: ["is", "am", "are", "be"],
    correctAnswer: 2,
    explanation: "We use 'are' with they."
  },
  {
    id: 4,
    level: "Beginner",
    category: "To Be",
    question: "He ___ a doctor.",
    options: ["are", "am", "is", "be"],
    correctAnswer: 2,
    explanation: "We use 'is' with he."
  },
  {
    id: 5,
    level: "Beginner",
    category: "To Be",
    question: "We ___ happy today.",
    options: ["is", "are", "am", "be"],
    correctAnswer: 1,
    explanation: "We use 'are' with we."
  },
  {
    id: 6,
    level: "Beginner",
    category: "Present Simple",
    question: "I ___ coffee every morning.",
    options: ["drink", "drinks", "drinking", "drank"],
    correctAnswer: 0,
    explanation: "The present simple uses the base verb with 'I'."
  },
  {
    id: 7,
    level: "Beginner",
    category: "Present Simple",
    question: "She ___ English every day.",
    options: ["study", "studies", "studying", "studied"],
    correctAnswer: 1,
    explanation: "With she, the verb takes -s or -es."
  },
  {
    id: 8,
    level: "Beginner",
    category: "Present Simple",
    question: "Tom ___ football on Sundays.",
    options: ["play", "plays", "playing", "played"],
    correctAnswer: 1,
    explanation: "Tom is third-person singular, so 'plays' is correct."
  },
  {
    id: 9,
    level: "Beginner",
    category: "Present Simple",
    question: "We ___ to school by bus.",
    options: ["go", "goes", "going", "went"],
    correctAnswer: 0,
    explanation: "We use the base verb after 'we'."
  },
  {
    id: 10,
    level: "Beginner",
    category: "Present Simple",
    question: "My father ___ in London.",
    options: ["live", "lives", "living", "lived"],
    correctAnswer: 1,
    explanation: "My father is singular, so 'lives' is correct."
  },
  {
    id: 11,
    level: "Beginner",
    category: "Articles",
    question: "I have ___ apple.",
    options: ["a", "an", "the", "no article"],
    correctAnswer: 1,
    explanation: "We use 'an' before a vowel sound."
  },
  {
    id: 12,
    level: "Beginner",
    category: "Articles",
    question: "She is ___ teacher.",
    options: ["a", "an", "the", "no article"],
    correctAnswer: 0,
    explanation: "A singular countable profession normally takes 'a'."
  },
  {
    id: 13,
    level: "Beginner",
    category: "Plural Nouns",
    question: "I have two ___.",
    options: ["book", "books", "bookes", "a book"],
    correctAnswer: 1,
    explanation: "The plural of 'book' is 'books'."
  },
  {
    id: 14,
    level: "Beginner",
    category: "Plural Nouns",
    question: "There are three ___ on the table.",
    options: ["box", "boxs", "boxes", "boxies"],
    correctAnswer: 2,
    explanation: "Words ending in -x usually take -es."
  },
  {
    id: 15,
    level: "Beginner",
    category: "Pronouns",
    question: "Sarah is my friend. ___ is very kind.",
    options: ["He", "She", "It", "They"],
    correctAnswer: 1,
    explanation: "Sarah is female, so we use 'she'."
  },
  {
    id: 16,
    level: "Beginner",
    category: "Pronouns",
    question: "This is my brother. I like ___.",
    options: ["he", "him", "his", "himself"],
    correctAnswer: 1,
    explanation: "After the verb 'like', we need the object pronoun 'him'."
  },
  {
    id: 17,
    level: "Beginner",
    category: "Possessives",
    question: "This is ___ book.",
    options: ["I", "me", "my", "mine"],
    correctAnswer: 2,
    explanation: "'My' is a possessive adjective used before a noun."
  },
  {
    id: 18,
    level: "Beginner",
    category: "Possessives",
    question: "That car belongs to John. It is ___.",
    options: ["he", "his", "him", "John"],
    correctAnswer: 1,
    explanation: "'His' is the possessive pronoun/adjective for John."
  },
  {
    id: 19,
    level: "Beginner",
    category: "There is / There are",
    question: "___ a book on the desk.",
    options: ["There are", "There is", "There be", "There am"],
    correctAnswer: 1,
    explanation: "Use 'there is' with a singular noun."
  },
  {
    id: 20,
    level: "Beginner",
    category: "There is / There are",
    question: "___ five students in the room.",
    options: ["There is", "There are", "There am", "There be"],
    correctAnswer: 1,
    explanation: "Use 'there are' with plural nouns."
  },
  {
    id: 21,
    level: "Beginner",
    category: "Can",
    question: "I ___ swim.",
    options: ["can", "cans", "am can", "can to"],
    correctAnswer: 0,
    explanation: "Modal verb 'can' is followed by the base verb."
  },
  {
    id: 22,
    level: "Beginner",
    category: "Can",
    question: "___ you speak English?",
    options: ["Are", "Do", "Can", "Is"],
    correctAnswer: 2,
    explanation: "Use 'can' to ask about ability."
  },
  {
    id: 23,
    level: "Beginner",
    category: "Prepositions",
    question: "The book is ___ the table.",
    options: ["on", "at", "to", "from"],
    correctAnswer: 0,
    explanation: "We use 'on' for something positioned on a surface."
  },
  {
    id: 24,
    level: "Beginner",
    category: "Prepositions",
    question: "I live ___ London.",
    options: ["at", "on", "in", "to"],
    correctAnswer: 2,
    explanation: "We use 'in' with cities and countries."
  },
  {
    id: 25,
    level: "Beginner",
    category: "Prepositions",
    question: "The meeting starts ___ 9 o'clock.",
    options: ["in", "on", "at", "to"],
    correctAnswer: 2,
    explanation: "Use 'at' with specific clock times."
  },
  {
    id: 26,
    level: "Beginner",
    category: "Present Continuous",
    question: "I ___ TV now.",
    options: ["watch", "am watching", "watches", "watched"],
    correctAnswer: 1,
    explanation: "Present continuous is used for an action happening now."
  },
  {
    id: 27,
    level: "Beginner",
    category: "Present Continuous",
    question: "She ___ dinner at the moment.",
    options: ["cooks", "is cooking", "cook", "cooked"],
    correctAnswer: 1,
    explanation: "'At the moment' indicates present continuous."
  },
  {
    id: 28,
    level: "Beginner",
    category: "Past Simple",
    question: "Yesterday I ___ to the park.",
    options: ["go", "goes", "went", "going"],
    correctAnswer: 2,
    explanation: "'Yesterday' indicates the past simple."
  },
  {
    id: 29,
    level: "Beginner",
    category: "Past Simple",
    question: "She ___ a new phone last week.",
    options: ["buy", "buys", "bought", "buying"],
    correctAnswer: 2,
    explanation: "The past form of 'buy' is 'bought'."
  },
  {
    id: 30,
    level: "Beginner",
    category: "Past Simple",
    question: "We ___ football yesterday.",
    options: ["play", "played", "playing", "plays"],
    correctAnswer: 1,
    explanation: "Regular verbs take -ed in the past simple."
  },
  {
    id: 31,
    level: "Beginner",
    category: "Questions",
    question: "___ do you live?",
    options: ["What", "Where", "Who", "Why"],
    correctAnswer: 1,
    explanation: "'Where' asks about a place."
  },
  {
    id: 32,
    level: "Beginner",
    category: "Questions",
    question: "___ is your name?",
    options: ["Where", "Who", "What", "When"],
    correctAnswer: 2,
    explanation: "'What is your name?' is the standard question."
  },
  {
    id: 33,
    level: "Beginner",
    category: "Questions",
    question: "___ old are you?",
    options: ["How", "What", "Where", "When"],
    correctAnswer: 0,
    explanation: "The correct expression is 'How old'."
  },
  {
    id: 34,
    level: "Beginner",
    category: "Countable Nouns",
    question: "How ___ apples do you have?",
    options: ["much", "many", "any", "some"],
    correctAnswer: 1,
    explanation: "'Many' is used with plural countable nouns."
  },
  {
    id: 35,
    level: "Beginner",
    category: "Uncountable Nouns",
    question: "How ___ water do you drink?",
    options: ["many", "much", "few", "a"],
    correctAnswer: 1,
    explanation: "'Much' is used with uncountable nouns."
  },
  {
    id: 36,
    level: "Beginner",
    category: "Some / Any",
    question: "There are ___ eggs in the fridge.",
    options: ["some", "any", "much", "a"],
    correctAnswer: 0,
    explanation: "We commonly use 'some' in affirmative sentences."
  },
  {
    id: 37,
    level: "Beginner",
    category: "Some / Any",
    question: "There isn't ___ milk.",
    options: ["some", "many", "any", "a"],
    correctAnswer: 2,
    explanation: "'Any' is commonly used in negative sentences."
  },
  {
    id: 38,
    level: "Beginner",
    category: "Imperatives",
    question: "___ the door, please.",
    options: ["Open", "Opens", "Opening", "Opened"],
    correctAnswer: 0,
    explanation: "Imperatives use the base form of the verb."
  },
  {
    id: 39,
    level: "Beginner",
    category: "Adjectives",
    question: "This is a ___ car.",
    options: ["beautiful", "beautifully", "beauty", "beautify"],
    correctAnswer: 0,
    explanation: "An adjective describes a noun."
  },
  {
    id: 40,
    level: "Beginner",
    category: "Adverbs",
    question: "He speaks English ___.",
    options: ["good", "well", "better", "best"],
    correctAnswer: 1,
    explanation: "'Well' is the adverb used to describe how he speaks."
  },
  {
    id: 41,
    level: "Elementary",
    category: "Present Simple",
    question: "My mother ___ breakfast every morning.",
    options: ["make", "makes", "is make", "making"],
    correctAnswer: 1,
    explanation: "Third-person singular subjects take -s."
  },
  {
    id: 42,
    level: "Elementary",
    category: "Present Simple",
    question: "Does he ___ tennis?",
    options: ["plays", "play", "playing", "played"],
    correctAnswer: 1,
    explanation: "After 'does', use the base form."
  },
  {
    id: 43,
    level: "Elementary",
    category: "Present Simple",
    question: "She doesn't ___ meat.",
    options: ["eats", "eat", "eating", "ate"],
    correctAnswer: 1,
    explanation: "After 'doesn't', use the base verb."
  },
  {
    id: 44,
    level: "Elementary",
    category: "Past Simple",
    question: "Did you ___ the film?",
    options: ["watched", "watch", "watching", "watches"],
    correctAnswer: 1,
    explanation: "After 'did', use the base form."
  },
  {
    id: 45,
    level: "Elementary",
    category: "Past Simple",
    question: "They didn't ___ yesterday.",
    options: ["came", "come", "coming", "comes"],
    correctAnswer: 1,
    explanation: "After 'didn't', use the base form."
  },
  {
    id: 46,
    level: "Elementary",
    category: "Future",
    question: "I think it ___ rain tomorrow.",
    options: ["will", "is", "does", "was"],
    correctAnswer: 0,
    explanation: "'Will' is commonly used for predictions."
  },
  {
    id: 47,
    level: "Elementary",
    category: "Future",
    question: "She ___ visit us next week.",
    options: ["will", "does", "did", "has"],
    correctAnswer: 0,
    explanation: "'Will' expresses a future action."
  },
  {
    id: 48,
    level: "Elementary",
    category: "Going To",
    question: "We are ___ buy a new car.",
    options: ["go", "going to", "will to", "going"],
    correctAnswer: 1,
    explanation: "'Be going to' is followed by the base verb."
  },
  {
    id: 49,
    level: "Elementary",
    category: "Comparatives",
    question: "John is ___ than Mike.",
    options: ["tall", "taller", "tallest", "more tall"],
    correctAnswer: 1,
    explanation: "Short adjectives normally take -er for comparisons."
  },
  {
    id: 50,
    level: "Elementary",
    category: "Superlatives",
    question: "This is the ___ building in the city.",
    options: ["tall", "taller", "tallest", "more tall"],
    correctAnswer: 2,
    explanation: "The superlative form of 'tall' is 'the tallest'."
  },
  {
    id: 51,
    level: "Elementary",
    category: "Comparatives",
    question: "English is ___ than I expected.",
    options: ["easy", "easier", "easiest", "more easy"],
    correctAnswer: 1,
    explanation: "The comparative of 'easy' is 'easier'."
  },
  {
    id: 52,
    level: "Elementary",
    category: "Adverbs",
    question: "She runs ___.",
    options: ["quick", "quickly", "quicker", "quickest"],
    correctAnswer: 1,
    explanation: "An adverb describes how an action is performed."
  },
  {
    id: 53,
    level: "Elementary",
    category: "Modal Verbs",
    question: "You ___ wear a seat belt.",
    options: ["should", "can to", "must to", "are"],
    correctAnswer: 0,
    explanation: "'Should' is followed by the base verb."
  },
  {
    id: 54,
    level: "Elementary",
    category: "Modal Verbs",
    question: "You ___ smoke here. It is prohibited.",
    options: ["mustn't", "don't have", "shouldn't to", "can"],
    correctAnswer: 0,
    explanation: "'Mustn't' expresses prohibition."
  },
  {
    id: 55,
    level: "Elementary",
    category: "Modal Verbs",
    question: "You ___ bring an umbrella. It may rain.",
    options: ["should", "mustn't", "can't", "needn't to"],
    correctAnswer: 0,
    explanation: "'Should' can give advice."
  },
  {
    id: 56,
    level: "Elementary",
    category: "Present Perfect",
    question: "I have ___ my homework.",
    options: ["finish", "finished", "finishing", "finishes"],
    correctAnswer: 1,
    explanation: "Present perfect uses have/has + past participle."
  },
  {
    id: 57,
    level: "Elementary",
    category: "Present Perfect",
    question: "She has ___ to Paris twice.",
    options: ["be", "been", "being", "was"],
    correctAnswer: 1,
    explanation: "The past participle of 'be' is 'been'."
  },
  {
    id: 58,
    level: "Elementary",
    category: "Present Perfect",
    question: "Have you ever ___ sushi?",
    options: ["eat", "ate", "eaten", "eating"],
    correctAnswer: 2,
    explanation: "Present perfect requires the past participle 'eaten'."
  },
  {
    id: 59,
    level: "Elementary",
    category: "Present Perfect",
    question: "I haven't seen him ___ Monday.",
    options: ["for", "since", "during", "at"],
    correctAnswer: 1,
    explanation: "'Since' is used with a starting point in time."
  },
  {
    id: 60,
    level: "Elementary",
    category: "Present Perfect",
    question: "We have lived here ___ five years.",
    options: ["since", "for", "from", "at"],
    correctAnswer: 1,
    explanation: "'For' is used with a period of time."
  },
  {
    id: 61,
    level: "Elementary",
    category: "Past Continuous",
    question: "I ___ TV when she called.",
    options: ["watched", "was watching", "watch", "am watching"],
    correctAnswer: 1,
    explanation: "Past continuous describes an ongoing past action."
  },
  {
    id: 62,
    level: "Elementary",
    category: "Past Continuous",
    question: "They ___ dinner at 8 p.m.",
    options: ["were having", "have", "had", "are having"],
    correctAnswer: 0,
    explanation: "Use past continuous for an action in progress at a past time."
  },
  {
    id: 63,
    level: "Elementary",
    category: "Used To",
    question: "I ___ play football when I was young.",
    options: ["used to", "use to", "was used", "using to"],
    correctAnswer: 0,
    explanation: "'Used to' describes past habits or states."
  },
  {
    id: 64,
    level: "Elementary",
    category: "Gerunds",
    question: "I enjoy ___ books.",
    options: ["read", "reading", "to read", "reads"],
    correctAnswer: 1,
    explanation: "'Enjoy' is followed by a gerund."
  },
  {
    id: 65,
    level: "Elementary",
    category: "Infinitives",
    question: "I want ___ English.",
    options: ["learn", "learning", "to learn", "learned"],
    correctAnswer: 2,
    explanation: "'Want' is followed by an infinitive."
  },
  {
    id: 66,
    level: "Elementary",
    category: "Infinitives",
    question: "She decided ___ home.",
    options: ["go", "going", "to go", "went"],
    correctAnswer: 2,
    explanation: "'Decide' is followed by an infinitive."
  },
  {
    id: 67,
    level: "Elementary",
    category: "First Conditional",
    question: "If it rains, we ___ at home.",
    options: ["stay", "will stay", "stayed", "would stay"],
    correctAnswer: 1,
    explanation: "First conditional uses present simple + will."
  },
  {
    id: 68,
    level: "Elementary",
    category: "First Conditional",
    question: "If I have time, I ___ you.",
    options: ["call", "will call", "called", "would call"],
    correctAnswer: 1,
    explanation: "The result clause normally uses 'will'."
  },
  {
    id: 69,
    level: "Elementary",
    category: "Articles",
    question: "I saw ___ interesting film yesterday.",
    options: ["a", "an", "the", "no article"],
    correctAnswer: 1,
    explanation: "Use 'an' before a vowel sound."
  },
  {
    id: 70,
    level: "Elementary",
    category: "Articles",
    question: "The sun is ___ star.",
    options: ["a", "an", "the", "no article"],
    correctAnswer: 0,
    explanation: "'Star' is a singular countable noun introduced generally."
  },
  {
    id: 71,
    level: "Elementary",
    category: "Quantifiers",
    question: "There aren't ___ people here.",
    options: ["much", "many", "a little", "any much"],
    correctAnswer: 1,
    explanation: "'Many' is used with plural countable nouns."
  },
  {
    id: 72,
    level: "Elementary",
    category: "Quantifiers",
    question: "I have ___ money.",
    options: ["a few", "a little", "many", "few"],
    correctAnswer: 1,
    explanation: "Money is uncountable, so 'a little' is appropriate."
  },
  {
    id: 73,
    level: "Elementary",
    category: "Prepositions",
    question: "I am interested ___ music.",
    options: ["on", "at", "in", "for"],
    correctAnswer: 2,
    explanation: "The expression is 'interested in'."
  },
  {
    id: 74,
    level: "Elementary",
    category: "Prepositions",
    question: "She is good ___ mathematics.",
    options: ["at", "in", "on", "for"],
    correctAnswer: 0,
    explanation: "The expression is 'good at'."
  },
  {
    id: 75,
    level: "Elementary",
    category: "Question Tags",
    question: "You are tired, ___?",
    options: ["aren't you", "are you", "don't you", "isn't it"],
    correctAnswer: 0,
    explanation: "A positive statement normally takes a negative tag."
  },
  {
    id: 76,
    level: "Elementary",
    category: "Question Tags",
    question: "She doesn't like coffee, ___?",
    options: ["does she", "doesn't she", "is she", "did she"],
    correctAnswer: 0,
    explanation: "A negative statement takes a positive tag."
  },
  {
    id: 77,
    level: "Elementary",
    category: "Relative Pronouns",
    question: "The man ___ lives next door is a doctor.",
    options: ["which", "who", "where", "when"],
    correctAnswer: 1,
    explanation: "'Who' is used for people."
  },
  {
    id: 78,
    level: "Elementary",
    category: "Relative Pronouns",
    question: "This is the house ___ I was born.",
    options: ["who", "which", "where", "when"],
    correctAnswer: 2,
    explanation: "'Where' refers to a place."
  },
  {
    id: 79,
    level: "Elementary",
    category: "Too / Enough",
    question: "The coffee is ___ hot to drink.",
    options: ["too", "enough", "very enough", "many"],
    correctAnswer: 0,
    explanation: "'Too + adjective + to' expresses excessive degree."
  },
  {
    id: 80,
    level: "Elementary",
    category: "Too / Enough",
    question: "The room is big ___ for everyone.",
    options: ["too", "enough", "very", "much"],
    correctAnswer: 1,
    explanation: "Adjective + enough means sufficient degree."
  },
  {
    id: 81,
    level: "Pre-Intermediate",
    category: "Present Perfect",
    question: "She ___ already finished the work.",
    options: ["have", "has", "is", "was"],
    correctAnswer: 1,
    explanation: "Use 'has' with third-person singular."
  },
  {
    id: 82,
    level: "Pre-Intermediate",
    category: "Present Perfect",
    question: "Have they ___ the report yet?",
    options: ["finish", "finished", "finishing", "finishes"],
    correctAnswer: 1,
    explanation: "Present perfect uses the past participle."
  },
  {
    id: 83,
    level: "Pre-Intermediate",
    category: "Past Perfect",
    question: "When I arrived, she ___ already left.",
    options: ["has", "had", "was", "is"],
    correctAnswer: 1,
    explanation: "Past perfect describes an earlier past action."
  },
  {
    id: 84,
    level: "Pre-Intermediate",
    category: "Past Perfect",
    question: "They had ___ before we arrived.",
    options: ["leave", "left", "leaving", "leaves"],
    correctAnswer: 1,
    explanation: "Past perfect uses had + past participle."
  },
  {
    id: 85,
    level: "Pre-Intermediate",
    category: "Future Continuous",
    question: "This time tomorrow, I ___ to London.",
    options: ["will travel", "will be travelling", "travel", "travelled"],
    correctAnswer: 1,
    explanation: "Future continuous describes an action in progress at a future time."
  },
  {
    id: 86,
    level: "Pre-Intermediate",
    category: "Future Perfect",
    question: "By Friday, we ___ the project.",
    options: ["finish", "will have finished", "finished", "are finishing"],
    correctAnswer: 1,
    explanation: "Future perfect uses will have + past participle."
  },
  {
    id: 87,
    level: "Pre-Intermediate",
    category: "Second Conditional",
    question: "If I were rich, I ___ around the world.",
    options: ["travel", "will travel", "would travel", "travelled"],
    correctAnswer: 2,
    explanation: "Second conditional uses if + past and would + base verb."
  },
  {
    id: 88,
    level: "Pre-Intermediate",
    category: "Second Conditional",
    question: "What would you do if you ___ your job?",
    options: ["lose", "lost", "will lose", "have lost"],
    correctAnswer: 1,
    explanation: "Second conditional uses the past simple after 'if'."
  },
  {
    id: 89,
    level: "Pre-Intermediate",
    category: "First Conditional",
    question: "If you study hard, you ___ the exam.",
    options: ["pass", "will pass", "passed", "would pass"],
    correctAnswer: 1,
    explanation: "First conditional uses will in the result clause."
  },
  {
    id: 90,
    level: "Pre-Intermediate",
    category: "Reported Speech",
    question: "He said that he ___ tired.",
    options: ["is", "was", "be", "has"],
    correctAnswer: 1,
    explanation: "Reported speech commonly backshifts present to past."
  },
  {
    id: 91,
    level: "Pre-Intermediate",
    category: "Reported Speech",
    question: "She said she ___ seen the film.",
    options: ["has", "had", "have", "was"],
    correctAnswer: 1,
    explanation: "Present perfect commonly becomes past perfect in reported speech."
  },
  {
    id: 92,
    level: "Pre-Intermediate",
    category: "Passive Voice",
    question: "English ___ all over the world.",
    options: ["speaks", "is spoken", "is speaking", "spoke"],
    correctAnswer: 1,
    explanation: "The passive is be + past participle."
  },
  {
    id: 93,
    level: "Pre-Intermediate",
    category: "Passive Voice",
    question: "The car ___ yesterday.",
    options: ["was repaired", "repaired", "is repairing", "repairs"],
    correctAnswer: 0,
    explanation: "Past passive uses was/were + past participle."
  },
  {
    id: 94,
    level: "Pre-Intermediate",
    category: "Passive Voice",
    question: "The emails ___ every morning.",
    options: ["send", "are sent", "sent", "are sending"],
    correctAnswer: 1,
    explanation: "Present passive uses am/is/are + past participle."
  },
  {
    id: 95,
    level: "Pre-Intermediate",
    category: "Modals",
    question: "You ___ be careful when driving.",
    options: ["should", "should to", "are should", "shoulds"],
    correctAnswer: 0,
    explanation: "Modal verbs are followed directly by the base verb."
  },
  {
    id: 96,
    level: "Pre-Intermediate",
    category: "Modals",
    question: "He ___ be at home. The lights are on.",
    options: ["must", "can't", "shouldn't", "wouldn't"],
    correctAnswer: 0,
    explanation: "'Must' can express a strong logical conclusion."
  },
  {
    id: 97,
    level: "Pre-Intermediate",
    category: "Modals",
    question: "She ___ be at work; I saw her at home.",
    options: ["must", "can't", "should", "might"],
    correctAnswer: 1,
    explanation: "'Can't' expresses a strong negative deduction."
  },
  {
    id: 98,
    level: "Pre-Intermediate",
    category: "Gerunds",
    question: "He avoided ___ the question.",
    options: ["answer", "answering", "to answer", "answered"],
    correctAnswer: 1,
    explanation: "'Avoid' is followed by a gerund."
  },
  {
    id: 99,
    level: "Pre-Intermediate",
    category: "Infinitives",
    question: "She promised ___ me.",
    options: ["help", "helping", "to help", "helped"],
    correctAnswer: 2,
    explanation: "'Promise' is followed by an infinitive."
  },
  {
    id: 100,
    level: "Pre-Intermediate",
    category: "Gerunds",
    question: "I am looking forward to ___ you.",
    options: ["meet", "meeting", "to meet", "met"],
    correctAnswer: 1,
    explanation: "In 'look forward to', 'to' is a preposition and is followed by a gerund."
  },
  {
    id: 101,
    level: "Pre-Intermediate",
    category: "Articles",
    question: "She plays ___ piano very well.",
    options: ["a", "an", "the", "no article"],
    correctAnswer: 2,
    explanation: "Musical instruments commonly take 'the' after play."
  },
  {
    id: 102,
    level: "Pre-Intermediate",
    category: "Articles",
    question: "I usually have ___ breakfast at 8.",
    options: ["a", "an", "the", "no article"],
    correctAnswer: 3,
    explanation: "Meals are often used without an article when speaking generally."
  },
  {
    id: 103,
    level: "Pre-Intermediate",
    category: "Relative Clauses",
    question: "The book ___ you gave me is excellent.",
    options: ["who", "which", "where", "when"],
    correctAnswer: 1,
    explanation: "'Which' can refer to things."
  },
  {
    id: 104,
    level: "Pre-Intermediate",
    category: "Relative Clauses",
    question: "The woman ___ car was stolen called the police.",
    options: ["who", "whose", "which", "where"],
    correctAnswer: 1,
    explanation: "'Whose' expresses possession."
  },
  {
    id: 105,
    level: "Pre-Intermediate",
    category: "Conditionals",
    question: "If I had more time, I ___ another language.",
    options: ["learn", "will learn", "would learn", "learned"],
    correctAnswer: 2,
    explanation: "This is a second conditional sentence."
  },
  {
    id: 106,
    level: "Pre-Intermediate",
    category: "Conditionals",
    question: "If she had studied, she ___ the exam.",
    options: ["passes", "would pass", "would have passed", "will pass"],
    correctAnswer: 2,
    explanation: "Third conditional uses would have + past participle."
  },
  {
    id: 107,
    level: "Pre-Intermediate",
    category: "Third Conditional",
    question: "If we had left earlier, we ___ the train.",
    options: ["would catch", "would have caught", "caught", "will catch"],
    correctAnswer: 1,
    explanation: "Third conditional describes an unreal past result."
  },
  {
    id: 108,
    level: "Pre-Intermediate",
    category: "Reported Speech",
    question: "Tom said, 'I am busy.' Reported: Tom said he ___ busy.",
    options: ["is", "was", "has", "will"],
    correctAnswer: 1,
    explanation: "Present 'am' normally changes to past 'was'."
  },
  {
    id: 109,
    level: "Pre-Intermediate",
    category: "Reported Questions",
    question: "She asked me where I ___.",
    options: ["live", "lived", "am living", "will live"],
    correctAnswer: 1,
    explanation: "Reported questions commonly use backshifted tense."
  },
  {
    id: 110,
    level: "Pre-Intermediate",
    category: "Question Forms",
    question: "How long ___ you lived here?",
    options: ["did", "have", "are", "do"],
    correctAnswer: 1,
    explanation: "Present perfect is used for an action continuing to now."
  },
  {
    id: 111,
    level: "Pre-Intermediate",
    category: "Phrasal Verbs",
    question: "Please ___ your shoes before entering.",
    options: ["take off", "take on", "take up", "take in"],
    correctAnswer: 0,
    explanation: "'Take off' means remove clothing or shoes."
  },
  {
    id: 112,
    level: "Pre-Intermediate",
    category: "Phrasal Verbs",
    question: "I need to ___ this word in a dictionary.",
    options: ["look up", "look after", "look for", "look into"],
    correctAnswer: 0,
    explanation: "'Look up' means search for information."
  },
  {
    id: 113,
    level: "Pre-Intermediate",
    category: "Phrasal Verbs",
    question: "She ___ her children very well.",
    options: ["looks after", "looks up", "looks for", "looks at"],
    correctAnswer: 0,
    explanation: "'Look after' means take care of."
  },
  {
    id: 114,
    level: "Pre-Intermediate",
    category: "Adjectives",
    question: "The film was very ___.",
    options: ["interest", "interesting", "interested", "interestingly"],
    correctAnswer: 1,
    explanation: "'Interesting' describes something that creates interest."
  },
  {
    id: 115,
    level: "Pre-Intermediate",
    category: "Adjectives",
    question: "I was ___ by the news.",
    options: ["shocking", "shocked", "shock", "shockingly"],
    correctAnswer: 1,
    explanation: "'Shocked' describes a person's feeling."
  },
  {
    id: 116,
    level: "Pre-Intermediate",
    category: "Adverbs",
    question: "He completed the task ___.",
    options: ["successful", "successfully", "success", "succeed"],
    correctAnswer: 1,
    explanation: "The adverb 'successfully' modifies the verb."
  },
  {
    id: 117,
    level: "Pre-Intermediate",
    category: "Too / Enough",
    question: "He isn't old ___ to drive.",
    options: ["too", "enough", "very", "much"],
    correctAnswer: 1,
    explanation: "Adjective + enough expresses sufficient degree."
  },
  {
    id: 118,
    level: "Pre-Intermediate",
    category: "So / Such",
    question: "It was ___ cold that we stayed home.",
    options: ["such", "so", "too", "enough"],
    correctAnswer: 1,
    explanation: "'So + adjective + that' expresses result."
  },
  {
    id: 119,
    level: "Pre-Intermediate",
    category: "So / Such",
    question: "It was ___ a difficult exam that many students failed.",
    options: ["so", "such", "too", "very"],
    correctAnswer: 1,
    explanation: "'Such + a/an + adjective + noun' is the correct structure."
  },
  {
    id: 120,
    level: "Pre-Intermediate",
    category: "Prepositions",
    question: "He is responsible ___ the project.",
    options: ["to", "for", "at", "on"],
    correctAnswer: 1,
    explanation: "The correct collocation is 'responsible for'."
  },
  {
    id: 121,
    level: "Intermediate",
    category: "Mixed Tenses",
    question: "By the time we arrived, the film ___.",
    options: ["started", "had started", "has started", "starts"],
    correctAnswer: 1,
    explanation: "Past perfect shows the earlier past event."
  },
  {
    id: 122,
    level: "Intermediate",
    category: "Mixed Tenses",
    question: "I ___ this book for three hours.",
    options: ["read", "have been reading", "am read", "was read"],
    correctAnswer: 1,
    explanation: "Present perfect continuous emphasizes duration continuing to now."
  },
  {
    id: 123,
    level: "Intermediate",
    category: "Present Perfect Continuous",
    question: "She ___ all morning.",
    options: ["has been working", "worked", "is work", "was work"],
    correctAnswer: 0,
    explanation: "Present perfect continuous describes an ongoing recent activity."
  },
  {
    id: 124,
    level: "Intermediate",
    category: "Past Perfect Continuous",
    question: "They were tired because they ___ all day.",
    options: ["worked", "had been working", "have worked", "are working"],
    correctAnswer: 1,
    explanation: "Past perfect continuous explains the duration before a past point."
  },
  {
    id: 125,
    level: "Intermediate",
    category: "Future Perfect",
    question: "By next month, I ___ here for ten years.",
    options: ["will work", "will have worked", "worked", "have worked"],
    correctAnswer: 1,
    explanation: "Future perfect describes completion/duration by a future point."
  },
  {
    id: 126,
    level: "Intermediate",
    category: "Third Conditional",
    question: "If I had known, I ___ you.",
    options: ["would tell", "would have told", "will tell", "told"],
    correctAnswer: 1,
    explanation: "Third conditional uses would have + past participle."
  },
  {
    id: 127,
    level: "Intermediate",
    category: "Mixed Conditional",
    question: "If I had studied medicine, I ___ a doctor now.",
    options: ["would be", "would have been", "will be", "am"],
    correctAnswer: 0,
    explanation: "A mixed conditional connects a past condition to a present result."
  },
  {
    id: 128,
    level: "Intermediate",
    category: "Mixed Conditional",
    question: "If she weren't so busy, she ___ us yesterday.",
    options: ["would visit", "would have visited", "will visit", "visited"],
    correctAnswer: 1,
    explanation: "The present condition causes an unreal past result."
  },
  {
    id: 129,
    level: "Intermediate",
    category: "Passive Voice",
    question: "The problem needs ___ immediately.",
    options: ["solve", "to be solved", "solving to", "solved to"],
    correctAnswer: 1,
    explanation: "Passive infinitive: to be + past participle."
  },
  {
    id: 130,
    level: "Intermediate",
    category: "Passive Voice",
    question: "He is believed ___ abroad.",
    options: ["live", "to live", "living", "lived"],
    correctAnswer: 1,
    explanation: "The structure is 'is believed to + infinitive'."
  },
  {
    id: 131,
    level: "Intermediate",
    category: "Causative",
    question: "I had my car ___.",
    options: ["repair", "repaired", "repairing", "to repair"],
    correctAnswer: 1,
    explanation: "Have something done uses have + object + past participle."
  },
  {
    id: 132,
    level: "Intermediate",
    category: "Causative",
    question: "She got her hair ___.",
    options: ["cut", "to cut", "cutting", "cuts"],
    correctAnswer: 0,
    explanation: "Get something done uses get + object + past participle."
  },
  {
    id: 133,
    level: "Intermediate",
    category: "Reported Speech",
    question: "He denied ___ the money.",
    options: ["steal", "stealing", "to steal", "stole"],
    correctAnswer: 1,
    explanation: "'Deny' is followed by a gerund."
  },
  {
    id: 134,
    level: "Intermediate",
    category: "Reported Speech",
    question: "She suggested ___ earlier.",
    options: ["leave", "leaving", "to leave", "left"],
    correctAnswer: 1,
    explanation: "'Suggest' is normally followed by a gerund or that-clause."
  },
  {
    id: 135,
    level: "Intermediate",
    category: "Gerunds",
    question: "I regret ___ you that the position is filled.",
    options: ["tell", "telling", "to tell", "told"],
    correctAnswer: 2,
    explanation: "'Regret to tell' is used for announcing bad news."
  },
  {
    id: 136,
    level: "Intermediate",
    category: "Gerunds",
    question: "I remember ___ him years ago.",
    options: ["meet", "meeting", "to meet", "met"],
    correctAnswer: 1,
    explanation: "'Remember + gerund' refers to a past memory."
  },
  {
    id: 137,
    level: "Intermediate",
    category: "Infinitives",
    question: "Remember ___ the door before you leave.",
    options: ["lock", "locking", "to lock", "locked"],
    correctAnswer: 2,
    explanation: "'Remember + infinitive' refers to something you must do."
  },
  {
    id: 138,
    level: "Intermediate",
    category: "Modal Perfect",
    question: "You ___ have told me earlier.",
    options: ["should", "should to", "must to", "can"],
    correctAnswer: 0,
    explanation: "'Should have + past participle' expresses past criticism/regret."
  },
  {
    id: 139,
    level: "Intermediate",
    category: "Modal Perfect",
    question: "He ___ have forgotten the meeting.",
    options: ["must", "should to", "can to", "has"],
    correctAnswer: 0,
    explanation: "'Must have + past participle' expresses a strong deduction about the past."
  },
  {
    id: 140,
    level: "Intermediate",
    category: "Modal Perfect",
    question: "She ___ have missed the train.",
    options: ["might", "might to", "is", "does"],
    correctAnswer: 0,
    explanation: "'Might have + past participle' expresses past possibility."
  },
  {
    id: 141,
    level: "Intermediate",
    category: "Inversion",
    question: "Never ___ I seen such a beautiful place.",
    options: ["have", "has", "did", "am"],
    correctAnswer: 0,
    explanation: "Negative adverbials can trigger subject-auxiliary inversion."
  },
  {
    id: 142,
    level: "Intermediate",
    category: "Inversion",
    question: "Rarely ___ he complain about his job.",
    options: ["does", "do", "is", "has"],
    correctAnswer: 0,
    explanation: "With 'rarely' at the beginning, inversion is used."
  },
  {
    id: 143,
    level: "Intermediate",
    category: "Wish",
    question: "I wish I ___ more free time.",
    options: ["have", "had", "will have", "am having"],
    correctAnswer: 1,
    explanation: "Wish + past expresses an unreal present situation."
  },
  {
    id: 144,
    level: "Intermediate",
    category: "Wish",
    question: "I wish I ___ harder for the exam.",
    options: ["studied", "had studied", "study", "would study"],
    correctAnswer: 1,
    explanation: "Wish + past perfect expresses regret about the past."
  },
  {
    id: 145,
    level: "Intermediate",
    category: "Wish",
    question: "I wish you ___ making that noise.",
    options: ["stop", "would stop", "stopped to", "have stopped"],
    correctAnswer: 1,
    explanation: "Wish + would expresses annoyance or a desired change."
  },
  {
    id: 146,
    level: "Intermediate",
    category: "Relative Clauses",
    question: "The company, ___ was founded in 1990, is expanding.",
    options: ["that", "which", "who", "where"],
    correctAnswer: 1,
    explanation: "Non-defining relative clauses use 'which' for things."
  },
  {
    id: 147,
    level: "Intermediate",
    category: "Relative Clauses",
    question: "The person to ___ I spoke was very helpful.",
    options: ["who", "whom", "which", "whose"],
    correctAnswer: 1,
    explanation: "'Whom' can be used as the object of a preposition."
  },
  {
    id: 148,
    level: "Intermediate",
    category: "Participle Clauses",
    question: "___ the work, she went home.",
    options: ["Finished", "Having finished", "Finish", "Having finish"],
    correctAnswer: 1,
    explanation: "Having + past participle shows an earlier completed action."
  },
  {
    id: 149,
    level: "Intermediate",
    category: "Participle Clauses",
    question: "___ by the news, he couldn't speak.",
    options: ["Shocking", "Shocked", "Shock", "Having shock"],
    correctAnswer: 1,
    explanation: "The past participle describes his state."
  },
  {
    id: 150,
    level: "Intermediate",
    category: "Articles",
    question: "She was elected ___ president.",
    options: ["a", "an", "the", "no article"],
    correctAnswer: 3,
    explanation: "Certain titles after elect/appoint can take no article."
  },
  {
    id: 151,
    level: "Intermediate",
    category: "Determiners",
    question: "___ information you gave me was useful.",
    options: ["A", "An", "The", "Many"],
    correctAnswer: 2,
    explanation: "Specific information takes 'the'."
  },
  {
    id: 152,
    level: "Intermediate",
    category: "Quantifiers",
    question: "There is very ___ information available.",
    options: ["few", "little", "many", "fewest"],
    correctAnswer: 1,
    explanation: "Information is uncountable, so 'little' is used."
  },
  {
    id: 153,
    level: "Intermediate",
    category: "Prepositions",
    question: "He succeeded ___ solving the problem.",
    options: ["at", "in", "on", "for"],
    correctAnswer: 1,
    explanation: "The expression is 'succeed in doing something'."
  },
  {
    id: 154,
    level: "Intermediate",
    category: "Prepositions",
    question: "She insisted ___ paying the bill.",
    options: ["on", "at", "for", "to"],
    correctAnswer: 0,
    explanation: "The expression is 'insist on + gerund'."
  },
  {
    id: 155,
    level: "Intermediate",
    category: "Phrasal Verbs",
    question: "We need to ___ a solution.",
    options: ["come up with", "come across", "come off", "come over"],
    correctAnswer: 0,
    explanation: "'Come up with' means produce an idea or solution."
  },
  {
    id: 156,
    level: "Intermediate",
    category: "Phrasal Verbs",
    question: "I ___ an old friend at the airport.",
    options: ["came across", "came up with", "came off", "came into"],
    correctAnswer: 0,
    explanation: "'Come across' can mean find or meet unexpectedly."
  },
  {
    id: 157,
    level: "Intermediate",
    category: "Collocations",
    question: "We need to ___ a decision soon.",
    options: ["do", "make", "take", "create"],
    correctAnswer: 1,
    explanation: "The standard collocation is 'make a decision'."
  },
  {
    id: 158,
    level: "Intermediate",
    category: "Collocations",
    question: "She ___ attention to the teacher.",
    options: ["made", "paid", "did", "took"],
    correctAnswer: 1,
    explanation: "The collocation is 'pay attention'."
  },
  {
    id: 159,
    level: "Intermediate",
    category: "Conjunctions",
    question: "Although it was raining, we ___ out.",
    options: ["went", "go", "going", "have go"],
    correctAnswer: 0,
    explanation: "'Although' introduces a contrast."
  },
  {
    id: 160,
    level: "Intermediate",
    category: "Conjunctions",
    question: "Despite ___ tired, he continued working.",
    options: ["be", "being", "was", "to be"],
    correctAnswer: 1,
    explanation: "'Despite' is followed by a noun or gerund."
  },
  {
    id: 161,
    level: "IELTS",
    category: "Complex Sentences",
    question: "Although the evidence was limited, the researchers ___ a conclusion.",
    options: ["reached", "reach", "have reach", "reaching"],
    correctAnswer: 0,
    explanation: "The past simple fits the completed research event."
  },
  {
    id: 162,
    level: "IELTS",
    category: "Academic Grammar",
    question: "The number of students ___ increased significantly.",
    options: ["have", "has", "are", "were"],
    correctAnswer: 1,
    explanation: "'The number of' takes a singular verb."
  },
  {
    id: 163,
    level: "IELTS",
    category: "Academic Grammar",
    question: "A number of students ___ absent.",
    options: ["was", "were", "is", "has"],
    correctAnswer: 1,
    explanation: "'A number of' takes a plural verb."
  },
  {
    id: 164,
    level: "IELTS",
    category: "Subject Verb Agreement",
    question: "The information provided ___ useful.",
    options: ["were", "was", "are", "have"],
    correctAnswer: 1,
    explanation: "'Information' is an uncountable singular noun."
  },
  {
    id: 165,
    level: "IELTS",
    category: "Subject Verb Agreement",
    question: "Neither the teacher nor the students ___ ready.",
    options: ["was", "were", "is", "has"],
    correctAnswer: 1,
    explanation: "With 'neither...nor', the verb agrees with the nearer subject."
  },
  {
    id: 166,
    level: "IELTS",
    category: "Subject Verb Agreement",
    question: "Each of the participants ___ a certificate.",
    options: ["receive", "receives", "receiving", "have receive"],
    correctAnswer: 1,
    explanation: "'Each' is singular."
  },
  {
    id: 167,
    level: "IELTS",
    category: "Passive Voice",
    question: "The results ___ in the following table.",
    options: ["present", "are presented", "presenting", "have present"],
    correctAnswer: 1,
    explanation: "Academic writing commonly uses passive constructions."
  },
  {
    id: 168,
    level: "IELTS",
    category: "Passive Voice",
    question: "The survey ___ among 500 participants.",
    options: ["conducted", "was conducted", "conducts", "has conduct"],
    correctAnswer: 1,
    explanation: "The survey receives the action, so passive is appropriate."
  },
  {
    id: 169,
    level: "IELTS",
    category: "Academic Tenses",
    question: "The graph ___ the changes between 2010 and 2020.",
    options: ["illustrates", "illustrated", "illustrating", "has illustrated"],
    correctAnswer: 0,
    explanation: "Present simple is commonly used to describe graphs."
  },
  {
    id: 170,
    level: "IELTS",
    category: "Academic Tenses",
    question: "The percentage of users ___ steadily over the period.",
    options: ["increased", "increase", "increasing", "has increase"],
    correctAnswer: 0,
    explanation: "Past simple is appropriate for a completed historical period."
  },
  {
    id: 171,
    level: "IELTS",
    category: "Comparatives",
    question: "The figure was considerably ___ than expected.",
    options: ["high", "higher", "highest", "more high"],
    correctAnswer: 1,
    explanation: "'Higher' is the comparative form."
  },
  {
    id: 172,
    level: "IELTS",
    category: "Comparatives",
    question: "The second group performed ___ than the first.",
    options: ["well", "better", "best", "good"],
    correctAnswer: 1,
    explanation: "The comparative adverb of 'well' is 'better'."
  },
  {
    id: 173,
    level: "IELTS",
    category: "Complex Sentences",
    question: "The study was conducted ___ determine whether the theory was valid.",
    options: ["for", "to", "so", "because"],
    correctAnswer: 1,
    explanation: "'To + infinitive' expresses purpose."
  },
  {
    id: 174,
    level: "IELTS",
    category: "Complex Sentences",
    question: "The researchers collected data ___ they could identify trends.",
    options: ["so that", "despite", "although", "because of"],
    correctAnswer: 0,
    explanation: "'So that' introduces purpose."
  },
  {
    id: 175,
    level: "IELTS",
    category: "Cause and Effect",
    question: "The results changed ___ the new methodology.",
    options: ["because", "because of", "although", "despite"],
    correctAnswer: 1,
    explanation: "'Because of' is followed by a noun phrase."
  },
  {
    id: 176,
    level: "IELTS",
    category: "Cause and Effect",
    question: "The results changed ___ the researchers modified the methodology.",
    options: ["because", "because of", "despite", "due"],
    correctAnswer: 0,
    explanation: "'Because' is followed by a clause."
  },
  {
    id: 177,
    level: "IELTS",
    category: "Concession",
    question: "___ the limitations, the study produced useful findings.",
    options: ["Despite", "Although", "Because", "Since"],
    correctAnswer: 0,
    explanation: "'Despite' is followed by a noun phrase."
  },
  {
    id: 178,
    level: "IELTS",
    category: "Concession",
    question: "___ the study had limitations, it produced useful findings.",
    options: ["Despite", "Although", "Because of", "Due to"],
    correctAnswer: 1,
    explanation: "'Although' is followed by a full clause."
  },
  {
    id: 179,
    level: "IELTS",
    category: "Conditionals",
    question: "If governments invested more, pollution ___ reduced.",
    options: ["would be", "will be", "was", "has been"],
    correctAnswer: 0,
    explanation: "Second conditional is suitable for hypothetical present/future situations."
  },
  {
    id: 180,
    level: "IELTS",
    category: "Conditionals",
    question: "If emissions had been reduced earlier, the problem ___ less severe.",
    options: ["would be", "would have been", "will be", "is"],
    correctAnswer: 1,
    explanation: "This is a third conditional structure."
  },
  {
    id: 181,
    level: "IELTS",
    category: "Noun Clauses",
    question: "It is important that the government ___ action.",
    options: ["takes", "take", "taking", "took"],
    correctAnswer: 1,
    explanation: "After certain expressions of importance, the mandative subjunctive may use the base form."
  },
  {
    id: 182,
    level: "IELTS",
    category: "Noun Clauses",
    question: "The report suggests that further research ___ necessary.",
    options: ["is", "are", "be", "were"],
    correctAnswer: 0,
    explanation: "'Research' is uncountable and singular."
  },
  {
    id: 183,
    level: "IELTS",
    category: "Relative Clauses",
    question: "The method, ___ was developed recently, is highly effective.",
    options: ["that", "which", "what", "where"],
    correctAnswer: 1,
    explanation: "Non-defining clauses use 'which' for things."
  },
  {
    id: 184,
    level: "IELTS",
    category: "Relative Clauses",
    question: "Students ___ academic writing skills are weak may need support.",
    options: ["who", "whose", "which", "where"],
    correctAnswer: 1,
    explanation: "'Whose' expresses possession."
  },
  {
    id: 185,
    level: "IELTS",
    category: "Participle Clauses",
    question: "___ the data carefully, the researchers identified several errors.",
    options: ["Examining", "Examined", "Examine", "To examining"],
    correctAnswer: 0,
    explanation: "The -ing participle introduces a simultaneous/relevant action."
  },
  {
    id: 186,
    level: "IELTS",
    category: "Participle Clauses",
    question: "___ all variables, the researchers reached a conclusion.",
    options: ["Considering", "Considered", "Consider", "To considered"],
    correctAnswer: 0,
    explanation: "The participle clause describes what the researchers did."
  },
  {
    id: 187,
    level: "IELTS",
    category: "Hedging",
    question: "The findings ___ suggest that the policy was effective.",
    options: ["may", "must to", "are", "should to"],
    correctAnswer: 0,
    explanation: "'May' is useful for cautious academic claims."
  },
  {
    id: 188,
    level: "IELTS",
    category: "Hedging",
    question: "The results ___ indicate a possible relationship.",
    options: ["appear to", "appear", "appearing", "are appear"],
    correctAnswer: 0,
    explanation: "'Appear to + infinitive' is a common hedging structure."
  },
  {
    id: 189,
    level: "IELTS",
    category: "Academic Vocabulary Grammar",
    question: "There is a growing ___ that technology affects learning.",
    options: ["believe", "belief", "believing", "believed"],
    correctAnswer: 1,
    explanation: "The noun 'belief' follows the adjective 'growing'."
  },
  {
    id: 190,
    level: "IELTS",
    category: "Word Formation",
    question: "The study provides a useful ___ of the problem.",
    options: ["analyse", "analysis", "analytical", "analysed"],
    correctAnswer: 1,
    explanation: "'Analysis' is the noun form required here."
  },
  {
    id: 191,
    level: "IELTS",
    category: "Word Formation",
    question: "The results were highly ___.",
    options: ["significance", "significant", "significantly", "signify"],
    correctAnswer: 1,
    explanation: "An adjective is needed after 'were'."
  },
  {
    id: 192,
    level: "IELTS",
    category: "Word Formation",
    question: "The results changed ___.",
    options: ["significant", "significance", "significantly", "signify"],
    correctAnswer: 2,
    explanation: "An adverb is needed to modify 'changed'."
  },
  {
    id: 193,
    level: "IELTS",
    category: "Prepositions",
    question: "There has been an increase ___ demand.",
    options: ["on", "in", "at", "for"],
    correctAnswer: 1,
    explanation: "The standard phrase is 'an increase in'."
  },
  {
    id: 194,
    level: "IELTS",
    category: "Prepositions",
    question: "The study focuses ___ environmental issues.",
    options: ["at", "in", "on", "for"],
    correctAnswer: 2,
    explanation: "The verb 'focus' takes 'on'."
  },
  {
    id: 195,
    level: "IELTS",
    category: "Prepositions",
    question: "The findings are consistent ___ previous research.",
    options: ["to", "with", "at", "for"],
    correctAnswer: 1,
    explanation: "The standard expression is 'consistent with'."
  },
  {
    id: 196,
    level: "IELTS",
    category: "Inversion",
    question: "Only after the experiment ___ the researchers understand the problem.",
    options: ["did", "do", "have", "were"],
    correctAnswer: 0,
    explanation: "Fronted negative/restrictive expressions can trigger inversion."
  },
  {
    id: 197,
    level: "IELTS",
    category: "Inversion",
    question: "Not only ___ the method effective, but it was also inexpensive.",
    options: ["was", "were", "did", "has"],
    correctAnswer: 0,
    explanation: "After 'not only' at the beginning, inversion is required."
  },
  {
    id: 198,
    level: "IELTS",
    category: "Advanced Conditionals",
    question: "Were governments to increase funding, research ___ improve.",
    options: ["would", "will", "has", "did"],
    correctAnswer: 0,
    explanation: "'Were ... to' is a formal conditional structure equivalent to 'if'."
  },
  {
    id: 199,
    level: "IELTS",
    category: "Advanced Grammar",
    question: "Had the researchers collected more data, the results ___ more reliable.",
    options: ["would be", "would have been", "will be", "are"],
    correctAnswer: 1,
    explanation: "Inverted third conditional: Had + subject + past participle."
  },
  {
    id: 200,
    level: "IELTS",
    category: "Advanced Grammar",
    question: "The extent to which technology affects education ___ still debated.",
    options: ["are", "is", "have", "were"],
    correctAnswer: 1,
    explanation: "The main subject is 'the extent', which is singular."
  }
];

export const englishGrammarQuestions = questions;

export const grammarLevels = [
  "Beginner",
  "Elementary",
  "Pre-Intermediate",
  "Intermediate",
  "IELTS"
];

export const grammarCategories = [
  ...new Set(questions.map((question) => question.category))
];

export function getQuestionsByLevel(level) {
  if (!level || level === "All") {
    return questions;
  }

  return questions.filter((question) => question.level === level);
}

export function getQuestionById(id) {
  return questions.find((question) => question.id === Number(id));
}