export interface CropProfile {
  name: string;
  emoji: string;
  N: [number, number];
  P: [number, number];
  K: [number, number];
  temperature: [number, number];
  humidity: [number, number];
  ph: [number, number];
  rainfall: [number, number];
}

export const cropProfiles: CropProfile[] = [
  { name: "Rice", emoji: "🌾", N: [60, 100], P: [35, 60], K: [35, 50], temperature: [20, 27], humidity: [75, 90], ph: [5.5, 7.0], rainfall: [180, 260] },
  { name: "Maize", emoji: "🌽", N: [60, 100], P: [35, 60], K: [15, 30], temperature: [18, 27], humidity: [55, 75], ph: [5.5, 7.0], rainfall: [60, 110] },
  { name: "Chickpea", emoji: "🫘", N: [20, 60], P: [55, 80], K: [75, 85], temperature: [15, 22], humidity: [14, 20], ph: [6.5, 8.0], rainfall: [60, 100] },
  { name: "Kidneybeans", emoji: "🫘", N: [15, 30], P: [55, 75], K: [15, 25], temperature: [15, 22], humidity: [18, 24], ph: [5.5, 7.0], rainfall: [60, 120] },
  { name: "Pigeonpeas", emoji: "🌿", N: [15, 35], P: [55, 70], K: [15, 25], temperature: [18, 36], humidity: [30, 65], ph: [4.5, 7.5], rainfall: [120, 170] },
  { name: "Mothbeans", emoji: "🌱", N: [15, 30], P: [40, 60], K: [15, 25], temperature: [24, 32], humidity: [40, 65], ph: [3.5, 8.0], rainfall: [30, 70] },
  { name: "Mungbean", emoji: "🌱", N: [15, 30], P: [40, 60], K: [15, 25], temperature: [27, 32], humidity: [80, 90], ph: [5.5, 7.5], rainfall: [30, 60] },
  { name: "Blackgram", emoji: "🌑", N: [25, 45], P: [55, 70], K: [15, 25], temperature: [25, 35], humidity: [60, 75], ph: [5.5, 8.0], rainfall: [55, 75] },
  { name: "Lentil", emoji: "🍲", N: [10, 30], P: [55, 80], K: [15, 25], temperature: [18, 28], humidity: [20, 60], ph: [5.0, 8.5], rainfall: [35, 55] },
  { name: "Pomegranate", emoji: "🍎", N: [15, 30], P: [5, 20], K: [35, 45], temperature: [18, 24], humidity: [85, 95], ph: [5.5, 8.0], rainfall: [100, 120] },
  { name: "Banana", emoji: "🍌", N: [80, 120], P: [70, 85], K: [45, 55], temperature: [25, 30], humidity: [75, 85], ph: [5.5, 7.0], rainfall: [90, 120] },
  { name: "Mango", emoji: "🥭", N: [15, 30], P: [15, 30], K: [25, 40], temperature: [27, 36], humidity: [45, 60], ph: [4.5, 7.0], rainfall: [90, 105] },
  { name: "Grapes", emoji: "🍇", N: [15, 35], P: [120, 145], K: [195, 205], temperature: [8, 14], humidity: [78, 85], ph: [5.5, 7.0], rainfall: [65, 75] },
  { name: "Watermelon", emoji: "🍉", N: [80, 110], P: [15, 25], K: [45, 55], temperature: [24, 28], humidity: [80, 90], ph: [6.0, 7.0], rainfall: [45, 55] },
  { name: "Muskmelon", emoji: "🍈", N: [80, 110], P: [15, 25], K: [45, 55], temperature: [27, 31], humidity: [90, 95], ph: [6.0, 7.5], rainfall: [20, 30] },
  { name: "Apple", emoji: "🍏", N: [15, 35], P: [120, 140], K: [195, 205], temperature: [21, 25], humidity: [90, 95], ph: [5.5, 7.0], rainfall: [100, 130] },
  { name: "Orange", emoji: "🍊", N: [15, 25], P: [5, 15], K: [5, 15], temperature: [22, 28], humidity: [90, 95], ph: [6.5, 8.0], rainfall: [100, 120] },
  { name: "Papaya", emoji: "🍑", N: [35, 60], P: [55, 70], K: [45, 55], temperature: [30, 42], humidity: [90, 95], ph: [6.0, 7.0], rainfall: [130, 170] },
  { name: "Coconut", emoji: "🥥", N: [15, 30], P: [5, 20], K: [25, 35], temperature: [25, 30], humidity: [90, 97], ph: [5.5, 7.0], rainfall: [140, 180] },
  { name: "Cotton", emoji: "☁️", N: [100, 140], P: [40, 55], K: [15, 25], temperature: [22, 28], humidity: [75, 85], ph: [6.5, 8.5], rainfall: [60, 80] },
  { name: "Jute", emoji: "🌿", N: [60, 100], P: [35, 55], K: [35, 45], temperature: [23, 28], humidity: [75, 90], ph: [6.0, 7.5], rainfall: [150, 200] },
  { name: "Coffee", emoji: "☕", N: [80, 120], P: [15, 30], K: [25, 35], temperature: [23, 28], humidity: [50, 70], ph: [5.5, 7.0], rainfall: [140, 180] },
];

export interface CropIdealNutrients {
  N: number;
  P: number;
  K: number;
}

export const cropIdealNutrients: Record<string, CropIdealNutrients> = {
  Rice: { N: 80, P: 48, K: 40 },
  Maize: { N: 80, P: 48, K: 20 },
  Chickpea: { N: 40, P: 68, K: 80 },
  Kidneybeans: { N: 20, P: 65, K: 20 },
  Pigeonpeas: { N: 20, P: 60, K: 20 },
  Mothbeans: { N: 20, P: 48, K: 20 },
  Mungbean: { N: 20, P: 48, K: 20 },
  Blackgram: { N: 35, P: 65, K: 20 },
  Lentil: { N: 18, P: 65, K: 20 },
  Pomegranate: { N: 20, P: 10, K: 40 },
  Banana: { N: 100, P: 75, K: 50 },
  Mango: { N: 20, P: 20, K: 30 },
  Grapes: { N: 23, P: 133, K: 200 },
  Watermelon: { N: 100, P: 18, K: 50 },
  Muskmelon: { N: 100, P: 18, K: 50 },
  Apple: { N: 20, P: 130, K: 200 },
  Orange: { N: 20, P: 10, K: 10 },
  Papaya: { N: 50, P: 60, K: 50 },
  Coconut: { N: 22, P: 15, K: 30 },
  Cotton: { N: 120, P: 46, K: 20 },
  Jute: { N: 80, P: 42, K: 40 },
  Coffee: { N: 100, P: 20, K: 30 },
};

function calcScore(value: number, range: [number, number]): number {
  const [min, max] = range;
  const mid = (min + max) / 2;
  const halfSpan = (max - min) / 2;
  if (value >= min && value <= max) {
    return 1 - Math.abs(value - mid) / halfSpan * 0.3;
  }
  const dist = value < min ? min - value : value - max;
  return Math.max(0, 1 - dist / (halfSpan || 1) * 0.5);
}

export interface PredictionResult {
  crop: string;
  emoji: string;
  confidence: number;
}

export function predictCrop(
  N: number, P: number, K: number,
  temperature: number, humidity: number, ph: number, rainfall: number
): PredictionResult[] {
  const scores = cropProfiles.map((cp) => {
    const s =
      calcScore(N, cp.N) * 1.2 +
      calcScore(P, cp.P) * 1.2 +
      calcScore(K, cp.K) * 1.2 +
      calcScore(temperature, cp.temperature) +
      calcScore(humidity, cp.humidity) +
      calcScore(ph, cp.ph) +
      calcScore(rainfall, cp.rainfall);
    const maxScore = 1.2 * 3 + 4;
    return { crop: cp.name, emoji: cp.emoji, confidence: Math.min(s / maxScore, 0.99) };
  });
  scores.sort((a, b) => b.confidence - a.confidence);
  return scores.slice(0, 3);
}

export interface FertilizerResult {
  nutrient: string;
  status: "low" | "adequate" | "high";
  fertilizer: string | null;
  detail: string;
}

export function suggestFertilizer(
  crop: string, N: number, P: number, K: number
): FertilizerResult[] {
  const ideal = cropIdealNutrients[crop];
  if (!ideal) return [];

  const threshold = 0.2;
  const results: FertilizerResult[] = [];

  const checkNutrient = (name: string, value: number, idealVal: number, fert: string) => {
    const ratio = value / idealVal;
    if (ratio < 1 - threshold) {
      results.push({ nutrient: name, status: "low", fertilizer: fert, detail: `Current: ${value}, Ideal: ${idealVal}` });
    } else if (ratio > 1 + threshold) {
      results.push({ nutrient: name, status: "high", fertilizer: null, detail: `Current: ${value}, Ideal: ${idealVal}. Reduce ${name} input.` });
    } else {
      results.push({ nutrient: name, status: "adequate", fertilizer: null, detail: `Current: ${value}, Ideal: ${idealVal}` });
    }
  };

  checkNutrient("Nitrogen", N, ideal.N, "Urea");
  checkNutrient("Phosphorus", P, ideal.P, "DAP (Di-ammonium Phosphate)");
  checkNutrient("Potassium", K, ideal.K, "MOP (Muriate of Potash)");

  return results;
}
