export interface HighScore {
  name: string;
  score: number;
  date: string;
}

const STORAGE_KEY = "reindeer_rush_highscores";

export const getHighScores = (): HighScore[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveScore = (name: string, score: number) => {
  const scores = getHighScores();
  const newScore: HighScore = {
    name,
    score,
    date: new Date().toLocaleDateString(),
  };

  const updatedScores = [...scores, newScore]
    .sort((a, b) => b.score - a.score) // Trier décroissant
    .slice(0, 5); // Garder top 5

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedScores));
};

export const isNewHighScore = (score: number): boolean => {
  const scores = getHighScores();
  if (scores.length < 5) return true;
  return score > scores[scores.length - 1].score;
};
