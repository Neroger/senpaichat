// src/screens/OnboardingScreen.tsx
import React, { useState } from 'react';
import './OnboardingScreen.css';
import { supportedLanguages, LanguageLevel } from '../types/languages';
import { doc, setDoc } from 'firebase/firestore';
import { db, auth } from '../services/firebase';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [nativeLanguage, setNativeLanguage] = useState('tr');
  const [targetLanguage, setTargetLanguage] = useState('');
  const [currentLevel, setCurrentLevel] = useState<LanguageLevel>(LanguageLevel.A1);
  const [learningGoal, setLearningGoal] = useState('');
  const [dailyGoal, setDailyGoal] = useState(15); // dakika

  const learningGoals = [
    { id: 'travel', icon: '✈️', title: 'Seyahat', desc: 'Tatillerde iletişim kurabilmek' },
    { id: 'business', icon: '💼', title: 'İş/Kariyer', desc: 'Profesyonel gelişim için' },
    { id: 'education', icon: '🎓', title: 'Eğitim', desc: 'Akademik çalışmalar için' },
    { id: 'culture', icon: '🎭', title: 'Kültür', desc: 'Film, dizi, kitap anlayabilmek' },
    { id: 'social', icon: '👥', title: 'Sosyal', desc: 'Yeni insanlarla tanışmak' },
    { id: 'hobby', icon: '🎮', title: 'Hobi', desc: 'Kişisel ilgi ve merak' }
  ];

  const dailyGoals = [
    { minutes: 5, label: 'Rahat', desc: 'Günde 5 dakika' },
    { minutes: 15, label: 'Normal', desc: 'Günde 15 dakika' },
    { minutes: 30, label: 'Ciddi', desc: 'Günde 30 dakika' },
    { minutes: 60, label: 'Yoğun', desc: 'Günde 1 saat' }
  ];

  const handleComplete = async () => {
    if (auth.currentUser) {
      // updateDoc yerine setDoc kullan (döküman yoksa oluşturur)
      await setDoc(doc(db, 'users', auth.currentUser.uid), {
        uid: auth.currentUser.uid,
        email: auth.currentUser.email,
        username: auth.currentUser.displayName || 'Kullanıcı',
        nativeLanguage,
        targetLanguage,
        currentLevel,
        learningGoal,
        dailyGoal,
        onboardingCompleted: true,
        createdAt: new Date(),
        // Başlangıç değerleri
        level: 1,
        xp: 0,
        streak: 0,
        totalMessages: 0,
        wordsLearned: 0,
        lessonsCompleted: 0
      });
    }
    onComplete();
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="onboarding-step">
            <h2>🌍 Ana Diliniz Nedir?</h2>
            <p>Size özel içerik sunabilmemiz için ana dilinizi seçin</p>
            <div className="language-grid">
              {supportedLanguages.map(lang => (
                <button
                  key={lang.code}
                  className={`language-card ${nativeLanguage === lang.code ? 'selected' : ''}`}
                  onClick={() => setNativeLanguage(lang.code)}
                >
                  <span className="flag">{lang.flag}</span>
                  <span className="name">{lang.nativeName}</span>
                </button>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="onboarding-step">
            <h2>🎯 Hangi Dili Öğrenmek İstiyorsunuz?</h2>
            <p>Anime karakterleriyle birlikte öğreneceğiniz dili seçin</p>
            <div className="language-grid">
              {supportedLanguages
                .filter(lang => lang.code !== nativeLanguage)
                .map(lang => (
                  <button
                    key={lang.code}
                    className={`language-card ${targetLanguage === lang.code ? 'selected' : ''}`}
                    onClick={() => setTargetLanguage(lang.code)}
                  >
                    <span className="flag">{lang.flag}</span>
                    <span className="name">{lang.nativeName}</span>
                  </button>
                ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="onboarding-step">
            <h2>📊 Mevcut Seviyeniz Nedir?</h2>
            <p>{supportedLanguages.find(l => l.code === targetLanguage)?.name} dilinde seviyenizi belirtin</p>
            <div className="level-grid">
              <button
                className={`level-card ${currentLevel === LanguageLevel.A1 ? 'selected' : ''}`}
                onClick={() => setCurrentLevel(LanguageLevel.A1)}
              >
                <h3>A1 - Başlangıç</h3>
                <p>Hiç bilmiyorum veya çok az biliyorum</p>
              </button>
              <button
                className={`level-card ${currentLevel === LanguageLevel.A2 ? 'selected' : ''}`}
                onClick={() => setCurrentLevel(LanguageLevel.A2)}
              >
                <h3>A2 - Temel</h3>
                <p>Basit cümleler kurabiliyorum</p>
              </button>
              <button
                className={`level-card ${currentLevel === LanguageLevel.B1 ? 'selected' : ''}`}
                onClick={() => setCurrentLevel(LanguageLevel.B1)}
              >
                <h3>B1 - Orta</h3>
                <p>Günlük konuşmaları anlayabiliyorum</p>
              </button>
              <button
                className={`level-card ${currentLevel === LanguageLevel.B2 ? 'selected' : ''}`}
                onClick={() => setCurrentLevel(LanguageLevel.B2)}
              >
                <h3>B2 - Orta Üstü</h3>
                <p>Akıcı konuşabiliyorum</p>
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="onboarding-step">
            <h2>🎯 Öğrenme Hedefiniz Nedir?</h2>
            <p>Size özel içerik önerebilmemiz için hedefinizi seçin</p>
            <div className="goal-grid">
              {learningGoals.map(goal => (
                <button
                  key={goal.id}
                  className={`goal-card ${learningGoal === goal.id ? 'selected' : ''}`}
                  onClick={() => setLearningGoal(goal.id)}
                >
                  <span className="icon">{goal.icon}</span>
                  <h3>{goal.title}</h3>
                  <p>{goal.desc}</p>
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="onboarding-step">
            <h2>⏰ Günlük Hedefiniz</h2>
            <p>Her gün ne kadar pratik yapmak istersiniz?</p>
            <div className="daily-goal-grid">
              {dailyGoals.map(goal => (
                <button
                  key={goal.minutes}
                  className={`goal-card ${dailyGoal === goal.minutes ? 'selected' : ''}`}
                  onClick={() => setDailyGoal(goal.minutes)}
                >
                  <h3>{goal.label}</h3>
                  <p>{goal.desc}</p>
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return nativeLanguage !== '';
      case 2: return targetLanguage !== '';
      case 3: return true; // currentLevel her zaman bir değere sahip
      case 4: return learningGoal !== '';
      case 5: return dailyGoal > 0;
      default: return false;
    }
  };

  return (
    <div className="onboarding-container">
      <div className="onboarding-card">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>

        {renderStep()}

        <div className="navigation-buttons">
          {step > 1 && (
            <button 
              className="back-button"
              onClick={() => setStep(step - 1)}
            >
              Geri
            </button>
          )}
          
          {step < 5 ? (
            <button 
              className="next-button"
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
            >
              İleri
            </button>
          ) : (
            <button 
              className="complete-button"
              onClick={handleComplete}
              disabled={!canProceed()}
            >
              Başla! 🚀
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingScreen;