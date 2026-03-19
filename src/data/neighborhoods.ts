import { Neighborhood } from '@/types';

export const NEIGHBORHOODS: Record<Neighborhood, { name_en: string; name_es: string }> = {
  poblenou: { name_en: 'Poblenou', name_es: 'Poblenou' },
  eixample: { name_en: 'Eixample', name_es: 'Eixample' },
  born: { name_en: 'Born / Gòtic', name_es: 'Born / Gòtic' },
  gracia: { name_en: 'Gràcia', name_es: 'Gràcia' },
  raval: { name_en: 'Raval', name_es: 'Raval' },
  sant_antoni: { name_en: 'Sant Antoni', name_es: 'Sant Antoni' },
  sarria: { name_en: 'Sarrià / Zona Alta', name_es: 'Sarrià / Zona Alta' },
  any: { name_en: 'Surprise me', name_es: 'Sorpréndeme' },
};
