import React from "react";
import bioIcon from "@/assets/t(1).webp";

/**
 * Lado izquierdo:
 * - Título arriba
 * - Icono (t(1).webp) al centro
 * - CONSORCIO + letra abajo (hasta el fondo)
 */
export default function ConsortiumSideCard({
  title = "SOLUBILIZADOR\nDE FOSFORO",
  consortiumLabel = "CONSORCIO",
  consortiumLetter = "B",
  iconTone = "black", // "black" | "white"
}) {
  return (
    <div className="h-full bg-[#d7e3da] border-r border-black/10">
      <div className="h-full flex flex-col">
        {/* Título */}
        <div className="px-5 pt-8">
          <div className="text-black font-extrabold tracking-wide text-[18px] leading-tight whitespace-pre-line">
            {title}
          </div>
        </div>

        {/* Icono (crece) */}
        <div className="flex-1 flex items-center justify-center px-6">
          <img
            src={bioIcon}
            alt="Icono biorreactor"
            className={[
              "w-[170px] h-[170px] object-contain select-none opacity-95",
              iconTone === "white" ? "invert" : "mix-blend-multiply",
            ].join(" ")}
            draggable={false}
          />
        </div>

        {/* Bloque inferior al fondo */}
        <div className="px-6 pb-10 text-center">
          <div className="text-black font-extrabold text-[26px] leading-none">
            {consortiumLabel}
          </div>
          <div className="text-black font-extrabold text-[26px] leading-none mt-2">
            {consortiumLetter}
          </div>
        </div>
      </div>
    </div>
  );
}