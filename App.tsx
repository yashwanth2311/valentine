
import React, { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import ValentineAsk from './components/ValentineAsk';
import Celebration from './components/Celebration';
import MemoryWall from './components/MemoryWall';
import { AppState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('asking');

  const handleYes = () => {
    setState('celebrating');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShowMemories = () => {
    setState('memories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-100 to-red-50 flex flex-col items-center justify-center py-12 px-4 selection:bg-rose-200">
      <FloatingHearts />
      
      <main className="relative z-10 w-full flex flex-col items-center justify-center">
        {state === 'asking' && (
          <div className="animate-in fade-in zoom-in duration-700 w-full flex justify-center">
            <ValentineAsk onYes={handleYes} />
          </div>
        )}

        {state === 'celebrating' && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 w-full">
            <Celebration onMemoriesClick={handleShowMemories} />
          </div>
        )}

        {state === 'memories' && (
          <div className="animate-in fade-in zoom-in duration-1000 w-full">
            <MemoryWall />
          </div>
        )}
      </main>

      {/* Footer Decoration */}
      <footer className="mt-12 text-rose-300 font-romantic text-xl z-10 text-center">
        Made with ❤️ specifically for you budduluuuu❤️
      </footer>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoom-in {
          from { transform: scale(0.95); }
          to { transform: scale(1); }
        }
        @keyframes slide-in-from-bottom {
          from { transform: translateY(20px); }
          to { transform: translateY(0); }
        }
        .animate-in {
          animation-fill-mode: forwards;
        }
        .fade-in {
          animation-name: fade-in;
        }
        .zoom-in {
          animation-name: zoom-in;
        }
        .duration-700 {
          animation-duration: 700ms;
        }
        .duration-1000 {
          animation-duration: 1000ms;
        }
      `}</style>
    </div>
  );
};

export default App;
