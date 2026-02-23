import React from "react";

/**
 * Barra superior verde con título grande
 * + botones (menu y back) arriba derecha (como la imagen).
 */
export default function FijadoresHeaderBar({
  title,
  showHeaderActions = false,
  onBack,
  onMenu,
}) {
  return (
    <div className="relative w-full">
      {/* ✅ Botones arriba derecha */}
      {showHeaderActions ? (
        <div className="absolute top-6 right-6 z-10 flex items-center gap-3">
          {/* Botón menú */}
          <button
            type="button"
            onClick={onMenu}
            className="w-12 h-12 rounded-full border border-white/40 bg-white/20 backdrop-blur-md
                       shadow-[0_10px_25px_rgba(0,0,0,0.18)]
                       flex items-center justify-center hover:bg-white/30 active:scale-[0.98]"
            aria-label="Menú"
          >
            {/* 3 puntos */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="6" cy="12" r="1.6" fill="rgba(255,255,255,0.95)" />
              <circle cx="12" cy="12" r="1.6" fill="rgba(255,255,255,0.95)" />
              <circle cx="18" cy="12" r="1.6" fill="rgba(255,255,255,0.95)" />
            </svg>
          </button>

          {/* Botón back */}
          <button
            type="button"
            onClick={onBack}
            className="w-12 h-12 rounded-full border border-white/40 bg-white/85
                       shadow-[0_10px_25px_rgba(0,0,0,0.18)]
                       flex items-center justify-center hover:bg-white active:scale-[0.98]"
            aria-label="Regresar"
          >
            {/* Flecha izquierda */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M14.5 6.5L9 12l5.5 5.5"
                stroke="rgba(0,0,0,0.75)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      ) : null}

      {/* barra verde */}
      <div className="bg-[#a7c653] h-[240px] w-full rounded-none shadow-[0_18px_45px_rgba(0,0,0,0.10)] flex items-start">
        <div className="pt-20 pl-12">
          <div className="text-[#6d6d6d] font-extrabold tracking-tight text-[56px] whitespace-pre-line">
            {title}
          </div>
        </div>
      </div>
    </div>
  );
}