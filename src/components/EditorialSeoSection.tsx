import React, { useState } from 'react';
import { ChevronDown, ExternalLink, BookOpen, ShieldAlert } from 'lucide-react';
import { AFFILIATE_RESOURCES } from '../data/catalog';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Cómo funcionan los retos por WhatsApp sin registro ni servidor?',
    answer:
      'Al terminar una sesión puedes pulsar «Enviar reto por WhatsApp» o «Copiar enlace de reto». Toda la ronda (los identificadores exactos de las preguntas, ámbito, bloque, aciertos, XP, racha y segundos) se codifica en el fragmento #c=... de la URL. Cuando tu compañero lo abre, juega exactamente el mismo test y al terminar compara aciertos y segundos y puede devolverte una revancha.',
  },
  {
    question: '¿Qué oposiciones cubre BomberoMadridCue?',
    answer:
      'El entrenador está optimizado para opositores a Bombero del Ayuntamiento de Madrid y Bombero de la Comunidad de Madrid. Permite filtrar por cada cuerpo o entrenar en modo combinado los 4 grandes bloques: Organización Madrid, Física del Fuego e Hidráulica, Rescate y Mercancías Peligrosas, y Prevención y Normativa (CTE DB-SI y RIPCI).',
  },
  {
    question: '¿Cómo funciona la mecánica estilo Duolingo y el repaso de fallos?',
    answer:
      'Cada respuesta correcta suma XP y alimenta tu racha de aciertos y racha diaria. Puedes activar el modo con 3 vidas (corazones) para exigir precisión o usar el modo Práctica libre sin límite de vidas. Todas las preguntas que fallas se guardan automáticamente en tu cola de «Repasar fallos», y salen de ella cuando las aciertas en una sesión de repaso.',
  },
  {
    question: '¿Dónde se guardan mis puntos XP, notas y fallos?',
    answer:
      'Todo se guarda exclusivamente en el navegador mediante localStorage, sin cuentas, sin rastreadores externos y sin llamadas a APIs de IA. Desde la pestaña «Repaso y Notas» puedes exportar e importar una copia de seguridad en JSON en cualquier momento e imprimir en papel un resumen limpio con tus preguntas falladas.',
  },
  {
    question: '¿Sustituye este simulador a las bases oficiales de la convocatoria?',
    answer:
      'No. Aunque las preguntas están redactadas con rigor técnico sobre normativa y física aplicada, debes contrastar siempre el temario completo, reformas reglamentarias y criterios específicos con las bases oficiales publicadas en el BOAM, BOCM y BOE de tu convocatoria vigente.',
  },
];

export const EditorialSeoSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="space-y-10 print:hidden">
      {/* Sección de recursos recomendados (afiliación Amazon España tag=bastelar-21) */}
      <section
        aria-labelledby="recursos-estudio-heading"
        className="affiliate-section rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-indigo-800">
              Material recomendado para opositores en Madrid
            </p>
            <h2
              id="recursos-estudio-heading"
              className="mt-1 text-xl font-bold tracking-tight text-slate-900"
            >
              Temarios, manuales técnicos y equipamiento de estudio
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Enlaces a Amazon España (amazon.es)
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AFFILIATE_RESOURCES.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/60 p-4 transition-colors hover:border-indigo-300 hover:bg-white"
            >
              <div>
                <p className="text-xs font-medium text-amber-700">{item.category}</p>
                <h3 className="mt-1 text-sm font-bold text-slate-900 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-indigo-800 transition-colors hover:bg-indigo-800 hover:text-white whitespace-nowrap"
              >
                <span>{item.ctaLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Aviso legal de afiliación: los enlaces anteriores apuntan a Amazon España e incorporan el
          identificador de afiliado <span className="font-medium text-slate-700">bastelar-21</span>.
          Como afiliado de Amazon, este sitio percibe ingresos por las compras adscritas que
          cumplen los requisitos aplicables, sin coste adicional para ti.
        </p>
      </section>

      {/* Sección editorial SEO de alta intención */}
      <section
        id="guia-oposicion"
        aria-labelledby="guia-oposicion-heading"
        className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-800">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Guía práctica de entrenamiento en Madrid</span>
          </div>
          <h2
            id="guia-oposicion-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 text-balance"
          >
            Cómo entrenar test de Bombero Ayuntamiento de Madrid y Comunidad de Madrid estilo Duolingo
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Preparar la fase teórica de las oposiciones a{' '}
            <strong className="font-semibold text-slate-800">
              Bombero del Ayuntamiento de Madrid
            </strong>{' '}
            y{' '}
            <strong className="font-semibold text-slate-800">
              Bombero de la Comunidad de Madrid
            </strong>{' '}
            exige constancia diaria más que maratones esporádicos. Las sesiones cortas de 6, 8 o 10
            preguntas con retroalimentación técnica inmediata permiten fijar conceptos de{' '}
            <em>hidráulica</em>, <em>dinámica del fuego</em>, <em>CTE DB-SI</em>,{' '}
            <em>mercancías peligrosas ADR</em> y <em>organización administrativa madrileña</em> en
            cualquier descanso entre entrenamientos físicos.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-5">
            <h3 className="text-base font-bold text-slate-900">
              01. Domina cada bloque y repasa fallos
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Alterna el bloque de <strong>Organización Madrid</strong> (Ley 22/2006 de
              Capitalidad, PEMAM, ASEM 112 e INFOMA) con preguntas técnicas de{' '}
              <strong>Fuego e Hidráulica</strong>, <strong>Rescate y MPP</strong> y{' '}
              <strong>Prevención y Normativa</strong>. Cada error se guarda automáticamente para que
              puedas atacarlo con sesiones específicas de <em>Repasar fallos</em> hasta dominarlo.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-5">
            <h3 className="text-base font-bold text-slate-900">
              02. Reta por WhatsApp y compara aciertos y segundos
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              El factor competitivo acelera la retención y la agilidad lectora. Al terminar tu test,
              envía el enlace de reto por <strong>WhatsApp</strong> a compañeros de academia o
              parque: jugarán exactamente las mismas preguntas y verán frente a frente sus aciertos
              y segundos para devolverte una <strong>revancha</strong> al instante.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-5">
            <h3 className="text-base font-bold text-slate-900">
              03. Progreso local, JSON e impresión en papel
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              No necesitas crear cuenta ni ceder datos. Tu XP, racha diaria, historial de duelos y
              notas por pregunta se almacenan en tu dispositivo, con exportación e importación en
              JSON y vista de impresión limpia para repasar tus fallos subrayados en papel.
            </p>
          </div>
        </div>

        {/* Aviso transparente obligatorio */}
        <div className="mt-6 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold">
              Simulador y entrenador de test para oposiciones de bombero del Ayuntamiento de Madrid
              y Comunidad de Madrid 100 % en cliente y en español. Los retos viajan codificados en el
              enlace sin servidor, y todo tu progreso, racha y notas se guardan en local en tu
              navegador sin llamadas a APIs de IA.
            </p>
            <p className="text-amber-900">
              Recordatorio importante: contrasta siempre los datos normativos, plazos,
              clasificaciones y criterios técnicos con las bases oficiales vigentes de tu
              convocatoria y el temario actualizado.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ interactivo desplegable */}
      <section
        id="preguntas-frecuentes"
        aria-labelledby="faq-heading"
        className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <h2 id="faq-heading" className="text-xl font-bold tracking-tight text-slate-900">
          Preguntas frecuentes sobre BomberoMadridCue
        </h2>
        <div className="mt-4 divide-y divide-slate-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="py-3">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-1 text-left text-sm font-semibold text-slate-900 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180 text-indigo-800' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2 pr-6 text-sm leading-relaxed text-slate-600">{item.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
