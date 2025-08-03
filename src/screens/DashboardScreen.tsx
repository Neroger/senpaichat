// src/screens/DashboardScreen.tsx
import React from 'react';
import './DashboardScreen.css';
import { FaFire, FaStar, FaBook, FaTrophy, FaChartLine, FaComments } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

interface DashboardScreenProps {
  userProfile: any;
  onNavigate: (screen: string) => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ userProfile, onNavigate }) => {
  const { t, i18n } = useTranslation();
  
  // XP için level hesaplama
  const calculateLevel = (xp: number) => {
    return Math.floor(xp / 100) + 1;
  };

  const nextLevelXP = (userProfile.level * 100);
  const currentLevelProgress = (userProfile.xp % 100);
  const progressPercentage = (currentLevelProgress / 100) * 100;

  // Hedef dil bayrağı
  const languageFlags: { [key: string]: string } = {
    en: '🇬🇧',
    ja: '🇯🇵',
    ko: '🇰🇷',
    es: '🇪🇸',
    fr: '🇫🇷',
    de: '🇩🇪',
    it: '🇮🇹',
    pt: '🇵🇹',
    ru: '🇷🇺',
    zh: '🇨🇳',
    ar: '🇸🇦',
    tr: '🇹🇷'
  };

  // Dil isimlerini çevir
  const getLanguageName = (langCode: string) => {
    return t(`languages.${langCode}`);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="user-info">
          <h1>{t('dashboard.greeting', { name: userProfile.username })}</h1>
          <p className="learning-language">
            {t('dashboard.learningLanguage', { 
              flag: languageFlags[userProfile.targetLanguage || 'en'], 
              language: getLanguageName(userProfile.targetLanguage || 'en') 
            })}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="dashboard-lang-switcher">
            <button 
              className={`dashboard-lang-button ${i18n.language === 'tr' ? 'active' : ''}`}
              onClick={() => i18n.changeLanguage('tr')}
            >
              🇹🇷
            </button>
            <button 
              className={`dashboard-lang-button ${i18n.language === 'en' ? 'active' : ''}`}
              onClick={() => i18n.changeLanguage('en')}
            >
              🇬🇧
            </button>
          </div>
          <button className="settings-button" onClick={() => onNavigate('settings')}>
            ⚙️
          </button>
        </div>
      </div>

      {/* İlerleme Kartı */}
      <div className="progress-card">
        <div className="level-info">
          <div className="level-badge">
            <span className="level-number">{t('dashboard.level', { level: userProfile.level })}</span>
            <FaStar className="level-icon" />
          </div>
          <div className="xp-info">
            <span>{t('dashboard.xp', { 
              current: userProfile.xp, 
              next: nextLevelXP 
            })}</span>
          </div>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* İstatistik Kartları */}
      <div className="stats-grid">
        <div className="stat-card streak">
          <FaFire className="stat-icon" />
          <div className="stat-content">
            <h3>{userProfile.streak || 0}</h3>
            <p>{t('dashboard.streak')}</p>
          </div>
        </div>

        <div className="stat-card words">
          <FaBook className="stat-icon" />
          <div className="stat-content">
            <h3>{userProfile.wordsLearned || 0}</h3>
            <p>{t('dashboard.wordsLearned')}</p>
          </div>
        </div>

        <div className="stat-card lessons">
          <FaTrophy className="stat-icon" />
          <div className="stat-content">
            <h3>{userProfile.lessonsCompleted || 0}</h3>
            <p>{t('dashboard.lessonsCompleted')}</p>
          </div>
        </div>

        <div className="stat-card messages">
          <FaComments className="stat-icon" />
          <div className="stat-content">
            <h3>{userProfile.totalMessages || 0}</h3>
            <p>{t('dashboard.totalMessages')}</p>
          </div>
        </div>
      </div>

      {/* Hızlı Erişim Butonları */}
      <div className="quick-actions">
        <h2>{t('dashboard.todayQuestion')}</h2>
        
        <div className="action-buttons">
          <button 
            className="action-button chat"
            onClick={() => onNavigate('character-select')}
          >
            <span className="action-icon">💬</span>
            <div className="action-content">
              <h3>{t('dashboard.quickActions.chat.title')}</h3>
              <p>{t('dashboard.quickActions.chat.desc')}</p>
            </div>
          </button>

          <button 
            className="action-button lessons"
            onClick={() => onNavigate('lessons')}
          >
            <span className="action-icon">📚</span>
            <div className="action-content">
              <h3>{t('dashboard.quickActions.lessons.title')}</h3>
              <p>{t('dashboard.quickActions.lessons.desc')}</p>
            </div>
          </button>

          <button 
            className="action-button practice"
            onClick={() => onNavigate('practice')}
          >
            <span className="action-icon">🎯</span>
            <div className="action-content">
              <h3>{t('dashboard.quickActions.practice.title')}</h3>
              <p>{t('dashboard.quickActions.practice.desc')}</p>
            </div>
          </button>

          <button 
            className="action-button leaderboard"
            onClick={() => onNavigate('leaderboard')}
          >
            <span className="action-icon">🏆</span>
            <div className="action-content">
              <h3>{t('dashboard.quickActions.leaderboard.title')}</h3>
              <p>{t('dashboard.quickActions.leaderboard.desc')}</p>
            </div>
          </button>
        </div>
      </div>

      {/* Günlük Hedef */}
      <div className="daily-goal">
        <h3>{t('dashboard.dailyGoal.title', { goal: userProfile.dailyGoal || 15 })}</h3>
        <div className="goal-progress">
          <div className="goal-bar">
            <div 
              className="goal-fill" 
              style={{ width: '30%' }} // TODO: Gerçek ilerleme hesaplanacak
            />
          </div>
          <span>{t('dashboard.dailyGoal.progress', { 
            current: 9, 
            goal: userProfile.dailyGoal || 15 
          })}</span>
        </div>
      </div>

      {/* Alt Navigasyon */}
      <div className="bottom-nav">
        <button className="nav-button active">
          <FaChartLine />
          <span>{t('dashboard.navigation.home')}</span>
        </button>
        <button className="nav-button" onClick={() => onNavigate('character-select')}>
          <FaComments />
          <span>{t('dashboard.navigation.chat')}</span>
        </button>
        <button className="nav-button" onClick={() => onNavigate('lessons')}>
          <FaBook />
          <span>{t('dashboard.navigation.lessons')}</span>
        </button>
        <button className="nav-button" onClick={() => onNavigate('profile')}>
          <FaTrophy />
          <span>{t('dashboard.navigation.profile')}</span>
        </button>
      </div>
    </div>
  );
};

export default DashboardScreen;