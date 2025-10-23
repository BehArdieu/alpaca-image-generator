import React from 'react';

const ActionButtons = ({ alpacaConfig, setAlpacaConfig }) => {
  // Fonction pour randomiser l'alpaca
  const randomizeAlpaca = () => {
    const randomConfig = {
      hair: getRandomStyle('hair'),
      ears: getRandomStyle('ears'),
      eyes: getRandomStyle('eyes'),
      mouth: getRandomStyle('mouth'),
      neck: getRandomStyle('neck'),
      leg: getRandomStyle('leg'),
      accessories: getRandomStyle('accessories'),
      background: getRandomStyle('background')
    };
    setAlpacaConfig(randomConfig);
  };

  // Fonction pour obtenir un style aléatoire
  const getRandomStyle = (part) => {
    const styles = {
      hair: ['default', 'short', 'bang', 'elegant', 'quiff', 'curls', 'fancy'],
      ears: ['default', 'tilt-backward', 'tilt-forward'],
      eyes: ['default', 'angry', 'naughty', 'panda', 'smart', 'star'],
      mouth: ['default', 'astonished', 'eating', 'laugh', 'tongue'],
      neck: ['default', 'bend-backward', 'bend-forward', 'thick'],
      leg: ['default', 'bubble-tea', 'cookie', 'game-console', 'tilt-backward', 'tilt-forward'],
      accessories: ['default', 'earings', 'flower', 'glasses', 'headphone'],
      background: ['blue50', 'blue60', 'blue70', 'darkblue30', 'darkblue50', 'darkblue70', 
                  'green50', 'green60', 'green70', 'grey40', 'grey70', 'grey80',
                  'red50', 'red60', 'red70', 'yellow50', 'yellow60', 'yellow70']
    };
    
    const partStyles = styles[part] || ['default'];
    return partStyles[Math.floor(Math.random() * partStyles.length)];
  };

  // Fonction pour télécharger l'image
  const downloadAlpaca = async () => {
    try {
      // Créer un canvas
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Définir la taille du canvas (même que l'alpaca)
      canvas.width = 300;
      canvas.height = 400;
      
      // Fonction pour charger une image
      const loadImage = (src) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = src;
        });
      };
      
      // Fonction pour construire le chemin de l'image
      const getImagePath = (part, style) => {
        return `/assets/${part}/${style}.png`;
      };
      
      // Charger toutes les images dans l'ordre des z-index
      const images = await Promise.all([
        loadImage(getImagePath('backgrounds', alpacaConfig.background)),
        loadImage('/assets/nose.png'),
        loadImage(getImagePath('ears', alpacaConfig.ears)),
        loadImage(getImagePath('neck', alpacaConfig.neck)),
        loadImage(getImagePath('leg', alpacaConfig.leg)),
        loadImage(getImagePath('eyes', alpacaConfig.eyes)),
        loadImage(getImagePath('mouth', alpacaConfig.mouth)),
        loadImage(getImagePath('hair', alpacaConfig.hair)),
        alpacaConfig.accessories !== 'default' ? 
          loadImage(getImagePath('accessories', alpacaConfig.accessories)) : null
      ].filter(Boolean));
      
      // Dessiner les images sur le canvas dans l'ordre
      images.forEach(img => {
        if (img) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
      });
      
      // Convertir en blob et télécharger
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `alpaca-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, 'image/png');
      
    } catch (error) {
      console.error('Erreur lors du téléchargement:', error);
      alert('Erreur lors de la génération de l\'image. Veuillez réessayer.');
    }
  };

  return (
    <div className="action-buttons">
      <button className="random-button" onClick={randomizeAlpaca}>
        <span className="button-icon">🎲</span>
        Aléatoire
      </button>
      <button className="download-button" onClick={downloadAlpaca}>
        <span className="button-icon">⬇️</span>
        Télécharger
      </button>
    </div>
  );
};

export default ActionButtons;
