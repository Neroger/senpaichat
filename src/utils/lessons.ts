// src/utils/lessons.ts

export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: 'beginner' | 'intermediate' | 'advanced';
  icon: string;
  duration: number; // dakika
  xpReward: number;
  completed?: boolean;
  topics: Topic[];
}

export interface Topic {
  id: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'conversation' | 'quiz';
  content: any;
}

// A1 Seviyesi İngilizce Dersleri
export const beginnerLessons: Lesson[] = [
  {
    id: 'greetings',
    title: 'Selamlaşma ve Tanışma',
    description: 'Temel selamlaşma ifadeleri ve kendini tanıtma',
    category: 'beginner',
    icon: '👋',
    duration: 15,
    xpReward: 50,
    topics: [
      {
        id: 'greet-1',
        title: 'Selamlaşma Kelimeleri',
        type: 'vocabulary',
        content: {
          words: [
            { english: 'Hello', turkish: 'Merhaba', example: 'Hello! How are you?' },
            { english: 'Good morning', turkish: 'Günaydın', example: 'Good morning, teacher!' },
            { english: 'Good afternoon', turkish: 'İyi günler', example: 'Good afternoon, everyone.' },
            { english: 'Good evening', turkish: 'İyi akşamlar', example: 'Good evening, sir.' },
            { english: 'Good night', turkish: 'İyi geceler', example: 'Good night, see you tomorrow!' },
            { english: 'Goodbye', turkish: 'Hoşça kal', example: 'Goodbye, my friend!' }
          ]
        }
      },
      {
        id: 'greet-2',
        title: 'Kendini Tanıtma',
        type: 'conversation',
        content: {
          dialogue: [
            { speaker: 'A', text: "Hello! I'm Sarah. What's your name?" },
            { speaker: 'B', text: "Hi Sarah! I'm John. Nice to meet you." },
            { speaker: 'A', text: "Nice to meet you too! Where are you from?" },
            { speaker: 'B', text: "I'm from Turkey. And you?" },
            { speaker: 'A', text: "I'm from England. Welcome to our class!" }
          ],
          keyPhrases: [
            "What's your name? - Adın ne?",
            "I'm... - Ben...",
            "Nice to meet you - Tanıştığımıza memnun oldum",
            "Where are you from? - Nerelisin?",
            "I'm from... - ...lıyım/liyim"
          ]
        }
      }
    ]
  },
  {
    id: 'numbers',
    title: 'Sayılar ve Yaş',
    description: '1-100 arası sayılar ve yaş söyleme',
    category: 'beginner',
    icon: '🔢',
    duration: 20,
    xpReward: 60,
    topics: [
      {
        id: 'num-1',
        title: 'Sayılar 1-20',
        type: 'vocabulary',
        content: {
          words: [
            { english: 'one', turkish: 'bir', example: 'I have one book.' },
            { english: 'two', turkish: 'iki', example: 'Two apples, please.' },
            { english: 'three', turkish: 'üç', example: 'Three friends came.' },
            { english: 'four', turkish: 'dört', example: 'Four seasons in a year.' },
            { english: 'five', turkish: 'beş', example: 'High five!' },
            // ... diğer sayılar
          ]
        }
      },
      {
        id: 'num-2',
        title: 'Yaş Sorma ve Söyleme',
        type: 'grammar',
        content: {
          rule: "Yaş sormak için 'How old are you?' kullanırız.",
          examples: [
            "How old are you? - Kaç yaşındasın?",
            "I am 25 years old. - 25 yaşındayım.",
            "She is 30. - O 30 yaşında.",
            "My brother is 18. - Kardeşim 18 yaşında."
          ],
          exercise: "Complete: I ___ 20 years old. (am/is/are)"
        }
      }
    ]
  },
  {
    id: 'family',
    title: 'Aile ve Akrabalar',
    description: 'Aile üyeleri ve akrabalık isimleri',
    category: 'beginner',
    icon: '👨‍👩‍👧‍👦',
    duration: 25,
    xpReward: 70,
    topics: [
      {
        id: 'fam-1',
        title: 'Aile Üyeleri',
        type: 'vocabulary',
        content: {
          words: [
            { english: 'mother', turkish: 'anne', example: 'My mother is a teacher.' },
            { english: 'father', turkish: 'baba', example: 'His father works in a bank.' },
            { english: 'sister', turkish: 'kız kardeş', example: 'I have two sisters.' },
            { english: 'brother', turkish: 'erkek kardeş', example: 'My brother is older than me.' },
            { english: 'grandmother', turkish: 'büyükanne', example: 'My grandmother lives with us.' },
            { english: 'grandfather', turkish: 'büyükbaba', example: 'My grandfather tells great stories.' }
          ]
        }
      }
    ]
  },
  {
    id: 'colors',
    title: 'Renkler ve Giysiler',
    description: 'Temel renkler ve giysi isimleri',
    category: 'beginner',
    icon: '🎨',
    duration: 20,
    xpReward: 50,
    topics: [
      {
        id: 'col-1',
        title: 'Renkler',
        type: 'vocabulary',
        content: {
          words: [
            { english: 'red', turkish: 'kırmızı', example: 'The apple is red.' },
            { english: 'blue', turkish: 'mavi', example: 'The sky is blue.' },
            { english: 'green', turkish: 'yeşil', example: 'The grass is green.' },
            { english: 'yellow', turkish: 'sarı', example: 'The sun is yellow.' },
            { english: 'black', turkish: 'siyah', example: 'I have a black car.' },
            { english: 'white', turkish: 'beyaz', example: 'Snow is white.' }
          ]
        }
      }
    ]
  }
];

// A2 Seviyesi
export const elementaryLessons: Lesson[] = [
  {
    id: 'daily-routine',
    title: 'Günlük Rutinler',
    description: 'Günlük aktiviteler ve zaman ifadeleri',
    category: 'intermediate',
    icon: '📅',
    duration: 30,
    xpReward: 80,
    topics: [
      {
        id: 'routine-1',
        title: 'Günlük Aktiviteler',
        type: 'vocabulary',
        content: {
          words: [
            { english: 'wake up', turkish: 'uyanmak', example: 'I wake up at 7 AM.' },
            { english: 'have breakfast', turkish: 'kahvaltı yapmak', example: 'I have breakfast with my family.' },
            { english: 'go to work', turkish: 'işe gitmek', example: 'She goes to work by bus.' },
            { english: 'have lunch', turkish: 'öğle yemeği yemek', example: 'We have lunch at 12:30.' },
            { english: 'come home', turkish: 'eve gelmek', example: 'I come home at 6 PM.' },
            { english: 'go to bed', turkish: 'yatmak', example: 'Children go to bed early.' }
          ]
        }
      }
    ]
  },
  {
    id: 'shopping',
    title: 'Alışveriş',
    description: 'Mağazada kullanılan ifadeler ve para',
    category: 'intermediate',
    icon: '🛍️',
    duration: 35,
    xpReward: 90,
    topics: [
      {
        id: 'shop-1',
        title: 'Alışveriş Diyalogları',
        type: 'conversation',
        content: {
          dialogue: [
            { speaker: 'Customer', text: "Excuse me, how much is this shirt?" },
            { speaker: 'Clerk', text: "It's 25 pounds." },
            { speaker: 'Customer', text: "Do you have it in blue?" },
            { speaker: 'Clerk', text: "Yes, we do. What size do you need?" },
            { speaker: 'Customer', text: "Medium, please." },
            { speaker: 'Clerk', text: "Here you are. Would you like to try it on?" }
          ],
          keyPhrases: [
            "How much is...? - ...ne kadar?",
            "Do you have...? - ...var mı?",
            "I'd like... - ...istiyorum",
            "Can I pay by card? - Kartla ödeyebilir miyim?"
          ]
        }
      }
    ]
  }
];

// Tüm dersler
export const allLessons = [...beginnerLessons, ...elementaryLessons];

// Seviyeye göre ders getirme
export const getLessonsByLevel = (level: string) => {
  switch (level) {
    case 'A1':
      return beginnerLessons;
    case 'A2':
      return elementaryLessons;
    default:
      return allLessons;
  }
};