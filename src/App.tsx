// src/App.tsx
import React, { useState, useEffect } from 'react';
import './App.css';
import './i18n'; // i18n yapılandırmasını import et
import LoginScreen from './screens/LoginScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import CharacterSelectScreen from './screens/CharacterSelectScreen';
import ChatScreen from './screens/ChatScreen';
import DashboardScreen from './screens/DashboardScreen';
import LessonsScreen from './screens/LessonsScreen';
import { auth, db } from './services/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { characters } from './utils/characters';

type Screen = 'dashboard' | 'character-select' | 'chat' | 'lessons' | 'practice' | 'leaderboard' | 'profile' | 'settings';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null);
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);

  useEffect(() => {
    // Firebase auth durumunu dinle
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log('Auth state changed:', user?.email);
      
      if (user) {
        setIsLoggedIn(true);
        setUsername(user.displayName || 'Kullanıcı');
        
        try {
          console.log('Fetching user doc for:', user.uid);
          // Kullanıcı profilini kontrol et
          const userDocRef = doc(db, 'users', user.uid);
          const userDoc = await getDoc(userDocRef);
          
          console.log('User doc exists:', userDoc.exists());
          
          if (userDoc.exists()) {
            const userData = userDoc.data();
            console.log('User data:', userData);
            setUserProfile(userData);
            
            // Onboarding tamamlanmış mı kontrol et
            if (!userData.onboardingCompleted) {
              console.log('Needs onboarding - onboardingCompleted false');
              setNeedsOnboarding(true);
            } else {
              console.log('Onboarding already completed');
              setNeedsOnboarding(false);
            }
          } else {
            console.log('User doc not found, creating new user, needs onboarding');
            // Yeni kullanıcı için temel döküman oluştur
            await setDoc(doc(db, 'users', user.uid), {
              uid: user.uid,
              email: user.email,
              username: user.displayName || 'Kullanıcı',
              createdAt: new Date(),
              onboardingCompleted: false
            });
            setNeedsOnboarding(true);
          }
          
          setLoading(false); // Loading'i burada kapat
        } catch (error) {
          console.error('Error fetching user data:', error);
          setLoading(false);
        }
      } else {
        console.log('No user, logging out');
        setIsLoggedIn(false);
        setSelectedCharacter(null);
        setCurrentScreen('dashboard');
        setNeedsOnboarding(false);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleCharacterSelect = (characterId: string) => {
    setSelectedCharacter(characterId);
    setCurrentScreen('chat');
  };

  const handleNavigation = (screen: string) => {
    setCurrentScreen(screen as Screen);
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      setCurrentScreen('dashboard');
      setSelectedCharacter(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="App">
        <div className="app-header">
          <h1>🌸 Yükleniyor...</h1>
          <p>Lütfen bekleyin...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <LoginScreen onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  if (needsOnboarding) {
    return <OnboardingScreen onComplete={() => {
      setNeedsOnboarding(false);
      window.location.reload(); // Sayfayı yenile
    }} />;
  }

  // Ekran yönlendirmesi
  switch (currentScreen) {
    case 'dashboard':
      return <DashboardScreen userProfile={userProfile} onNavigate={handleNavigation} />;
    
    case 'character-select':
      return <CharacterSelectScreen onCharacterSelect={handleCharacterSelect} />;
    
    case 'chat':
      if (!selectedCharacter) {
        setCurrentScreen('character-select');
        return null;
      }
      return (
        <ChatScreen 
          characterId={selectedCharacter} 
          username={username}
          onBack={() => setCurrentScreen('dashboard')}
        />
      );
    
    case 'lessons':
      return (
        <LessonsScreen 
          userProfile={userProfile} 
          onNavigate={handleNavigation}
        />
      );
    
    case 'practice':
      return (
        <div className="App">
          <div className="app-header">
            <h1>🎯 Pratik</h1>
            <p>Yakında eklenecek...</p>
            <button 
              className="start-button" 
              onClick={() => setCurrentScreen('dashboard')}
            >
              Ana Sayfaya Dön
            </button>
          </div>
        </div>
      );
    
    case 'leaderboard':
      return (
        <div className="App">
          <div className="app-header">
            <h1>🏆 Liderlik Tablosu</h1>
            <p>Yakında eklenecek...</p>
            <button 
              className="start-button" 
              onClick={() => setCurrentScreen('dashboard')}
            >
              Ana Sayfaya Dön
            </button>
          </div>
        </div>
      );
    
    case 'profile':
      return (
        <div className="App">
          <div className="app-header">
            <h1>👤 Profil</h1>
            <h2>{userProfile?.username}</h2>
            <p>Level {userProfile?.level} • {userProfile?.xp} XP</p>
            <button 
              className="start-button" 
              onClick={() => setCurrentScreen('dashboard')}
              style={{ marginTop: 20 }}
            >
              Ana Sayfaya Dön
            </button>
            <button 
              className="logout-button" 
              onClick={handleLogout}
              style={{
                marginTop: 10,
                background: 'transparent',
                border: '2px solid white',
                padding: '10px 30px'
              }}
            >
              Çıkış Yap
            </button>
          </div>
        </div>
      );
    
    case 'settings':
      return (
        <div className="App">
          <div className="app-header">
            <h1>⚙️ Ayarlar</h1>
            <p>Yakında eklenecek...</p>
            <button 
              className="start-button" 
              onClick={() => setCurrentScreen('dashboard')}
            >
              Ana Sayfaya Dön
            </button>
          </div>
        </div>
      );
    
    default:
      return <DashboardScreen userProfile={userProfile} onNavigate={handleNavigation} />;
  }
}

export default App;