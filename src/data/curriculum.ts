// The English outline shared by every language, in teaching order.
// Each entry is `key: 'English meaning'`. The key names the translation and the
// audio clip, so never rename one after it has been recorded. A key used in two
// lessons is recorded once.
// This file has no runtime imports, so scripts/make-recording-sheet.mjs can read it.

export type LessonOutline = {
  id: string;
  title: string;
  goal: string;
  /** A short note shown before the lesson starts. */
  tip?: string;
  words?: Record<string, string>;
  phrases?: Record<string, string>;
};

export type UnitOutline = {
  id: string;
  title: string;
  description: string;
  lessons: LessonOutline[];
};

/** Numbers `from` to `to`, keyed n1 to n100. */
function numbers(from: number, to: number): Record<string, string> {
  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen',
  ];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const name = (n: number) => {
    if (n === 100) return 'One hundred';
    if (n < 20) return ones[n];
    return n % 10 ? `${tens[Math.floor(n / 10)]}-${ones[n % 10].toLowerCase()}` : tens[n / 10];
  };

  const entries: Record<string, string> = {};
  for (let n = from; n <= to; n++) entries[`n${n}`] = `${name(n)} (${n})`;
  return entries;
}

export const curriculum: UnitOutline[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    description: 'Your first words and how the language sounds.',
    lessons: [
      {
        id: 'first-words',
        title: 'Your first words',
        goal: 'Learn five words you will use every day.',
        tip: 'Listen first, then say each word out loud.',
        words: { hello: 'Hello', welcome: 'Welcome', yes: 'Yes', no: 'No', 'thank-you': 'Thank you' },
      },
    ],
  },
  // Each language adds its own alphabet lessons to this unit.
  {
    id: 'alphabet',
    title: 'Alphabet and sounds',
    description: 'Read the letters and hear their sounds.',
    lessons: [],
  },
  {
    id: 'numbers',
    title: 'Counting numbers',
    description: 'Count from one to one hundred.',
    lessons: [
      { id: 'numbers-1-10', title: 'One to ten', goal: 'Count from 1 to 10.', words: numbers(1, 10) },
      { id: 'numbers-11-20', title: 'Eleven to twenty', goal: 'Count from 11 to 20.', words: numbers(11, 20) },
      { id: 'numbers-21-30', title: 'Twenty-one to thirty', goal: 'Count from 21 to 30.', words: numbers(21, 30) },
      { id: 'numbers-31-40', title: 'Thirty-one to forty', goal: 'Count from 31 to 40.', words: numbers(31, 40) },
      { id: 'numbers-41-50', title: 'Forty-one to fifty', goal: 'Count from 41 to 50.', words: numbers(41, 50) },
      { id: 'numbers-51-60', title: 'Fifty-one to sixty', goal: 'Count from 51 to 60.', words: numbers(51, 60) },
      { id: 'numbers-61-70', title: 'Sixty-one to seventy', goal: 'Count from 61 to 70.', words: numbers(61, 70) },
      { id: 'numbers-71-80', title: 'Seventy-one to eighty', goal: 'Count from 71 to 80.', words: numbers(71, 80) },
      { id: 'numbers-81-90', title: 'Eighty-one to ninety', goal: 'Count from 81 to 90.', words: numbers(81, 90) },
      { id: 'numbers-91-100', title: 'Ninety-one to a hundred', goal: 'Count from 91 to 100.', words: numbers(91, 100) },
    ],
  },
  {
    id: 'greetings',
    title: 'Greetings',
    description: 'Greet people, answer them and say goodbye.',
    lessons: [
      {
        id: 'times-of-day',
        title: 'Greetings through the day',
        goal: 'Greet someone at any time of day.',
        words: {
          hello: 'Hello',
          'good-morning': 'Good morning',
          'good-afternoon': 'Good afternoon',
          'good-evening': 'Good evening',
          goodbye: 'Goodbye',
          welcome: 'Welcome',
        },
      },
      {
        id: 'how-are-you',
        title: 'Greetings and replies',
        goal: 'Ask how someone is and answer.',
        phrases: {
          'good-morning': 'Good morning',
          'how-are-you': 'How are you?',
          'i-am-fine': "I'm fine, thank you.",
          'welcome-friend': 'Welcome, my friend',
          'thank-you': 'Thank you',
        },
      },
      {
        id: 'polite-words',
        title: 'Being polite',
        goal: 'Say please, sorry and thank you.',
        words: { please: 'Please', sorry: 'Sorry', 'thank-you': 'Thank you' },
        phrases: {
          'thank-you-very-much': 'Thank you very much',
          'you-are-welcome': "You're welcome",
          'see-you-later': 'See you later',
          'see-you-tomorrow': 'See you tomorrow',
        },
      },
    ],
  },
  {
    id: 'meeting-people',
    title: 'Meeting people',
    description: 'Say who you are and ask about others.',
    lessons: [
      {
        id: 'names',
        title: 'What is your name?',
        goal: 'Ask for a name and give yours.',
        words: { i: 'I / me', you: 'You', name: 'Name', friend: 'Friend' },
        phrases: {
          'what-is-your-name': 'What is your name?',
          'my-name-is': 'My name is …',
          'nice-to-know-you': "It's a pleasure knowing you.",
        },
      },
      {
        id: 'about-you',
        title: 'Age and home',
        goal: 'Say how old you are and where you live.',
        phrases: {
          'how-old-are-you': 'How old are you?',
          'i-am-twenty': "I'm 20 years old.",
          'where-do-you-live': 'Where do you live?',
          'i-live-in-lagos': 'I live in Lagos.',
        },
      },
    ],
  },
  {
    id: 'family',
    title: 'Family',
    description: 'Talk about the people close to you.',
    lessons: [
      {
        id: 'family-members',
        title: 'My family',
        goal: 'Name the people in your family.',
        words: {
          father: 'Father',
          mother: 'Mother',
          child: 'Child',
          husband: 'Husband',
          wife: 'Wife',
          'elder-sibling': 'Older brother or sister',
          'younger-sibling': 'Younger brother or sister',
        },
      },
    ],
  },
  {
    id: 'home',
    title: 'Things at home',
    description: 'Name what you find around the house.',
    lessons: [
      {
        id: 'rooms-furniture',
        title: 'Doors and furniture',
        goal: 'Name the big things in a house.',
        words: {
          door: 'Door', window: 'Window', key: 'Key', table: 'Table', chair: 'Chair',
          sofa: 'Sofa', bed: 'Bed', foam: 'Mattress (foam)',
        },
      },
      {
        id: 'kitchen',
        title: 'In the kitchen',
        goal: 'Name the things you cook and eat with.',
        words: {
          spoon: 'Spoon', fork: 'Fork', knife: 'Knife', plate: 'Plate', cup: 'Cup',
          pot: 'Pot', microwave: 'Microwave', fridge: 'Fridge',
        },
      },
      {
        id: 'around-the-house',
        title: 'Around the house',
        goal: 'Name more things at home.',
        words: { fan: 'Fan', bulb: 'Light bulb', socket: 'Socket', bucket: 'Bucket' },
      },
    ],
  },
  {
    id: 'food',
    title: 'Fruits and food',
    description: 'Name what you eat and buy at the market.',
    lessons: [
      {
        id: 'fruits',
        title: 'Fruits',
        goal: 'Name common fruits.',
        words: {
          apple: 'Apple', banana: 'Banana', cucumber: 'Cucumber', mango: 'Mango',
          'orange-fruit': 'Orange (fruit)', watermelon: 'Watermelon', carrot: 'Carrot',
        },
      },
      {
        id: 'cooking',
        title: 'Cooking ingredients',
        goal: 'Name what goes into a meal.',
        words: {
          pepper: 'Pepper', onion: 'Onion', salt: 'Salt', sugar: 'Sugar', milk: 'Milk',
          cabbage: 'Cabbage', tomato: 'Tomato',
        },
      },
      {
        id: 'meals',
        title: 'Foods',
        goal: 'Name common foods.',
        words: {
          rice: 'Rice', beans: 'Beans', semolina: 'Semolina', corn: 'Corn', plantain: 'Plantain',
          yam: 'Yam', fish: 'Fish', meat: 'Meat', bread: 'Bread', water: 'Water',
        },
      },
    ],
  },
  {
    id: 'animals',
    title: 'Animals',
    description: 'Name animals at home and in the wild.',
    lessons: [
      {
        id: 'farm-animals',
        title: 'Animals near home',
        goal: 'Name animals you see every day.',
        words: {
          goat: 'Goat', dog: 'Dog', cat: 'Cat', cow: 'Cow', chicken: 'Chicken',
          pig: 'Pig', fish: 'Fish',
        },
      },
      {
        id: 'wild-animals',
        title: 'Wild animals',
        goal: 'Name animals of the bush and river.',
        words: {
          antelope: 'Antelope', elephant: 'Elephant', lion: 'Lion', tiger: 'Tiger', bear: 'Bear',
          gorilla: 'Gorilla', chimpanzee: 'Chimpanzee', monkey: 'Monkey',
          hippopotamus: 'Hippopotamus', crocodile: 'Crocodile',
        },
      },
    ],
  },
  {
    id: 'colours-things',
    title: 'Colours and things',
    description: 'Colours, travel and everyday objects.',
    lessons: [
      {
        id: 'colours',
        title: 'Colours',
        goal: 'Name the colours around you.',
        words: {
          white: 'White', black: 'Black', red: 'Red', blue: 'Blue', yellow: 'Yellow',
          purple: 'Purple', green: 'Green', grey: 'Grey', silver: 'Silver',
          'orange-colour': 'Orange (colour)',
        },
      },
      {
        id: 'travel',
        title: 'Getting around',
        goal: 'Name vehicles and places.',
        words: {
          car: 'Car', bus: 'Bus', truck: 'Truck', bicycle: 'Bicycle', motorcycle: 'Motorcycle',
          road: 'Road', street: 'Street', house: 'House', bridge: 'Bridge',
        },
      },
      {
        id: 'nature-materials',
        title: 'Nature and materials',
        goal: 'Name things in nature and what objects are made of.',
        words: {
          fire: 'Fire', rain: 'Rain', river: 'River', water: 'Water', iron: 'Iron',
          wood: 'Wood', plastic: 'Plastic', aluminium: 'Aluminium', wire: 'Wire',
        },
      },
      {
        id: 'belongings',
        title: 'Everyday objects',
        goal: 'Name things you carry and use.',
        words: {
          bag: 'Bag', bottle: 'Bottle', book: 'Book', pen: 'Pen', computer: 'Computer',
          phone: 'Phone', guitar: 'Guitar', piano: 'Piano', screwdriver: 'Screwdriver', gun: 'Gun',
        },
      },
    ],
  },
  {
    id: 'short-words',
    title: 'Short words',
    description: 'Small words that build sentences.',
    lessons: [
      {
        id: 'people-words',
        title: 'Me, you and us',
        goal: 'Point to people in a sentence.',
        words: { i: 'I / me', you: 'You', 'he-she': 'He / she', we: 'We', they: 'They', my: 'My', and: 'And' },
      },
      {
        id: 'action-words',
        title: 'Action words',
        goal: 'Say what someone is doing.',
        words: {
          go: 'Go', come: 'Come', do: 'Do', see: 'See', ask: 'Ask', eat: 'Eat', drink: 'Drink',
          buy: 'Buy', run: 'Run', cut: 'Cut', cry: 'Cry', fry: 'Fry',
        },
      },
      {
        id: 'describing-words',
        title: 'Describing words',
        goal: 'Describe people and things.',
        words: { big: 'Big', small: 'Small', new: 'New', old: 'Old', good: 'Good', bad: 'Bad', hot: 'Hot', cold: 'Cold' },
      },
    ],
  },
  {
    id: 'time',
    title: 'Days and time',
    description: 'Talk about when things happen.',
    lessons: [
      {
        id: 'today-tomorrow',
        title: 'Today and tomorrow',
        goal: 'Say when something happens.',
        words: {
          today: 'Today', tomorrow: 'Tomorrow', yesterday: 'Yesterday', morning: 'Morning',
          afternoon: 'Afternoon', evening: 'Evening', night: 'Night',
        },
      },
      {
        id: 'days-of-week',
        title: 'Days of the week',
        goal: 'Name the seven days.',
        words: {
          sunday: 'Sunday', monday: 'Monday', tuesday: 'Tuesday', wednesday: 'Wednesday',
          thursday: 'Thursday', friday: 'Friday', saturday: 'Saturday',
        },
      },
    ],
  },
  {
    id: 'conversations',
    title: 'Everyday conversations',
    description: 'Questions and answers for daily life.',
    lessons: [
      {
        id: 'morning-visit',
        title: 'Good morning, sir',
        goal: 'Greet an older person respectfully.',
        phrases: {
          'good-morning-sir': 'Good morning, sir.',
          'how-are-you': 'How are you?',
          'i-am-fine': "I'm fine, thank you.",
          'please-come': 'Please come.',
          'you-can-go-now': 'You can go now.',
          'alright-thank-you': 'Alright, thank you.',
        },
      },
      {
        id: 'where-and-what',
        title: 'Where are you?',
        goal: 'Ask where someone is and what they are doing.',
        phrases: {
          'where-are-you': 'Where are you?',
          'i-am-in-the-house': "I'm in the house.",
          'what-are-you-doing': 'What are you doing?',
          'i-am-eating': "I'm eating.",
          'are-you-at-home': 'Are you at home?',
          'yes-i-am-at-home': "Yes, I'm at home.",
          'what-time-is-it': 'What time is it?',
          'it-is-2pm': "It's 2 p.m.",
          'school-today': 'Are you going to school today?',
          'going-soon': "Yes, I'll be going soon.",
        },
      },
      {
        id: 'at-the-table',
        title: 'Come and eat',
        goal: 'Invite someone and talk about food.',
        phrases: {
          'come-and-eat': 'Come and eat.',
          'okay-thank-you': 'Okay, thank you.',
          'what-did-you-eat': 'What did you eat?',
          'i-ate-rice': 'I ate rice.',
          'how-was-the-food': 'How was the food?',
          'it-was-delicious': 'It was delicious.',
          'where-is-the-food': 'Where is the food?',
          'in-the-kitchen': "It's in the kitchen.",
          'how-long-food': 'How long until the food is ready?',
          'in-two-hours': 'Maybe in two hours.',
          'i-need-water': "I need some water, I'm thirsty.",
          'here-is-water': "Here's water, please drink.",
        },
      },
      {
        id: 'visiting',
        title: 'At the door',
        goal: 'Receive and welcome a visitor.',
        phrases: {
          'open-the-door': 'Please open the door.',
          'i-am-coming': "Okay, I'm coming.",
          'sit-and-talk': "Please sit down and let's talk.",
          'what-can-i-do': 'What do you want me to do for you?',
          'nothing-thank-you': 'Nothing, thank you.',
          'beautiful-house': 'Your house is beautiful.',
          'thanks-compliment': 'Thank you for the compliment.',
          'thank-you-for-coming': 'Thank you for coming.',
          'you-are-welcome': "You're welcome.",
        },
      },
      {
        id: 'going-out',
        title: 'Going out',
        goal: 'Make plans to go somewhere.',
        phrases: {
          'buy-something': 'I want to go and buy something.',
          'that-is-fine': "Okay, that's fine.",
          'play-football': "Let's go and play football.",
          'go-to-church': "Let's go to church.",
          'is-it-far': 'Is the church far?',
          'it-is-close': "No, it's close by.",
          'where-are-we-going': 'Where are we going?',
          supermarket: "We're going to the supermarket.",
          'can-i-go-with-you': 'Can I go with you?',
          'yes-you-can': 'Yes, you can.',
          'how-long-stay': 'How long are we staying there?',
          'two-days': 'We may stay up to two days.',
          'parents-at-home': "My parents are at home, I can't go out now.",
        },
      },
      {
        id: 'plans-weather',
        title: 'Plans and weather',
        goal: 'Arrange to meet and talk about the weather.',
        phrases: {
          'call-you-later': "I'll call you later.",
          'i-will-be-waiting': "Okay, I'll be waiting.",
          'wait-for-me': 'Please wait for me.',
          'wait-thirty': "Okay, I'll wait for 30 minutes.",
          party: "We're having a party this weekend, will you come?",
          'i-will-be-there': "Okay, I'll be there.",
          'rain-falling': 'The rain is falling, can we still go out?',
          'wait-for-rain': "No, let's wait until the rain stops.",
          'sun-hot': 'The sun is scorching today.',
          'bath-then-bed': 'I want to bathe, then go to bed.',
        },
      },
    ],
  },
  {
    id: 'sentences',
    title: 'Short sentences',
    description: 'Say what you want and how you feel.',
    lessons: [
      {
        id: 'wants',
        title: 'What I want',
        goal: 'Say what you want to do.',
        phrases: {
          'go-with-me': 'I want you to go with me.',
          'i-will-go-with-you': "Okay, I'll go with you.",
          'where-are-we-going': 'Where are we going?',
          gym: "We're going to the gym.",
          'want-to-see-you': 'I want to see you.',
          'will-come-later': 'Okay, I will come later.',
          'cut-my-hair': 'I want to cut my hair at the salon.',
          'join-me-to-eat': 'Come and join me to eat.',
          'do-you-have-food': 'Do you have some food?',
        },
      },
      {
        id: 'feelings',
        title: 'How I feel',
        goal: 'Say how you feel.',
        phrases: {
          'food-delicious': 'The food is delicious.',
          'happy-to-see-you': "I'm happy to see you.",
          'i-am-hungry': "I'm hungry.",
          'i-am-sick': "I'm feeling sick, I need to see a doctor.",
          'my-birthday': 'Tomorrow is my birthday.',
          'i-like-you': 'I like you, can you be my friend?',
          'we-can-be-friends': 'Yes, we can be friends.',
        },
      },
      {
        id: 'daily-life',
        title: 'Out and about',
        goal: 'Talk about work, travel and prices.',
        phrases: {
          'coming-to-see-you': "I'm coming to see you now.",
          'still-at-work': "I'm still at work.",
          'home-by-six': "I'll get home by 6 p.m.",
          'visit-tomorrow': 'I will visit you tomorrow.',
          'where-are-you-going': 'Where are you going?',
          'going-home': "I'm going home.",
          'how-much-bread': 'How much is bread?',
          'bread-500': 'Bread is 500 Naira.',
          'they-are-fighting': "They're fighting.",
          'why-fighting': 'Why are they fighting?',
          'stop-talking-like-that': 'Please stop talking like that.',
        },
      },
    ],
  },
];
