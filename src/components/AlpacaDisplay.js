import React from 'react';

const AlpacaDisplay = ({ alpacaConfig }) => {
  // Fonction pour construire le chemin de l'image
  const getImagePath = (part, style) => {
    return `/assets/${part}/${style}.png`;
  };

  return (
    <div className="alpaca-display">
      <div className="alpaca-container">
        {/* Fond */}
        <img 
          src={getImagePath('backgrounds', alpacaConfig.background)} 
          alt="Background" 
          className="background"
        />
        
        {/* Corps de l'alpaca - nous commencerons par le nez comme base */}
        <img 
          src="/assets/nose.png" 
          alt="Nose" 
          className="nose"
        />
        
        {/* Cheveux */}
        <img 
          src={getImagePath('hair', alpacaConfig.hair)} 
          alt="Hair" 
          className="hair"
        />
        
        {/* Oreilles */}
        <img 
          src={getImagePath('ears', alpacaConfig.ears)} 
          alt="Ears" 
          className="ears"
        />
        
        {/* Yeux */}
        <img 
          src={getImagePath('eyes', alpacaConfig.eyes)} 
          alt="Eyes" 
          className="eyes"
        />
        
        {/* Bouche */}
        <img 
          src={getImagePath('mouth', alpacaConfig.mouth)} 
          alt="Mouth" 
          className="mouth"
        />
        
        {/* Cou */}
        <img 
          src={getImagePath('neck', alpacaConfig.neck)} 
          alt="Neck" 
          className="neck"
        />
        
        {/* Jambes */}
        <img 
          src={getImagePath('leg', alpacaConfig.leg)} 
          alt="Leg" 
          className="leg"
        />
        
        {/* Accessoires */}
        {alpacaConfig.accessories !== 'default' && (
          <img 
            src={getImagePath('accessories', alpacaConfig.accessories)} 
            alt="Accessories" 
            className="accessories"
          />
        )}
      </div>
    </div>
  );
};

export default AlpacaDisplay;
