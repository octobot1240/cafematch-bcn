import { Cafe, QuizAnswers, ScoredCafe } from '@/types';
import { CAFES } from '@/data/cafes';

export function scoreCafes(answers: QuizAnswers): ScoredCafe[] {
  const scored: ScoredCafe[] = CAFES.map(cafe => {
    let score = 0;
    let matchReasons_en: string[] = [];
    let matchReasons_es: string[] = [];

    // Q1: Vibe match (highest weight: 30 points)
    if (answers.vibe && cafe.vibe.includes(answers.vibe)) {
      score += 30;
      const vibeDescriptions: Record<string, { en: string; es: string }> = {
        'serious-coffee': { en: 'exceptional coffee quality', es: 'calidad de café excepcional' },
        'food-first': { en: 'outstanding food', es: 'comida sobresaliente' },
        'work-friendly': { en: 'great for working', es: 'genial para trabajar' },
        'chill': { en: 'relaxing atmosphere', es: 'ambiente relajado' },
        'social': { en: 'perfect for meeting people', es: 'perfecto para conocer gente' },
      };
      matchReasons_en.push(vibeDescriptions[answers.vibe].en);
      matchReasons_es.push(vibeDescriptions[answers.vibe].es);
    }

    // Q2: Neighborhood match (25 points)
    if (answers.neighborhood && answers.neighborhood !== 'any') {
      if (cafe.neighborhood === answers.neighborhood) {
        score += 25;
        matchReasons_en.push('in your preferred area');
        matchReasons_es.push('en tu zona preferida');
      }
    }

    // Q3: Budget match (15 points)
    if (answers.budget && cafe.price_range === answers.budget) {
      score += 15;
    }

    // Q4: Dealbreakers (disqualify if not met)
    const { dealbreakers } = answers;
    if (dealbreakers.vegan && !cafe.vegan_options) return null;
    if (dealbreakers.glutenFree && !cafe.gluten_free) return null;
    if (dealbreakers.dogFriendly && !cafe.dog_friendly) return null;
    if (dealbreakers.wifi && cafe.wifi_quality < 3) return null;
    if (dealbreakers.terrace && !cafe.has_terrace) return null;
    if (dealbreakers.sundayOpen && !cafe.sunday_open) return null;

    // Q5: Priority boost (up to 25 points)
    if (answers.priority === 'coffee') {
      score += cafe.coffee_quality * 5;
      if (cafe.coffee_quality >= 5) {
        matchReasons_en.push('top-tier coffee');
        matchReasons_es.push('café de primer nivel');
      }
    } else if (answers.priority === 'food') {
      score += cafe.food_quality * 5;
      if (cafe.food_quality >= 5) {
        matchReasons_en.push('amazing food');
        matchReasons_es.push('comida increíble');
      }
    } else if (answers.priority === 'space') {
      score += cafe.ambiance * 5;
      if (cafe.ambiance >= 5) {
        matchReasons_en.push('beautiful space');
        matchReasons_es.push('espacio hermoso');
      }
    } else if (answers.priority === 'location') {
      // Location priority already handled by neighborhood match
      if (answers.neighborhood && cafe.neighborhood === answers.neighborhood) {
        score += 10;
      }
    }

    // Rating bonus
    score += cafe.rating * 2;

    const matchReason_en = matchReasons_en.length > 0 
      ? matchReasons_en.join(' + ') 
      : cafe.highlight_en;
    
    const matchReason_es = matchReasons_es.length > 0 
      ? matchReasons_es.join(' + ') 
      : cafe.highlight_es;

    return {
      ...cafe,
      score,
      matchReason_en,
      matchReason_es,
    };
  }).filter((cafe): cafe is ScoredCafe => cafe !== null);

  // Sort by score
  return scored.sort((a, b) => b.score - a.score);
}

export function getTopRecommendations(answers: QuizAnswers): {
  perfect: ScoredCafe;
  balanced: ScoredCafe;
  hidden: ScoredCafe;
} {
  const scored = scoreCafes(answers);
  
  if (scored.length < 3) {
    throw new Error('Not enough cafes match your criteria');
  }

  const perfect = scored[0];
  const balanced = scored[1];
  
  // Hidden gem: best scoring café that's in a DIFFERENT neighborhood or has a different primary vibe
  const hidden = scored.find(
    (cafe, index) => 
      index > 1 && 
      (cafe.neighborhood !== perfect.neighborhood || 
       cafe.vibe[0] !== perfect.vibe[0])
  ) || scored[2];

  return { perfect, balanced, hidden };
}
