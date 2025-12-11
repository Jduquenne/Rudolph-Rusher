import { useNavigate } from 'react-router-dom';
import { Play, Trophy, Settings } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export const Menu = () => {
    const navigate = useNavigate();
    const { startGame } = useGameStore();

    const handlePlay = () => {
        startGame(); // Reset immédiat
        navigate('/game');
    };

    const btnClass = "w-64 py-4 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg shadow-lg transition-transform active:scale-95";

    return (
        <div className="flex-1 flex flex-col items-center justify-center gap-6 p-6">
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600 mb-8 text-center drop-shadow-sm">
                Rudolph<br />Rusher🎄
            </h1>

            <button onClick={handlePlay} className={`${btnClass} bg-green-600 hover:bg-green-500 text-white`}>
                <Play fill="currentColor" /> JOUER
            </button>

            <button onClick={() => navigate('/highscores')} className={`${btnClass} bg-white text-slate-900`}>
                <Trophy /> SCORES
            </button>

            {/* Paramètres (Placeholder pour l'instant) */}
            <button onClick={() => navigate('/settings')} className={`${btnClass} bg-slate-700 text-slate-300 hover:bg-slate-600`}>
                <Settings /> PARAMÈTRES
            </button>

            <p className="absolute bottom-6 text-xs text-slate-500">v1.0.0 • Jason Duquenne</p>
        </div>
    );
};