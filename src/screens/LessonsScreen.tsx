// src/screens/LessonsScreen.tsx
import React, { useState, useEffect } from 'react';
import './LessonsScreen.css';
import { getLessonsByLevel, Lesson } from '../utils/lessons';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../services/firebase';

interface LessonsScreenProps {
  userProfile: any;
  onNavigate: (screen: string) => void;
  onStartLesson?: (lessonId: string) => void;
}

const LessonsScreen: React.FC<LessonsScreenProps> = ({ userProfile, onNavigate, onStartLesson }) => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  useEffect(() => {
    // Kullanıcının seviyesine göre dersleri getir
    const userLessons = getLessonsByLevel(userProfile.currentLevel);
    setLessons(userLessons);

    // Tamamlanan dersleri getir
    loadCompletedLessons();
  }, [userProfile.currentLevel]);

  const loadCompletedLessons = async () => {
    if (auth.currentUser) {
      try {
        const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          setCompletedLessons(data.completedLessons || []);
        }
      } catch (error) {
        console.error('Error loading completed lessons:', error);
      }
    }
  };

  const handleLessonClick = (lesson: Lesson) => {
    if (onStartLesson) {
      onStartLesson(lesson.id);
    } else {
      // Geçici olarak alert göster
      alert(`"${lesson.title}" dersi yakında eklenecek!`);
    }
  };

  const calculateProgress = () => {
    if (lessons.length === 0) return 0;
    return Math.round((completedLessons.length / lessons.length) * 100);
  };

  return (
    <div className="lessons-container">
      <div className="lessons-header">
        <button className="back-button" onClick={() => onNavigate('dashboard')}>
          ← Geri
        </button>
        <h1>Dersler</h1>
        <div className="level-badge">
          {userProfile.currentLevel}
        </div>
      </div>

      <div className="progress-section">
        <h3>İlerlemeniz</h3>
        <div className="overall-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${calculateProgress()}%` }}
            />
          </div>
          <span className="progress-text">
            {completedLessons.length} / {lessons.length} ders tamamlandı
          </span>
        </div>
      </div>

      <div className="lessons-categories">
        <div className="category-section">
          <h2>
            {userProfile.currentLevel === 'A1' ? '🌱 Başlangıç Seviyesi' : 
             userProfile.currentLevel === 'A2' ? '🌿 Temel Seviye' : 
             '🌳 Orta Seviye'}
          </h2>
          
          <div className="lessons-grid">
            {lessons.map((lesson, index) => {
              const isCompleted = completedLessons.includes(lesson.id);
              const isLocked = index > 0 && !completedLessons.includes(lessons[index - 1].id);
              
              return (
                <button
                  key={lesson.id}
                  className={`lesson-card ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}`}
                  onClick={() => !isLocked && handleLessonClick(lesson)}
                  disabled={isLocked}
                >
                  <div className="lesson-icon">
                    {isLocked ? '🔒' : lesson.icon}
                  </div>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.description}</p>
                  
                  <div className="lesson-info">
                    <span className="duration">
                      ⏱️ {lesson.duration} dk
                    </span>
                    <span className="xp-reward">
                      ⭐ {lesson.xpReward} XP
                    </span>
                  </div>
                  
                  {isCompleted && (
                    <div className="completed-badge">
                      ✅ Tamamlandı
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="tips-section">
        <h3>💡 İpucu</h3>
        <p>
          Dersleri sırayla tamamlamanız önerilir. Her ders bir öncekinin üzerine inşa edilmiştir.
        </p>
      </div>
    </div>
  );
};

export default LessonsScreen;