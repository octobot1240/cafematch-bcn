import { useState } from 'react';
import { QuizAnswers, ScoredCafe } from '@/types';
import { getTopRecommendations } from '@/utils/scoring';

export function useRecommendation() {
  const [recommendations, setRecommendations] = useState<{
    perfect: ScoredCafe;
    balanced: ScoredCafe;
    hidden: ScoredCafe;
  } | null>(null);

  const generateRecommendations = (answers: QuizAnswers) => {
    const results = getTopRecommendations(answers);
    setRecommendations(results);
  };

  return { recommendations, generateRecommendations };
}
