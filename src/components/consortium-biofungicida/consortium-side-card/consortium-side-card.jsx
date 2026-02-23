import React from "react";
import bioIcon from "@/assets/t(1).webp";

/**
 * Lado izquierdo (como referencia):
 * - Título arriba
 * - Icono al centro (ahora con t(1).webp)
 * - Bloque inferior "CONSORCIO" + letra pegado hasta abajo
 */
export default function ConsortiumSideCard({
  title = "BIOFUNGICIDA",
  consortiumLabel = "CONSORCIO",
  consortiumLetter = "B",
  icon, // opcional: si luego quieres pasar un icono custom
}) {
  return (
    <div className="h-full bg-[#d7e3da] border-r border-black/10">
      <div className="h-full flex flex-col">
        {/* Título arriba */}
        <div className="px-8 pt-10 text-left">
          <div className="text-black font-extrabold tracking-wide text-[28px]">
            {title}
          </div>
        </div>

        {/* Zona icono (crece para empujar el bloque inferior hacia abajo) */}
        <div className="flex-1 flex items-center justify-center px-6">
          {icon ? (
            icon
          ) : (
            <img
              src={bioIcon}
              alt="Icono bioreactor"
              className="w-[170px] h-[170px] object-contain select-none opacity-95 mix-blend-multiply"
              draggable={false}
            />
          )}
        </div>

        {/* Bloque inferior pegado hacia abajo */}
        <div className="px-8 pb-10">
          <div className="w-full text-center">
            <div className="text-black font-extrabold text-[34px] leading-none">
              {consortiumLabel}
            </div>
            <div className="text-black font-extrabold text-[34px] leading-none mt-2">
              {consortiumLetter}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}