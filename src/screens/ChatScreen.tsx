// src/screens/ChatScreen.tsx
import React, { useState, useRef, useEffect } from 'react';
import './ChatScreen.css';
import { characters } from '../utils/characters';
import { getAIResponse } from '../utils/aiResponses';
import { doc, updateDoc, increment } from 'firebase/firestore';
import { db, auth } from '../services/firebase';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatScreenProps {
  characterId: string;
  username: string;
  onBack: () => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ characterId, username, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showXPGain, setShowXPGain] = useState(false);
  const [xpGained, setXpGained] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Seçilen karakteri bul
  const character = characters.find(c => c.id === characterId) || characters[0];

  // Otomatik scroll
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Başlangıç mesajı
  useEffect(() => {
    const greetings: { [key: string]: string } = {
      'genki': `Konnichiwa ${username}-chan! 🌸 Ben ${character.name}! Bugün harika şeyler öğreneceğiz! Genki genki! ✨`,
      'tsundere': `Hmph! ${username}-san... Sana öğretmek zorunda değilim ama... İstersen yardım edebilirim belki... 😤`,
      'kuudere': `Merhaba ${username}-san. Ben ${character.name}. Verimli bir ders yapalım. Hazır mısınız?`,
      'dandere': `A-ah... M-merhaba ${username}-san... Ben ${character.name}... Birlikte öğrenebiliriz... eğer istersen... 😊`,
      'sensei': `Hoş geldiniz ${username}-san. Ben ${character.name} Sensei. Bugün ne öğrenmek istersiniz?`
    };

    const welcomeMessage: Message = {
      id: Date.now().toString(),
      text: greetings[character.type] || `Merhaba ${username}!`,
      isUser: false,
      timestamp: new Date()
    };

    setMessages([welcomeMessage]);
  }, [character, username]);

  // XP güncelleme fonksiyonu
  const updateUserXP = async (xp: number) => {
    if (auth.currentUser) {
      try {
        const userRef = doc(db, 'users', auth.currentUser.uid);
        await updateDoc(userRef, {
          xp: increment(xp),
          totalMessages: increment(1),
          level: increment(Math.floor(xp / 100)) // Her 100 XP'de 1 level
        });
        
        // XP kazanma animasyonu
        setXpGained(xp);
        setShowXPGain(true);
        setTimeout(() => setShowXPGain(false), 2000);
      } catch (error) {
        console.error('XP güncelleme hatası:', error);
      }
    }
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;

    // Kullanıcı mesajını ekle
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // XP hesaplama (mesaj uzunluğuna göre)
    const baseXP = 10;
    const bonusXP = Math.min(inputText.length / 10, 10); // Max 10 bonus XP
    const totalXP = Math.floor(baseXP + bonusXP);
    
    // XP güncelle
    await updateUserXP(totalXP);

    // AI yanıtı
    setTimeout(() => {
      const aiResponse = getAIResponse(inputText, character.type);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="chat-container" style={{ background: character.gradient }}>
      <div className="chat-header">
        <button className="back-button" onClick={onBack}>
          ← Geri
        </button>
        <div className="character-info">
          <span className="character-emoji">{character.emoji}</span>
          <span className="character-name">{character.name}</span>
        </div>
        <div className="header-stats">
          <span>🔥 Aktif</span>
        </div>
      </div>

      {/* XP Kazanma Animasyonu */}
      {showXPGain && (
        <div className="xp-gain-popup">
          +{xpGained} XP! 🎉
        </div>
      )}

      <div className="messages-container">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.isUser ? 'user-message' : 'ai-message'}`}
          >
            {!message.isUser && (
              <div className="message-avatar">{character.emoji}</div>
            )}
            <div className="message-bubble">
              <p>{message.text}</p>
              <span className="message-time">
                {message.timestamp.toLocaleTimeString('tr-TR', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="typing-indicator">
            <div className="typing-avatar">{character.emoji}</div>
            <div className="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Mesajını yaz..."
          className="message-input"
        />
        <button onClick={handleSend} className="send-button">
          Gönder →
        </button>
      </div>
    </div>
  );
};

export default ChatScreen;