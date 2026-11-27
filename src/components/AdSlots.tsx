import React from 'react';

interface AdSlotProps {
  slotId: 'editorial-break' | 'footer-break';
}

export const MediaNetAdSlot: React.FC<AdSlotProps> = ({ slotId }) => {
  const isFooter = slotId === 'footer-break';

  return (
    <aside
      aria-label="Espacio publicitario"
      className={`ad-slot-container print:hidden w-full rounded-xl border border-slate-200 bg-white px-4 py-3 ${
        isFooter ? 'min-h-[120px] sm:min-h-[250px]' : 'min-h-[100px] sm:min-h-[120px]'
      } flex flex-col items-center justify-center text-center`}
    >
      {/* Media.net Ad Unit Preconfigurado ({slotId}) - Sustituir por script/etiqueta oficial mnet cuando corresponda */}
      <span className="text-[11px] font-medium text-slate-400">Publicidad</span>
      <div
        id={`medianet-slot-${slotId}`}
        data-ad-provider="medianet"
        data-ad-slot={slotId}
        className="mt-1 flex w-full max-w-3xl flex-1 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-500"
      >
        Espacio reservado para anuncio contextual Media.net ({isFooter ? '728×90 / 300×250' : '728×90 adaptable'})
      </div>
    </aside>
  );
};
