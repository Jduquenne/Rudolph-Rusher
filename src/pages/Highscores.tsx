import { useNavigate } from 'react-router-dom';
import { getHighScores } from '../lib/highscore';
import { ArrowLeft, Trophy } from 'lucide-react';

export const Highscores = () => {
    const navigate = useNavigate();
    const scores = getHighScores();

    return (
        <div className="flex-1 flex flex-col p-6">
            <div className="flex items-center gap-4 mb-8">
                <button onClick={() => navigate('/menu')} className="p-2 bg-slate-800 rounded-lg text-white">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Trophy className="text-yellow-400" /> Meilleurs Scores
                </h1>
            </div>

            <div className="flex flex-col gap-3">
                {scores.length === 0 ? (
                    <p className="text-center text-slate-500 mt-10">Aucun score enregistré.</p>
                ) : (
                    scores.map((s, idx) => (
                        <div key={idx} className="bg-slate-800 p-4 rounded-xl flex justify-between items-center border border-slate-700">
                            <div className="flex items-center gap-4">
                                <span className={`text-xl font-black w-8 ${idx === 0 ? 'text-yellow-400' : 'text-slate-500'}`}>#{idx + 1}</span>
                                <span className="font-bold text-white">{s.name}</span>
                            </div>
                            <span className="font-mono text-green-400 font-bold">{s.score} pts</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};