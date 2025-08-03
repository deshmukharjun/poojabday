import { useState } from 'react';
import FriendForm from './components/FriendForm';
import PoojaView from './components/PoojaView';

function App() {
  const [mode, setMode] = useState('initial'); // 'initial', 'pooja', or 'friend'

  // Conditional rendering based on the mode state
  if (mode === 'pooja') {
    return <PoojaView />;
  }
  
  if (mode === 'friend') {
    return <FriendForm />;
  }

  // Initial landing page
  return (
    <div className="bg-pastel-bg min-h-screen flex items-center justify-center font-mono text-pastel-text p-4">
      <div className="w-full max-w-sm p-6 space-y-6 text-center">
        <h2 className="text-3xl font-bold uppercase tracking-wider text-pastel-pink drop-shadow-md">
          Welcome to Pooja's Party!
        </h2>
        <p className="text-xl">Are you Pooja?</p>
        <div className="flex flex-col space-y-4">
          <button
            onClick={() => setMode('pooja')}
            className="w-full py-3 px-8 bg-pastel-pink text-pastel-card font-bold text-lg rounded-lg shadow-lg hover:bg-pastel-pink/80 transition-colors uppercase tracking-wider"
          >
            Yes
          </button>
          <button
            onClick={() => setMode('friend')}
            className="w-full py-3 px-8 bg-pastel-pink text-pastel-card font-bold text-lg rounded-lg shadow-lg hover:bg-pastel-pink/80 transition-colors uppercase tracking-wider"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;