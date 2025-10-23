import React, { useState } from 'react';
import './App.css';
import AlpacaDisplay from './components/AlpacaDisplay';
import CustomizationPanel from './components/CustomizationPanel';
import ActionButtons from './components/ActionButtons';

function App() {
  // État pour gérer les personnalisations de l'alpaca
  const [alpacaConfig, setAlpacaConfig] = useState({
    hair: 'default',
    ears: 'default',
    eyes: 'default',
    mouth: 'default',
    neck: 'default',
    leg: 'default',
    accessories: 'default',
    background: 'blue50'
  });

  // État pour la partie actuellement sélectionnée
  const [selectedPart, setSelectedPart] = useState('hair');

  return (
    <div className="App">
      <div className="main-container">
        <AlpacaDisplay alpacaConfig={alpacaConfig} />
        <CustomizationPanel 
          alpacaConfig={alpacaConfig}
          setAlpacaConfig={setAlpacaConfig}
          selectedPart={selectedPart}
          setSelectedPart={setSelectedPart}
        />
      </div>
      <ActionButtons 
        alpacaConfig={alpacaConfig}
        setAlpacaConfig={setAlpacaConfig}
      />
    </div>
  );
}

export default App;
