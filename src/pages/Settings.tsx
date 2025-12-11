import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export const Settings = () => {
    const navigate = useNavigate();
    const { numReindeers, difficultyMultiplier, setSettings } = useGameStore();

    const [reindeerCount, setReindeerCount] = useState(numReindeers);
    const [speedMultiplier, setSpeedMultiplier] = useState(difficultyMultiplier);
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        // Appliquer les changements au store
        setSettings(reindeerCount, speedMultiplier);
        setSaved(true);
        setTimeout(() => {
            setSaved(false);
            navigate('/menu');
        }, 1500);
    };

    const speedOptions = [
        { value: 1.0, label: 'Normal (x1.0 Score)' },
        { value: 1.5, label: 'Rapide (x1.5 Score)' },
        { value: 2.0, label: 'Expert (x2.0 Score)' },
        { value: 2.5, label: 'Folie (x2.5 Score)' },
    ];

    return (
        <div className="flex-1 flex flex-col p-6 text-white">
            <div className="flex items-center gap-4 mb-8">
                <button onClick={() => navigate('/menu')} className="p-2 bg-slate-800 rounded-lg text-white">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-white">Paramètres du Jeu</h1>
            </div>

            <div className="flex flex-col gap-6 p-4 bg-slate-800 rounded-xl border border-slate-700">

                {/* 1. Nombre de Rennes */}
                <div>
                    <label className="block text-slate-400 mb-2 font-bold">Nombre de Rennes ({reindeerCount})</label>
                    <input
                        type="range"
                        min="3"
                        max="12"
                        step="1"
                        value={reindeerCount}
                        onChange={(e) => setReindeerCount(Number(e.target.value))}
                        className="w-full h-2 bg-slate-700 rounded-lg cursor-pointer range-lg range-thumb-style"
                    />
                    <p className="text-xs text-slate-500 mt-1">Impacte la difficulté et le nombre de cibles à gérer.</p>
                </div>

                {/* 2. Vitesse de Jeu / Multiplicateur */}
                <div>
                    <label className="block text-slate-400 mb-2 font-bold">Vitesse de Jeu / Multiplicateur de Score</label>
                    {speedOptions.map(option => (
                        <div key={option.value} className="flex items-center mb-2">
                            <input
                                id={`speed-${option.value}`}
                                type="radio"
                                name="speed"
                                value={option.value}
                                checked={speedMultiplier === option.value}
                                onChange={() => setSpeedMultiplier(option.value)}
                                className="w-4 h-4 text-red-600 bg-slate-700 border-slate-600 focus:ring-red-500"
                            />
                            <label htmlFor={`speed-${option.value}`} className="ms-2 text-sm font-medium text-white">{option.label}</label>
                        </div>
                    ))}
                    <p className="text-xs text-slate-500 mt-1">Augmente la vitesse d'expiration des besoins mais augmente les points.</p>
                </div>

            </div>

            {/* Bouton de Sauvegarde */}
            <button
                onClick={handleSave}
                className="mt-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg bg-green-600 hover:bg-green-500 active:scale-95 flex items-center justify-center gap-2"
            >
                {saved ? (
                    <>
                        <CheckCircle /> Sauvegardé !
                    </>
                ) : (
                    "Sauvegarder et Revenir au Menu"
                )}
            </button>

        </div>
    );
};