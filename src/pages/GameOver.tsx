import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { saveScore, isNewHighScore } from '../lib/highscore';
import { RefreshCcw, Home } from 'lucide-react';

export const GameOver = () => {
    const navigate = useNavigate();
    const { score, startGame } = useGameStore();
    const [name, setName] = useState('');
    const [saved, setSaved] = useState(false);
    const isHigh = isNewHighScore(score);

    const handleSave = () => {
        if (!name.trim()) return;
        saveScore(name, score);
        setSaved(true);
    };

    const handleRestart = () => {
        startGame(); // 1. On reset le jeu (status devient 'playing')
        navigate('/game'); // 2. ENSUITE on navigue. GameView verra 'playing' dès son arrivée.
    };

    const handleHome = () => {
        startGame();
        navigate('/menu');
    }

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6 text-center">
            <h1 className="text-4xl font-black text-white">FIN DE PARTIE</h1>

            <div className="bg-slate-800 p-6 rounded-2xl w-full max-w-xs border border-slate-700">
                <p className="text-slate-400 uppercase text-sm font-bold tracking-widest">Score Final</p>
                <p className="text-6xl font-black text-green-400 my-2">{score}</p>
                {isHigh && <p className="text-yellow-400 font-bold animate-pulse">NOUVEAU RECORD !</p>}
            </div>

            {!saved && isHigh ? (
                <div className="w-full max-w-xs flex gap-2">
                    <input
                        type="text"
                        placeholder="Ton nom"
                        className="flex-1 bg-slate-800 rounded-lg px-4 border border-slate-600 focus:border-green-500 outline-none h-12"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        maxLength={10}
                    />
                    <button
                        onClick={handleSave}
                        className="bg-green-600 text-white font-bold px-4 rounded-lg h-12 disabled:opacity-50"
                        disabled={!name}
                    >
                        OK
                    </button>
                </div>
            ) : (
                <div className="h-12"></div> // Spacer
            )}

            <div className="flex gap-4 w-full max-w-xs mt-4">
                <button onClick={handleRestart} className="flex-1 bg-white text-slate-900 h-14 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200">
                    <RefreshCcw size={20} /> Rejouer
                </button>
                <button onClick={handleHome} className="w-14 bg-slate-800 text-white h-14 rounded-xl flex items-center justify-center hover:bg-slate-700">
                    <Home size={20} />
                </button>
            </div>
        </div>
    );
};