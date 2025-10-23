import React from 'react';
import AccessorySelector from './AccessorySelector';
import StyleSelector from './StyleSelector';

const CustomizationPanel = ({ 
  alpacaConfig, 
  setAlpacaConfig, 
  selectedPart, 
  setSelectedPart 
}) => {
  return (
    <div className="customization-panel">
      <h2>PERSONNALISER L'ALPACA</h2>
      
      <AccessorySelector 
        selectedPart={selectedPart}
        setSelectedPart={setSelectedPart}
      />
      
      <StyleSelector 
        selectedPart={selectedPart}
        alpacaConfig={alpacaConfig}
        setAlpacaConfig={setAlpacaConfig}
      />
    </div>
  );
};

export default CustomizationPanel;
