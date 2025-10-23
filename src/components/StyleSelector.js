import React from 'react';

const StyleSelector = ({ selectedPart, alpacaConfig, setAlpacaConfig }) => {
  // Définir les styles disponibles pour chaque partie
  const styles = {
    hair: [
      { key: 'default', label: 'Défaut' },
      { key: 'short', label: 'Court' },
      { key: 'bang', label: 'Frange' },
      { key: 'elegant', label: 'Élégant' },
      { key: 'quiff', label: 'Quiff' },
      { key: 'curls', label: 'Boucles' },
      { key: 'fancy', label: 'Fantaisie' }
    ],
    ears: [
      { key: 'default', label: 'Défaut' },
      { key: 'tilt-backward', label: 'Incliné arrière' },
      { key: 'tilt-forward', label: 'Incliné avant' }
    ],
    eyes: [
      { key: 'default', label: 'Défaut' },
      { key: 'angry', label: 'En colère' },
      { key: 'naughty', label: 'Coquin' },
      { key: 'panda', label: 'Panda' },
      { key: 'smart', label: 'Intelligent' },
      { key: 'star', label: 'Étoile' }
    ],
    mouth: [
      { key: 'default', label: 'Défaut' },
      { key: 'astonished', label: 'Étonné' },
      { key: 'eating', label: 'Mangeant' },
      { key: 'laugh', label: 'Riant' },
      { key: 'tongue', label: 'Langue' }
    ],
    neck: [
      { key: 'default', label: 'Défaut' },
      { key: 'bend-backward', label: 'Plié arrière' },
      { key: 'bend-forward', label: 'Plié avant' },
      { key: 'thick', label: 'Épais' }
    ],
    leg: [
      { key: 'default', label: 'Défaut' },
      { key: 'bubble-tea', label: 'Thé aux bulles' },
      { key: 'cookie', label: 'Cookie' },
      { key: 'game-console', label: 'Console de jeu' },
      { key: 'tilt-backward', label: 'Incliné arrière' },
      { key: 'tilt-forward', label: 'Incliné avant' }
    ],
    accessories: [
      { key: 'default', label: 'Aucun' },
      { key: 'earings', label: 'Boucles d\'oreilles' },
      { key: 'flower', label: 'Fleur' },
      { key: 'glasses', label: 'Lunettes' },
      { key: 'headphone', label: 'Casque' }
    ],
    background: [
      { key: 'blue50', label: 'Bleu clair' },
      { key: 'blue60', label: 'Bleu moyen' },
      { key: 'blue70', label: 'Bleu foncé' },
      { key: 'darkblue30', label: 'Bleu marine clair' },
      { key: 'darkblue50', label: 'Bleu marine moyen' },
      { key: 'darkblue70', label: 'Bleu marine foncé' },
      { key: 'green50', label: 'Vert clair' },
      { key: 'green60', label: 'Vert moyen' },
      { key: 'green70', label: 'Vert foncé' },
      { key: 'grey40', label: 'Gris clair' },
      { key: 'grey70', label: 'Gris moyen' },
      { key: 'grey80', label: 'Gris foncé' },
      { key: 'red50', label: 'Rouge clair' },
      { key: 'red60', label: 'Rouge moyen' },
      { key: 'red70', label: 'Rouge foncé' },
      { key: 'yellow50', label: 'Jaune clair' },
      { key: 'yellow60', label: 'Jaune moyen' },
      { key: 'yellow70', label: 'Jaune foncé' }
    ]
  };

  const currentStyles = styles[selectedPart] || [];
  const currentStyle = alpacaConfig[selectedPart];

  const handleStyleChange = (styleKey) => {
    setAlpacaConfig(prev => ({
      ...prev,
      [selectedPart]: styleKey
    }));
  };

  return (
    <div className="style-selector">
      <h3>STYLE</h3>
      <div className="styles-grid">
        {currentStyles.map(style => (
          <button
            key={style.key}
            className={`style-button ${currentStyle === style.key ? 'selected' : ''}`}
            onClick={() => handleStyleChange(style.key)}
          >
            {style.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StyleSelector;
