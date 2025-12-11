import { useCallback, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BASE_POINTS, INITIAL_LIVES, useGameStore, type NeedType, type Reindeer } from '../store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Utensils, Droplet, Menu } from 'lucide-react';
import renneImg from '../assets/happy.png';
import clsx from 'clsx';

export const GameView = () => {
    const navigate = useNavigate();
    const {
        status, reindeers, score, lives, streak, selectedItem, difficultyMultiplier, numReindeers,
        startGame, triggerRandomNeed, checkExpirations, selectItem, fulfillNeed
    } = useGameStore();

    // --- CYCLES DE VIE ---
    useEffect(() => {
        startGame();
        const spawnIntervalDuration = 2500 / difficultyMultiplier;
        const spawnInterval = setInterval(triggerRandomNeed, spawnIntervalDuration);
        const checkInterval = setInterval(checkExpirations, 100);

        return () => {
            clearInterval(spawnInterval);
            clearInterval(checkInterval);
        };
    }, [difficultyMultiplier]); // startGame n'est pas nécessaire dans les dépendances car stable

    useEffect(() => {
        console.log("Status changed:", status);
        if (status === 'gameover') navigate('/gameover');
    }, [status, navigate]);

    // --- ACTIONS ---
    const handleReindeerClick = useCallback((reindeerId: number) => {
        fulfillNeed(reindeerId);
    }, [fulfillNeed]);

    const comboInfo = useMemo(() => {
        // Le combo ne s'applique qu'à partir de streak >= 5
        if (streak < 5) {
            // Afficher les points de base si le combo n'est pas actif (pour le "Next Points")
            return { comboMultiplier: 1.0, pointsDisplayed: Math.floor(BASE_POINTS * difficultyMultiplier) };
        }

        // Calculer le nombre de paliers de 5 franchis (5/5=1, 10/5=2, etc.)
        const bonusLevel = Math.floor(streak / 5);

        // Calculer le multiplicateur total (1.0 + 0.5 par palier)
        const comboMultiplier = 1.0 + (bonusLevel * 0.5);

        // Calculer les points qui seront ajoutés lors du prochain succès
        const totalMultiplier = comboMultiplier * difficultyMultiplier;
        const pointsDisplayed = Math.floor(BASE_POINTS * totalMultiplier);

        return { comboMultiplier, pointsDisplayed };
    }, [streak, difficultyMultiplier]);

    // --- CONFIGURATION DU DESIGN (GRID & TAILLES) ---

    // On utilise useMemo pour calculer toute la configuration de layout en une seule fois
    // selon le nombre de rennes.
    const layoutConfig = useMemo(() => {
        // Logique de grille :
        // <= 4 : 2 colonnes (2x2 max)
        // 5-9  : 3 colonnes (3x3 max)
        // >= 10: 4 colonnes (4x3 max) pour éviter le scroll vertical
        let gridCols = "grid-cols-2";
        if (numReindeers > 4) gridCols = "grid-cols-3";
        if (numReindeers >= 10) gridCols = "grid-cols-4";

        return {
            // Conteneur principal en GRID
            gridContainer: clsx(
                "grid w-full h-full gap-6 p-3 px-2 content-center items-center justify-items-center", // Centrage parfait
                gridCols
            ),

            // Taille des icônes Lucide
            iconSize: numReindeers <= 4 ? 32 : (numReindeers >= 10 ? 16 : 30),

            // Taille du corps du renne
            bodySize: clsx({
                'w-25 h-25': numReindeers <= 4,        // Très grand
                'w-24 h-24': numReindeers > 4 && numReindeers <= 6, // Moyen
                'w-16 h-16': numReindeers > 6 && numReindeers < 10, // Moyen
                'w-13 h-13': numReindeers >= 10,       // Petit (pour 12 rennes)
            }),

            // Taille et position de la bulle de besoin
            bubbleContainer: clsx({
                'h-15 w-15 p-1 border-4 rounded-full -mt-4 mb-2': numReindeers <= 4,
                'h-12 w-12 p-1 border-4 rounded-full -mt-2 mb-1': numReindeers > 4 && numReindeers <= 6,
                'h-11 w-11 p-1 border-4 rounded-full -mt-2 mb-1': numReindeers > 6 && numReindeers < 10,
                'h-10 w-10 p-1 border-2 rounded-full -mt-1 mb-1': numReindeers >= 10,
            }),
        };
    }, [numReindeers]);


    // Helper Icones (utilise la taille calculée dans layoutConfig)
    const getIcon = (type: NeedType) => {
        switch (type) {
            case 'hunger': return <Utensils className="text-orange-500" size={layoutConfig.iconSize} />;
            case 'thirst': return <Droplet className="text-blue-500" size={layoutConfig.iconSize} />;
            case 'love': return <Heart className="text-red-500" fill="currentColor" size={layoutConfig.iconSize} />;
        }
    };

    const getIconInventory = (type: NeedType) => {
        switch (type) {
            case 'hunger': return <Utensils className="text-orange-500" size={30} />;
            case 'thirst': return <Droplet className="text-blue-500" size={30} />;
            case 'love': return <Heart className="text-red-500" size={30} />;
        }
    };

    // Fonction pure pour générer les classes dynamiques d'un renne spécifique
    const getReindeerStateClass = (reindeer: Reindeer) => {
        const isTargetMatch = selectedItem !== null && reindeer.activeNeed === selectedItem;
        const isInactive = selectedItem === null;

        return clsx(
            "relative flex flex-col items-center group cursor-pointer transition-all rounded-xl p-5",
            isTargetMatch && "bg-green-700/50 ring-4 ring-green-400/80 scale-105 z-10", // Effet "Pop" si c'est la cible
            isInactive && "opacity-90 hover:opacity-100"
        );
    };

    return (
        <div className="flex-1 flex flex-col relative bg-slate-800 h-[100dvh]"> {/* 100dvh pour mobile */}

            {/* --- HEADER --- */}
            <div className="p-4 flex justify-between items-center z-10 bg-slate-900/50 shrink-0">
                <div className="flex items-center gap-1">
                    <h2 className="text-3xl font-black text-white leading-none">{score}</h2>
                    {streak > 1 && (
                        <motion.span
                            key={streak}
                            initial={{ scale: 0.4 }} animate={{ scale: 1 }}
                            className="text-yellow-400 font-bold uppercase tracking-wide"
                        >
                            {/* AFFICHAGE DU COMBO MIS À JOUR */}
                            x{comboInfo.comboMultiplier.toFixed(1)}
                        </motion.span>
                    )}
                </div>
                <div className="flex gap-3">
                    {[...Array(INITIAL_LIVES)].map((_, i) => (
                        <Heart key={i} size={24} className={i < lives ? "text-red-500 fill-red-500" : "text-slate-600"} />
                    ))}
                </div>
                <div className="flex items-center gap-1">
                    <Menu size={20} className="text-slate-300 hover:text-white cursor-pointer" onClick={() => navigate('/menu')} />
                </div>
            </div>

            {/* --- ZONE DE JEU (GRID) --- */}
            <div className="flex-1 overflow-y-auto flex items-center gap-1 w-full">
                {/* Le wrapper ci-dessus permet de centrer verticalement le Grid s'il y a de la place */}

                <div className={layoutConfig.gridContainer}>
                    {reindeers.map((reindeer) => (
                        <motion.div
                            key={reindeer.id}
                            className={getReindeerStateClass(reindeer)}
                            onClick={() => handleReindeerClick(reindeer.id)}
                            whileTap={{ scale: 0.90 }}
                            layout // Animation fluide si la grid change (optionnel)
                        >
                            {/* Bulle de besoin */}
                            <div className={clsx("flex items-center justify-center", layoutConfig.bubbleContainer)}>
                                <AnimatePresence mode="popLayout">
                                    {reindeer.activeNeed && (
                                        <motion.div
                                            initial={{ scale: 0, y: 10, opacity: 0 }}
                                            animate={{ scale: 1, y: 0, opacity: 1 }}
                                            exit={{ scale: 0, opacity: 0 }}
                                            transition={{ type: "spring", stiffness: 500, damping: 25 }}
                                            className="bg-white rounded-full w-full h-full flex items-center justify-center shadow-sm border-2 border-red-100"
                                        >
                                            {getIcon(reindeer.activeNeed)}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Corps du Renne */}
                            <motion.div
                                animate={reindeer.activeNeed ? { y: [0, -4, 0] } : {}}
                                transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
                                className={clsx(
                                    "flex items-center justify-center relative shadow-inner overflow-hidden",
                                    layoutConfig.bodySize
                                )}
                            >
                                <img src={renneImg} alt={reindeer.name} />
                            </motion.div>

                            {/* Nom du renne (masqué si trop petit/trop nombreux pour garder propre) */}
                            {numReindeers < 12 && (
                                <p className="mt-1 font-bold text-white text-[12px] opacity-80 truncate max-w-full px-1">
                                    {reindeer.name}
                                </p>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* --- INVENTAIRE --- */}
            <div className="bg-slate-900 p-3 pb-6 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.4)] z-20 shrink-0">
                <p className="text-center text-slate-400 text-xs mb-3 font-medium uppercase tracking-widest">
                    {selectedItem ? "Sélectionnez un renne" : "Choisissez un objet"}
                </p>
                <div className="flex justify-center gap-6">
                    {(['hunger', 'thirst', 'love'] as NeedType[]).map((type) => {
                        const isSelected = selectedItem === type;
                        return (
                            <motion.button
                                key={type}
                                onClick={() => selectItem(type)}
                                className={clsx(
                                    "w-30 h-20 rounded-2xl flex items-center justify-center shadow-lg transition-all border-4 relative",
                                    isSelected
                                        ? "bg-red-600 border-yellow-400 z-10"
                                        : "bg-slate-800 border-slate-700 active:bg-slate-700"
                                )}
                                animate={{
                                    scale: isSelected ? 1.1 : 1,
                                    y: isSelected ? -10 : 0
                                }}
                                whileTap={{ scale: 0.9 }}
                            >
                                {getIconInventory(type)}
                                {isSelected && (
                                    <motion.div
                                        layoutId="selection-dot"
                                        className="absolute -bottom-3 w-2 h-2 rounded-full bg-yellow-400"
                                    />
                                )}
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};