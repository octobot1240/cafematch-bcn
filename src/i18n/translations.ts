export const translations = {
  en: {
    // Landing page
    hero_title: 'Find Your Perfect Café in Barcelona',
    hero_subtitle: 'Answer 5 quick questions. Get 3 personalized café recommendations.',
    cta_start: 'Find Your Café',
    how_it_works_title: 'How It Works',
    how_step1: 'Answer 5 casual questions',
    how_step2: 'We match you with Barcelona cafés',
    how_step3: 'Get 3 personalized recommendations',
    
    // Quiz questions
    q1_title: 'What\'s your vibe right now?',
    q1_serious_coffee: 'I need serious coffee',
    q1_feed_me: 'Feed me first',
    q1_work: 'I need to work',
    q1_chill: 'I want to chill',
    q1_social: 'Meeting someone',
    
    q2_title: 'Where in Barcelona?',
    
    q3_title: 'Budget per visit?',
    q3_low: 'Under €5',
    q3_low_desc: 'café con leche + maybe a pastry',
    q3_mid: '€5-12',
    q3_mid_desc: 'brunch or specialty coffee + food',
    q3_high: '€12+',
    q3_high_desc: 'full experience, don\'t care about price',
    
    q4_title: 'Any dealbreakers?',
    q4_vegan: 'Vegan/vegetarian options needed',
    q4_gluten: 'Gluten-free options needed',
    q4_dog: 'Dog-friendly',
    q4_wifi: 'Good wifi is essential',
    q4_terrace: 'Outdoor seating required',
    q4_sunday: 'Open on Sundays',
    q4_optional: '(optional)',
    
    q5_title: 'One more thing...',
    q5_coffee: 'I care most about the COFFEE',
    q5_food: 'I care most about the FOOD',
    q5_space: 'I care most about the SPACE',
    q5_location: 'I care most about the LOCATION',
    
    // Results
    results_title: 'Your Perfect Cafés',
    category_perfect: 'Tu Match Perfecto',
    category_perfect_sub: 'Best overall match',
    category_balanced: 'El Equilibrado',
    category_balanced_sub: 'Great all-around option',
    category_hidden: 'La Joya Escondida',
    category_hidden_sub: 'Underrated, worth discovering',
    
    view_on_maps: 'View on Google Maps',
    explore_all: 'Explore All Cafés',
    start_over: 'Start Over',
    
    // General
    continue: 'Continue',
    back: 'Back',
    loading: 'Loading...',
  },
  es: {
    // Landing page
    hero_title: 'Encuentra Tu Cafetería Perfecta en Barcelona',
    hero_subtitle: 'Responde 5 preguntas rápidas. Obtén 3 recomendaciones personalizadas.',
    cta_start: 'Encuentra Tu Cafetería',
    how_it_works_title: 'Cómo Funciona',
    how_step1: 'Responde 5 preguntas casuales',
    how_step2: 'Te emparejamos con cafeterías de Barcelona',
    how_step3: 'Obtén 3 recomendaciones personalizadas',
    
    // Quiz questions
    q1_title: '¿Cuál es tu vibra ahora?',
    q1_serious_coffee: 'Necesito café serio',
    q1_feed_me: 'Primero necesito comer',
    q1_work: 'Necesito trabajar',
    q1_chill: 'Quiero relajarme',
    q1_social: 'Voy a ver a alguien',
    
    q2_title: '¿Dónde en Barcelona?',
    
    q3_title: '¿Presupuesto por visita?',
    q3_low: 'Menos de €5',
    q3_low_desc: 'café con leche + quizás un pastel',
    q3_mid: '€5-12',
    q3_mid_desc: 'brunch o café de especialidad + comida',
    q3_high: '€12+',
    q3_high_desc: 'experiencia completa, no importa el precio',
    
    q4_title: '¿Algún dealbreaker?',
    q4_vegan: 'Opciones veganas/vegetarianas necesarias',
    q4_gluten: 'Opciones sin gluten necesarias',
    q4_dog: 'Pet-friendly',
    q4_wifi: 'Buen wifi es esencial',
    q4_terrace: 'Terraza requerida',
    q4_sunday: 'Abierto los domingos',
    q4_optional: '(opcional)',
    
    q5_title: 'Una cosa más...',
    q5_coffee: 'Me importa más el CAFÉ',
    q5_food: 'Me importa más la COMIDA',
    q5_space: 'Me importa más el ESPACIO',
    q5_location: 'Me importa más la UBICACIÓN',
    
    // Results
    results_title: 'Tus Cafeterías Perfectas',
    category_perfect: 'Tu Match Perfecto',
    category_perfect_sub: 'Mejor match general',
    category_balanced: 'El Equilibrado',
    category_balanced_sub: 'Gran opción completa',
    category_hidden: 'La Joya Escondida',
    category_hidden_sub: 'Infravalorada, vale la pena descubrir',
    
    view_on_maps: 'Ver en Google Maps',
    explore_all: 'Explorar Todas las Cafeterías',
    start_over: 'Empezar de Nuevo',
    
    // General
    continue: 'Continuar',
    back: 'Volver',
    loading: 'Cargando...',
  },
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;
