# CaféMatch Barcelona

Find your perfect café in Barcelona through a quick 5-question quiz.

## Features

- **5-Question Quiz**: Casual, fun questions to understand your vibe, location, budget, dealbreakers, and priorities
- **3 Personalized Recommendations**: Perfect Match, Balanced Option, and Hidden Gem
- **80+ Real Barcelona Cafés**: Curated database of real cafés across all neighborhoods
- **Bilingual**: Full EN/ES support with automatic language detection
- **Client-Side Scoring**: Fast, privacy-friendly recommendation algorithm
- **Unique Mediterranean Design**: Warm terracotta, cream, espresso colors inspired by Barcelona tiles

## Neighborhoods Covered

- Poblenou
- Eixample
- Born / Gòtic
- Gràcia
- Raval
- Sant Antoni
- Sarrià / Zona Alta

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (custom theme)
- **Animations**: Framer Motion
- **Routing**: React Router
- **Data**: Static JSON (no backend needed)

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Design Principles

- **Mobile-First**: Optimized for phone users looking for cafés on the go
- **NO Generic AI Design**: Custom Mediterranean color palette and typography
- **Performance**: Fast load, no heavy images, minimal dependencies
- **Accessibility**: Proper ARIA labels, keyboard navigation
- **No Lead Capture**: Pure recommendation tool, no forms or signups

## Deployment

```bash
# Build
npm run build

# Deploy to Vercel
vercel --prod
```

## Project Structure

```
src/
├── components/
│   └── Layout/
│       └── Header.tsx
├── data/
│   ├── cafes.ts          # 80+ real Barcelona cafés
│   └── neighborhoods.ts
├── i18n/
│   ├── translations.ts   # EN + ES strings
│   └── LanguageContext.tsx
├── hooks/
│   └── useRecommendation.ts
├── pages/
│   ├── Home.tsx
│   ├── QuizPage.tsx
│   ├── ResultsPage.tsx
│   └── ExplorePage.tsx
├── types/
│   └── index.ts
├── utils/
│   └── scoring.ts        # Recommendation algorithm
└── styles/
    └── theme.css
```

## License

MIT
