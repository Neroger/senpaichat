// src/utils/characters.ts

export interface Character {
  id: string;
  name: string;
  type: 'genki' | 'tsundere' | 'kuudere' | 'dandere' | 'sensei';
  emoji: string;
  color: string;
  gradient: string;
  description: string;
  personality: string;
  teachingStyle: string;
  modelUrl?: string; // 3D model URL
}

export const characters: Character[] = [
  {
    id: '1',
    name: 'Sakura',
    type: 'genki',
    emoji: '🌸',
    color: '#FF6B6B',
    gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)',
    description: 'Enerjik ve neşeli! Her zaman motive eder.',
    personality: 'Süper enerjik, pozitif ve cesaretlendirici',
    teachingStyle: 'Eğlenceli aktiviteler ve oyunlarla öğretir',
    modelUrl: '/models/sakura.vrm' // Public klasöründeki model
  },
  {
    id: '2',
    name: 'Yuki',
    type: 'tsundere',
    emoji: '❄️',
    color: '#4ECDC4',
    gradient: 'linear-gradient(135deg, #4ECDC4 0%, #44A3AA 100%)',
    description: 'Soğuk görünür ama aslında çok yardımsever!',
    personality: 'Başta mesafeli, sonra destekleyici',
    teachingStyle: 'Meydan okuyucu görevler ve ödüllerle öğretir',
    modelUrl: '/models/yuki.vrm'
  },
  {
    id: '3',
    name: 'Rei',
    type: 'kuudere',
    emoji: '🌙',
    color: '#6C5CE7',
    gradient: 'linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%)',
    description: 'Sakin ve mantıklı. Sistematik öğretir.',
    personality: 'Soğukkanlı, analitik ve sabırlı',
    teachingStyle: 'Yapılandırılmış dersler ve net açıklamalar',
    modelUrl: '/models/rei.vrm'
  },
  {
    id: '4',
    name: 'Hana',
    type: 'dandere',
    emoji: '🌺',
    color: '#FD79A8',
    gradient: 'linear-gradient(135deg, #FD79A8 0%, #FDCB92 100%)',
    description: 'Utangaç ama çok özenli ve detaylı anlatır.',
    personality: 'Nazik, utangaç ve düşünceli',
    teachingStyle: 'Yavaş tempolu, detaylı ve tekrarlı öğretim',
    modelUrl: '/models/hana.vrm'
  },
  {
    id: '5',
    name: 'Sensei Akira',
    type: 'sensei',
    emoji: '📚',
    color: '#00B894',
    gradient: 'linear-gradient(135deg, #00B894 0%, #00CEC9 100%)',
    description: 'Profesyonel öğretmen. Akademik yaklaşım.',
    personality: 'Otoriter, bilgili ve profesyonel',
    teachingStyle: 'Geleneksel ders yapısı ve sınavlar',
    modelUrl: '/models/akira.vrm'
  }
];