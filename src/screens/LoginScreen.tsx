// src/screens/LoginScreen.tsx
import React, { useState } from 'react';
import './LoginScreen.css';
import { loginUser, registerUser } from '../services/authService';
import { useTranslation } from 'react-i18next';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const { t, i18n } = useTranslation(); // i18n'i de ekliyoruz
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Dil değiştirme fonksiyonu
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        const result = await loginUser(email, password);
        if (result.success) {
          console.log('Giriş başarılı!', result.user);
          onLoginSuccess();
        } else {
          setError(result.error || t('auth.loginError'));
        }
      } else {
        const result = await registerUser(email, password, username);
        if (result.success) {
          console.log('Kayıt başarılı!', result.user);
          onLoginSuccess();
        } else {
          setError(result.error || t('auth.registerError'));
        }
      }
    } catch (err) {
      setError(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Dil değiştirme butonları */}
      <div className="language-switcher">
        <button 
          className={`lang-button ${i18n.language === 'tr' ? 'active' : ''}`}
          onClick={() => changeLanguage('tr')}
        >
          🇹🇷
        </button>
        <button 
          className={`lang-button ${i18n.language === 'en' ? 'active' : ''}`}
          onClick={() => changeLanguage('en')}
        >
          🇬🇧
        </button>
      </div>

      <div className="login-card">
        <div className="login-header">
          <h1>🌸 {t('auth.title')}</h1>
          <p>{t('auth.subtitle')}</p>
        </div>

        <div className="tab-buttons">
          <button 
            className={isLogin ? 'active' : ''} 
            onClick={() => setIsLogin(true)}
          >
            {t('auth.loginTab')}
          </button>
          <button 
            className={!isLogin ? 'active' : ''} 
            onClick={() => setIsLogin(false)}
          >
            {t('auth.registerTab')}
          </button>
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          {!isLogin && (
            <input
              type="text"
              placeholder={t('auth.username')}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              minLength={3}
            />
          )}
          
          <input
            type="email"
            placeholder={t('auth.email')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          
          <input
            type="password"
            placeholder={t('auth.password')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />

          <button 
            type="submit" 
            className="submit-button"
            disabled={loading}
          >
            {loading ? t('common.loading') : (isLogin ? t('auth.loginButton') : t('auth.registerButton'))}
          </button>
        </form>

        <div className="demo-info">
          <p>{t('auth.demoAccount')}</p>
          <p>📧 demo@senpaichat.com</p>
          <p>🔒 demo123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;