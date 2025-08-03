// src/screens/CharacterSelectScreen.tsx
import React, { useState, Suspense } from 'react';
import './CharacterSelectScreen.css';
import { characters } from '../utils/characters';
import Avatar3D from '../components/Avatar3D';
import { useTranslation } from 'react-i18next';

interface CharacterSelectScreenProps {
  onCharacterSelect: (characterId: string) => void;
}

const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({ onCharacterSelect }) => {
  const { t } = useTranslation();
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null);
  const [hoveredCharacter, setHoveredCharacter] = useState<string | null>(null);

  const handleSelect = (characterId: string) => {
    setSelectedCharacter(characterId);
    // Küçük bir gecikmeyle seçimi onayla (animasyon için)
    setTimeout(() => {
      onCharacterSelect(characterId);
    }, 300);
  };

  return (
    <div className="character-select-container">
      <div className="character-select-header">
        <h1>🎌 {t('characters.selectTitle')}</h1>
        <p>{t('characters.selectSubtitle')}</p>
      </div>

      <div className="characters-grid">
        {characters.map((character) => (
          <div
            key={character.id}
            className={`character-card ${selectedCharacter === character.id ? 'selected' : ''}`}
            onClick={() => handleSelect(character.id)}
            onMouseEnter={() => setHoveredCharacter(character.id)}
            onMouseLeave={() => setHoveredCharacter(null)}
            style={{
              background: character.gradient,
              transform: selectedCharacter === character.id ? 'scale(1.05)' : 
                        hoveredCharacter === character.id ? 'scale(1.02)' : 'scale(1)'
            }}
          >
            {/* 3D Avatar veya Emoji */}
            <div className="character-avatar-container">
              {character.modelUrl ? (
                <Suspense fallback={
                  <div className="character-emoji">{character.emoji}</div>
                }>
                  <Avatar3D 
                    modelUrl={character.modelUrl} 
                    width={200} 
                    height={200}
                  />
                </Suspense>
              ) : (
                <>
                  <div className="character-emoji">{character.emoji}</div>
                  {/* Fallback 3D Avatar */}
                  <div className="character-3d-fallback">
                    <Avatar3D 
                    fallback={true} 
                    width={200} 
                    height={200} 
                    characterType={character.type}
                  />
                  </div>
                </>
              )}
            </div>
            
            <h3>{character.name}</h3>
            <p className="character-type">{character.type.toUpperCase()}</p>
            <p className="character-description">{character.description}</p>
            
            <div className="character-details">
              <div className="detail-item">
                <span className="detail-label">{t('characters.personality')}</span>
                <span>{character.personality}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">{t('characters.teachingStyle')}</span>
                <span>{character.teachingStyle}</span>
              </div>
            </div>

            <button className="select-button">
              {selectedCharacter === character.id ? t('characters.selected') : t('characters.selectButton')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CharacterSelectScreen;