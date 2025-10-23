import React from 'react';

const AccessorySelector = ({ selectedPart, setSelectedPart }) => {
  const parts = [
    { key: 'hair', label: 'Cheveux' },
    { key: 'ears', label: 'Oreilles' },
    { key: 'eyes', label: 'Yeux' },
    { key: 'mouth', label: 'Bouche' },
    { key: 'neck', label: 'Cou' },
    { key: 'leg', label: 'Jambes' },
    { key: 'accessories', label: 'Accessoires' },
    { key: 'background', label: 'Arrière-plan' }
  ];

  return (
    <div className="accessory-selector">
      <h3>ACCESSORISER L'ALPACA</h3>
      <div className="parts-grid">
        {parts.map(part => (
          <button
            key={part.key}
            className={`part-button ${selectedPart === part.key ? 'selected' : ''}`}
            onClick={() => setSelectedPart(part.key)}
          >
            {part.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AccessorySelector;
