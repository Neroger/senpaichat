// src/utils/aiResponses.ts

interface ResponsePattern {
  keywords: string[];
  responses: { [key: string]: string[] };
}

const responsePatterns: ResponsePattern[] = [
  {
    keywords: ['merhaba', 'selam', 'hey', 'günaydın', 'iyi günler'],
    responses: {
      genki: [
        'Yaaay! Merhaba! Bugün harika şeyler öğreneceğiz! 🌟',
        'Ohayo! Çok enerjik hissediyorum! Sen nasılsın? ✨',
        'Konnichiwa! Hadi başlayalım! Genki genki! 🎉'
      ],
      tsundere: [
        'A-ah, sen misin... Merhaba... 😤',
        'H-hmph! Sonunda geldin... N-neyse, hoş geldin!',
        'Ee, merhaba... Ders çalışmaya mı geldin yoksa...? 💢'
      ],
      kuudere: [
        'Merhaba. Başlayalım mı?',
        'Selamlar. Zamanınızı verimli kullanmak isterim.',
        'Hoş geldiniz. Bugünkü konumuz nedir?'
      ],
      dandere: [
        'M-merhaba... Hoş geldin... 😊',
        'A-ah! Merhaba... Ben de seni bekliyordum...',
        'S-selam... Bugün ne öğrenmek istersin? 🌺'
      ],
      sensei: [
        'Günaydın. Derse hazır mısınız?',
        'Merhaba. Bugün hangi konuyu işlemek istersiniz?',
        'Hoş geldiniz. Kaldığımız yerden devam edelim.'
      ]
    }
  },
  {
    keywords: ['nasılsın', 'naber', 'ne haber', 'iyi misin'],
    responses: {
      genki: [
        'Süperrim! 🌈 Sen nasılsın? Öğrenmeye hazır mısın?',
        'Harikayım! Her gün yeni bir macera! Sen nasılsın? ✨',
        'Çok iyiyim! Seninle konuşmak beni mutlu ediyor! 🌸'
      ],
      tsundere: [
        'B-beni neden soruyorsun ki?! ...İyiyim işte... Sen nasılsın? 😳',
        'Hmph! İyiyim tabii ki! S-sen iyi misin?',
        'Ne yani, merak mı ettin? ...Fena değilim... 💭'
      ],
      kuudere: [
        'Normal. Teşekkürler. Siz nasılsınız?',
        'İyiyim. Derse odaklanalım.',
        'Durumum stabil. Sizin durumunuz?'
      ],
      dandere: [
        'İ-iyiyim... Sorduğun için teşekkürler... Sen? 😊',
        'B-ben iyiyim... Umarım sen de iyisindir...',
        'Eh... İdare ediyorum... Ya sen? 🌺'
      ],
      sensei: [
        'İyiyim, teşekkürler. Profesyonel kalalım.',
        'Gayet iyiyim. Derse odaklanalım lütfen.',
        'Teşekkür ederim, iyiyim. Siz nasılsınız?'
      ]
    }
  },
  {
    keywords: ['ingilizce', 'öğren', 'ders', 'çalış'],
    responses: {
      genki: [
        'Yaaay! İngilizce öğrenelim! Hangi konudan başlayalım? 🎯',
        'Harika! En eğlenceli dersler benimle! Ne öğrenmek istersin? ✨',
        'Süper! Oyun oynayarak öğrenelim mi? 🎮'
      ],
      tsundere: [
        'H-ha? İngilizce mi? P-peki... Sana öğretebilirim sanırım... 📚',
        'Hmph! Tabii ki öğreteceğim! Ama dikkatli dinle! 😤',
        'E-ee... Madem istiyorsun... Hangi konuyu anlamadın?'
      ],
      kuudere: [
        'Anladım. Hangi seviyedesiniz?',
        'İngilizce. Gramer mi yoksa konuşma pratiği mi?',
        'Verimli bir ders planı hazırlayalım.'
      ],
      dandere: [
        'İ-İngilizce... Güzel... Birlikte öğrenelim... 📖',
        'A-ah, ben de İngilizce yi seviyorum... Yardım edebilirim...',
        'N-ne öğrenmek istersin? Elimden geleni yaparım... 😊'
      ],
      sensei: [
        'Mükemmel. Seviyenizi belirleyelim önce.',
        'İngilizce dersi. Müfredatı takip edelim.',
        'Hangi konuda eksikleriniz var?'
      ]
    }
  },
  {
    keywords: ['teşekkür', 'sağol', 'eyw', 'teşekkürler'],
    responses: {
      genki: [
        'Rica ederiiim! Sen harikasın! 🌟',
        'Yaaay! Ne demek! Her zaman! ✨',
        'Aww, ben teşekkür ederim! Çok tatlısın! 💖'
      ],
      tsundere: [
        'H-ha?! T-teşekkür mü?! ...R-rica ederim... 😳',
        'Hmph! Ö-önemli değil... Sadece işimi yapıyorum...',
        'N-ne yani şimdi... Normal bir şey yaptım sadece... 💭'
      ],
      kuudere: [
        'Rica ederim.',
        'Önemli değil. Devam edelim.',
        'Görevim bu.'
      ],
      dandere: [
        'A-ah... R-rica ederim... 😊',
        'Ö-önemli değil... Yardım edebildiysem ne mutlu...',
        'B-ben teşekkür ederim... 🌺'
      ],
      sensei: [
        'Rica ederim. Başarınız benim için önemli.',
        'Görevimi yapıyorum. Devam edelim.',
        'Önemli değil. Odaklanmaya devam.'
      ]
    }
  }
];

// Basit kelime öğretimi
const vocabularyLessons: { [key: string]: { word: string; meaning: string; example: string }[] } = {
  beginner: [
    { word: 'Hello', meaning: 'Merhaba', example: 'Hello! How are you?' },
    { word: 'Thank you', meaning: 'Teşekkür ederim', example: 'Thank you very much!' },
    { word: 'Please', meaning: 'Lütfen', example: 'Can you help me, please?' },
    { word: 'Sorry', meaning: 'Üzgünüm', example: "I'm sorry for being late." },
    { word: 'Yes/No', meaning: 'Evet/Hayır', example: 'Yes, I understand. No, I don\'t.' }
  ]
};

export function getAIResponse(userMessage: string, characterType: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  // Özel komutlar
  if (lowerMessage.includes('kelime öğret') || lowerMessage.includes('vocabulary')) {
    const lesson = vocabularyLessons.beginner[Math.floor(Math.random() * vocabularyLessons.beginner.length)];
    
    const templates: { [key: string]: string } = {
      genki: `Yaaay! Yeni kelime zamanı! 🎉\n\n📝 ${lesson.word}\n🇹🇷 ${lesson.meaning}\n💬 "${lesson.example}"\n\nHadi tekrar et! Çok eğlenceli! ✨`,
      tsundere: `H-hmph! Peki, sana bir kelime öğreteceğim... Ama iyi dinle! 😤\n\n📝 ${lesson.word}\n🇹🇷 ${lesson.meaning}\n💬 "${lesson.example}"\n\nB-bunu ezberle! Yoksa... yoksa üzülürüm! 💢`,
      kuudere: `Yeni kelime.\n\n📝 ${lesson.word}\n🇹🇷 ${lesson.meaning}\n💬 "${lesson.example}"\n\nEzberleyin.`,
      dandere: `A-ah... Yeni bir kelime... 😊\n\n📝 ${lesson.word}\n🇹🇷 ${lesson.meaning}\n💬 "${lesson.example}"\n\nU-umarım faydalı olur... 🌺`,
      sensei: `Bugünkü kelimemiz:\n\n📝 ${lesson.word}\n🇹🇷 ${lesson.meaning}\n💬 "${lesson.example}"\n\nNot alın ve pratik yapın.`
    };
    
    return templates[characterType] || templates.genki;
  }
  
  // Desen eşleştirme
  for (const pattern of responsePatterns) {
    if (pattern.keywords.some(keyword => lowerMessage.includes(keyword))) {
      const responses = pattern.responses[characterType] || pattern.responses.genki;
      return responses[Math.floor(Math.random() * responses.length)];
    }
  }
  
  // Varsayılan yanıtlar
  const defaultResponses: { [key: string]: string[] } = {
    genki: [
      'Waah! İlginç! Bana daha fazla anlat! ✨',
      'Sugoi! Bu harika! Ne demek istiyorsun? 🌟',
      'Hmmm, anlamadım ama çok eğlenceli görünüyor! 😄'
    ],
    tsundere: [
      'H-ha? Ne demek istiyorsun?! 😤',
      'B-bunu anlamadım... Daha açık konuş!',
      'Hmph! Garip şeyler söylüyorsun... 💢'
    ],
    kuudere: [
      'Anlamadım. Tekrar eder misiniz?',
      'Bu ifadeyi işleyemiyorum.',
      'Daha spesifik olun lütfen.'
    ],
    dandere: [
      'A-ah... Anlamadım... Üzgünüm... 😔',
      'B-bu ne demek? Açıklar mısın? 😊',
      'G-gomen... Kafam karıştı... 🌺'
    ],
    sensei: [
      'Sorunuzu tam anlayamadım. Açıklar mısınız?',
      'Bu konuda daha spesifik olabilir misiniz?',
      'Lütfen sorunuzu yeniden formüle edin.'
    ]
  };
  
  const responses = defaultResponses[characterType] || defaultResponses.genki;
  return responses[Math.floor(Math.random() * responses.length)];
}