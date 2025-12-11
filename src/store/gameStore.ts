import { create } from "zustand";

// --- TYPES ---
export type NeedType = "hunger" | "thirst" | "love";

export interface Reindeer {
  id: number;
  name: string;
  activeNeed: NeedType | null;
  needExpiresAt: number | null; // Timestamp
}

interface GameState {
  // État du jeu
  status: "idle" | "playing" | "gameover";
  score: number;
  lives: number;
  streak: number;
  reindeers: Reindeer[];
  selectedItem: NeedType | null; // NOUVEAU: Objet que le joueur a sélectionné

  // Paramètres (Sauvegardés dans le store pour persister entre les sessions/parties)
  numReindeers: number; // NOUVEAU: 3 à 12
  difficultyMultiplier: number; // NOUVEAU: Multiplicateur de vitesse/score (ex: 1.0, 1.5, 2.0)

  // Actions
  startGame: () => void;
  endGame: () => void;
  selectItem: (item: NeedType) => void; // NOUVEAU
  fulfillNeed: (reindeerId: number) => void; // SIGNATURE MISE À JOUR
  triggerRandomNeed: () => void;
  checkExpirations: () => void;
  setSettings: (num: number, speed: number) => void; // NOUVEAU
}

// --- CONSTANTES ---
export const INITIAL_LIVES = 3;
export const BASE_POINTS = 100;
export const NEED_DURATION = 4000; // 4 secondes pour répondre au début
const REINDEER_NAMES = [
  "Rudolph",
  "Comet",
  "Dasher",
  "Vixen",
  "Cupid",
  "Donner",
  "Blitzen",
  "Prancer",
  "Dancer",
  "Komet",
  "Tirri",
  "Tupu",
];

const createReindeers = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: REINDEER_NAMES[i] || `Renne ${i + 1}`,
    activeNeed: null,
    needExpiresAt: null,
  }));

export const useGameStore = create<GameState>((set, get) => ({
  // État Initial
  status: "idle",
  score: 0,
  lives: INITIAL_LIVES,
  streak: 0,
  selectedItem: null,
  numReindeers: 3, // Par défaut
  difficultyMultiplier: 1.0, // Par défaut
  reindeers: createReindeers(3), // Par défaut

  // --- ACTIONS DE PARAMÈTRES ---
  setSettings: (num, speed) => {
    // Assurer les bornes
    const safeNum = Math.max(3, Math.min(12, num));
    const safeSpeed = Math.max(1.0, speed);

    // Recréer la liste des rennes avec la nouvelle taille
    set({
      numReindeers: safeNum,
      difficultyMultiplier: safeSpeed,
      reindeers: createReindeers(safeNum),
    });
  },

  // --- ACTIONS DE JEU ---
  startGame: () => {
    const { numReindeers } = get();
    // Re-initialisation propre des rennes avec les paramètres actuels
    set({
      status: "playing",
      score: 0,
      lives: INITIAL_LIVES,
      streak: 0,
      selectedItem: null,
      reindeers: createReindeers(numReindeers).map((r) => ({
        ...r,
        activeNeed: null,
        needExpiresAt: null,
      })),
    });
  },

  endGame: () => {
    set({ status: "gameover" });
  },

  // NOUVELLE ACTION: Sélection d'un objet
  selectItem: (item: NeedType) => {
    set((state) => ({
      // Si on re-clique sur le même, on désélectionne (toggle)
      selectedItem: state.selectedItem === item ? null : item,
    }));
  },

  // MISE À JOUR: Application de l'objet sur le renne
  fulfillNeed: (reindeerId) => {
    const { reindeers, score, streak, selectedItem, difficultyMultiplier } =
      get();

    // Étape 1: Vérifier si un objet a été sélectionné
    if (selectedItem === null) {
      // Le joueur n'a rien sélectionné. On ignore le clic sur le renne.
      return;
    }

    const reindeer = reindeers.find((r) => r.id === reindeerId);

    // Étape 2: Vérifier si le renne a un besoin actif
    if (!reindeer || !reindeer.activeNeed) {
      // ❌ ERREUR: Application d'un objet sur un renne non demandeur
      const newLives = get().lives - 1;
      set({
        lives: newLives,
        streak: 0,
        selectedItem: null, // Désélectionner l'item pour forcer une nouvelle action
      });
      if (newLives <= 0) get().endGame();
      return;
    }

    // Étape 3: Vérifier si l'objet correspond au besoin
    if (reindeer.activeNeed === selectedItem) {
      // ✅ SUCCÈS
      const newStreak = streak + 1;

      let comboMultiplier = 1.0;

      const bonusLevel = Math.floor(newStreak / 5);
      comboMultiplier = 1.0 + bonusLevel * 0.5;

      // Points = BASE * Multiplicateur Combo * Multiplicateur Difficulté
      const totalMultiplier = comboMultiplier * difficultyMultiplier;
      const pointsToAdd = Math.floor(BASE_POINTS * totalMultiplier);

      set({
        score: score + pointsToAdd,
        streak: newStreak,
        selectedItem: null, // Désélectionner l'item
        reindeers: reindeers.map((r) =>
          r.id === reindeerId
            ? { ...r, activeNeed: null, needExpiresAt: null }
            : r
        ),
      });
    } else {
      // ❌ ERREUR (Mauvais objet donné)
      const newLives = get().lives - 1;
      set({
        lives: newLives,
        streak: 0,
        selectedItem: null, // Désélectionner l'item
        // On retire le besoin pour punir l'erreur et libérer le renne
        reindeers: reindeers.map((r) =>
          r.id === reindeerId
            ? { ...r, activeNeed: null, needExpiresAt: null }
            : r
        ),
      });
      if (newLives <= 0) get().endGame();
    }
  },

  // MISE À JOUR: Spawn de besoin (utilise difficultyMultiplier pour la durée)
  triggerRandomNeed: () => {
    const { reindeers, status, difficultyMultiplier } = get();
    if (status !== "playing") return;

    const availableReindeers = reindeers.filter((r) => r.activeNeed === null);
    if (availableReindeers.length === 0) return;

    const randomReindeer =
      availableReindeers[Math.floor(Math.random() * availableReindeers.length)];
    const needs: NeedType[] = ["hunger", "thirst", "love"];
    const randomNeed = needs[Math.floor(Math.random() * needs.length)];

    // Le temps d'expiration est raccourci par le multiplicateur de difficulté
    const timeLimit = NEED_DURATION / difficultyMultiplier;

    set((state) => ({
      reindeers: state.reindeers.map((r) =>
        r.id === randomReindeer.id
          ? {
              ...r,
              activeNeed: randomNeed,
              needExpiresAt: Date.now() + timeLimit,
            }
          : r
      ),
    }));
  },

  // MISE À JOUR: Vérification d'expiration (utilise difficultyMultiplier pour la durée)
  checkExpirations: () => {
    const { reindeers, status, lives } = get();
    if (status !== "playing") return;

    const now = Date.now();
    let newLives = lives;
    let lifeLost = false;

    const newReindeers = reindeers.map((r) => {
      // Le temps limite est calculé avec le multiplicateur
      if (r.activeNeed && r.needExpiresAt && now > r.needExpiresAt) {
        // Trop tard !
        newLives -= 1;
        lifeLost = true;
        return { ...r, activeNeed: null, needExpiresAt: null }; // Reset le renne
      }
      return r;
    });

    if (lifeLost) {
      set({ lives: newLives, streak: 0, reindeers: newReindeers });
      if (newLives <= 0) get().endGame();
    }
  },
}));
