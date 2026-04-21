import type { SeoData, Short, Suggestion, Thumbnail } from '../types';

export const demoTranscription =
  "Salut tout le monde et bienvenue dans ce nouveau vlog ! Aujourd'hui je vous emmène avec moi pour une journée pas comme les autres. On va tester un setup complètement fou, visiter un endroit incroyable, et je vais partager avec vous une découverte que je pense va vraiment changer votre façon de créer du contenu. Restez bien jusqu'à la fin parce que la surprise est énorme.";

export const demoSuggestions = (): Suggestion[] => [
  {
    id: 's1',
    type: 'cut',
    title: 'Coupure de silence détectée',
    description: "Silence de 2.3s entre 00:45 et 00:47 — suggérer une coupe propre.",
    confidence: 94,
    timestamp: 45,
    applied: false,
  },
  {
    id: 's2',
    type: 'music',
    title: 'Musique d\'ambiance recommandée',
    description: 'Track "Golden Hour" parfait pour la transition vers le paysage.',
    confidence: 87,
    timestamp: 72,
    applied: false,
  },
  {
    id: 's3',
    type: 'subtitle',
    title: 'Sous-titres manquants',
    description: 'Segment non transcrit entre 01:20 et 01:35.',
    confidence: 91,
    timestamp: 80,
    applied: false,
  },
  {
    id: 's4',
    type: 'transition',
    title: 'Transition cinématique',
    description: 'Effet whip-pan suggéré pour dynamiser le changement de scène.',
    confidence: 76,
    timestamp: 134,
    applied: false,
  },
  {
    id: 's5',
    type: 'cut',
    title: 'Filler word "euh" x4',
    description: 'Supprimer automatiquement les hésitations détectées.',
    confidence: 89,
    timestamp: 168,
    applied: false,
  },
  {
    id: 's6',
    type: 'color',
    title: 'Color grading cinématique',
    description: 'Appliquer un LUT teal & orange pour une ambiance premium.',
    confidence: 82,
    timestamp: 0,
    applied: false,
  },
];

const hookPool: Array<{ type: Short['hookType']; text: string }> = [
  { type: 'Hook émotionnel', text: "Je m'attendais vraiment pas à ça..." },
  { type: 'Curiosité gap', text: '99% des gens ne savent pas que...' },
  { type: 'Surprise', text: 'Ce moment a tout changé' },
  { type: 'Révélation', text: "Je vais vous montrer ce qui se passe vraiment" },
  { type: 'Contraste', text: "Avant je pensais ça, maintenant je sais..." },
  { type: 'Hook émotionnel', text: "J'en ai eu les larmes aux yeux" },
  { type: 'Curiosité gap', text: 'La vérité que personne ne veut admettre' },
  { type: 'Surprise', text: 'Et là, impossible de le croire' },
];

const colors = [
  'linear-gradient(160deg, #6366f1, #0f172a)',
  'linear-gradient(160deg, #f59e0b, #7c2d12)',
  'linear-gradient(160deg, #10b981, #064e3b)',
  'linear-gradient(160deg, #ef4444, #450a0a)',
  'linear-gradient(160deg, #0ea5e9, #082f49)',
  'linear-gradient(160deg, #ec4899, #500724)',
  'linear-gradient(160deg, #14b8a6, #134e4a)',
  'linear-gradient(160deg, #f43f5e, #4c0519)',
];

const titles = [
  'Le moment qui change tout',
  'Ce que personne ne te dit',
  'La révélation inattendue',
  'Mon secret de créateur',
  'L\'erreur à ne jamais faire',
  'Ce détail caché',
  'La méthode qui marche',
  'Le twist final',
];

export const demoShorts = (): Short[] =>
  Array.from({ length: 8 }).map((_, i) => {
    const h = hookPool[i % hookPool.length];
    const start = 30 + i * 45;
    const duration = 18 + Math.floor(Math.random() * 30);
    return {
      id: `sh${i}`,
      start,
      end: start + duration,
      duration,
      title: titles[i % titles.length],
      hookType: h.type,
      hookText: h.text,
      viralScore: 60 + Math.floor(Math.random() * 38),
      selected: false,
      color: colors[i % colors.length],
    };
  });

export const demoSeo = (projectName: string): SeoData => ({
  title: `${projectName} — J'ai testé ça pendant 30 jours et voilà ce qui s'est passé`,
  description: `Dans ce vlog, je partage avec vous une expérience unique qui a transformé ma manière de créer.\n\nTimestamps :\n00:00 Intro\n01:20 Le setup\n04:45 La découverte\n08:10 Les résultats\n\n#vlog #creator #lifestyle`,
  tags: ['vlog', 'lifestyle', 'créateur', 'youtube france', 'behind the scenes', 'daily vlog', 'aventure', 'tutoriel'],
  seoScore: 87,
});

export const demoThumbnails = (): Thumbnail[] => [
  { id: 't1', style: 'Style cinématique', ctrScore: 12.4, selected: true, gradient: 'linear-gradient(135deg, #1e293b, #6366f1)' },
  { id: 't2', style: 'Face close-up', ctrScore: 14.8, selected: false, gradient: 'linear-gradient(135deg, #7c2d12, #f59e0b)' },
  { id: 't3', style: 'Paysage grand angle', ctrScore: 9.7, selected: false, gradient: 'linear-gradient(135deg, #064e3b, #10b981)' },
  { id: 't4', style: 'Avant/Après', ctrScore: 11.2, selected: false, gradient: 'linear-gradient(135deg, #450a0a, #ef4444)' },
  { id: 't5', style: 'Minimaliste', ctrScore: 8.6, selected: false, gradient: 'linear-gradient(135deg, #0f172a, #64748b)' },
];
