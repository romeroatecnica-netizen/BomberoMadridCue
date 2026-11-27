import { buildAmazonAffiliateUrl } from '../config/seo';
import { BlockFilter, BlockId, ScopeFilter } from '../types';

export interface BlockMeta {
  id: BlockId;
  label: string;
  shortLabel: string;
  description: string;
}

export const BLOCKS: BlockMeta[] = [
  {
    id: 'organizacion',
    label: 'Organización Madrid',
    shortLabel: 'Organización',
    description: 'Ayuntamiento de Madrid (Ley 22/2006, PEMAM, Reglamentos), Comunidad de Madrid (ASEM 112, INFOMA) y marco constitucional.',
  },
  {
    id: 'fuego_hidraulica',
    label: 'Fuego e Hidráulica',
    shortLabel: 'Fuego / Hidráulica',
    description: 'Física y química del fuego, flashover, backdraft, continuidad, pérdidas de carga, bombas y espumas.',
  },
  {
    id: 'rescate_mpp',
    label: 'Rescate y Mat. Peligrosas',
    shortLabel: 'Rescate / MPP',
    description: 'ADR y paneles naranja, BLEVE, excarcelación, apeos, espacios confinados, ERA, túneles M-30 y rescate en altura.',
  },
  {
    id: 'prevencion_normativa',
    label: 'Prevención y Normativa',
    shortLabel: 'Prevención / PCI',
    description: 'CTE DB-SI, RIPCI RD 513/2017, RSCIEI, resistencia REI, EPI EN 469, autoprotección y PRL.',
  },
];

export const SCOPE_LABELS: Record<ScopeFilter, string> = {
  todos: 'Ambos (Ayto. y CM)',
  ayuntamiento: 'Ayuntamiento de Madrid',
  comunidad: 'Comunidad de Madrid',
};

export const BLOCK_LABELS: Record<BlockFilter, string> = {
  todos: 'Todos los bloques',
  organizacion: 'Organización Madrid',
  fuego_hidraulica: 'Fuego e Hidráulica',
  rescate_mpp: 'Rescate y Mat. Peligrosos',
  prevencion_normativa: 'Prevención y Normativa',
  fallos: 'Repasar fallos guardados',
};

export const DIFFICULTY_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Base',
  2: 'Técnica',
  3: 'Nivel examen',
};

export interface RankTier {
  title: string;
  minXp: number;
  nextXp: number | null;
}

export const RANK_TIERS: RankTier[] = [
  { title: 'Aspirante', minXp: 0, nextXp: 150 },
  { title: 'Alumno de Academia', minXp: 150, nextXp: 400 },
  { title: 'Bombero Activo', minXp: 400, nextXp: 850 },
  { title: 'Cabo de Guardia', minXp: 850, nextXp: 1500 },
  { title: 'Sargento de Parque', minXp: 1500, nextXp: 2500 },
  { title: 'Oficial de Mando', minXp: 2500, nextXp: null },
];

export function getRankForXp(xp: number): RankTier {
  let current = RANK_TIERS[0];
  for (const tier of RANK_TIERS) {
    if (xp >= tier.minXp) {
      current = tier;
    }
  }
  return current;
}

export interface AffiliateResource {
  id: string;
  category: string;
  title: string;
  description: string;
  ctaLabel: string;
  url: string;
}

export const AFFILIATE_RESOURCES: AffiliateResource[] = [
  {
    id: 'af-temarios-madrid',
    category: 'Temarios y test',
    title: 'Temarios y libros de test Bomberos Madrid',
    description:
      'Recopilatorios actualizados con simulacros tipo test para Ayuntamiento de Madrid y Comunidad de Madrid, ideales para reforzar bloques específicos.',
    ctaLabel: 'Ver temarios en Amazon.es',
    url: buildAmazonAffiliateUrl('temario test oposiciones bombero madrid'),
  },
  {
    id: 'af-hidraulica-fuego',
    category: 'Manuales técnicos',
    title: 'Manuales de física del fuego, hidráulica y PCI',
    description:
      'Obras de consulta sobre dinámica de incendios, cálculo hidráulico en mangueras, CTE DB-SI y mercancías peligrosas ADR.',
    ctaLabel: 'Ver manuales en Amazon.es',
    url: buildAmazonAffiliateUrl('manual hidraulica incendios bomberos proteccion contra incendios'),
  },
  {
    id: 'af-cronometros',
    category: 'Pruebas y ritmo',
    title: 'Cronómetros deportivos y temporizadores de estudio',
    description:
      'Cronómetros resistentes para controlar parciales en test cronometrados y entrenamientos físicos de carrera, cuerda o circuito.',
    ctaLabel: 'Ver cronómetros en Amazon.es',
    url: buildAmazonAffiliateUrl('cronometro deportivo oposiciones temporizador estudio'),
  },
  {
    id: 'af-papeleria',
    category: 'Organización de repaso',
    title: 'Cuadernos de repaso, fichas y subrayadores',
    description:
      'Material de estudio para anotar artículos clave de la Ley 22/2006, tablas de resistencia al fuego y fallos recurrentes.',
    ctaLabel: 'Ver material en Amazon.es',
    url: buildAmazonAffiliateUrl('cuaderno oposiciones fichas estudio subrayadores pastel'),
  },
];
