import React from "react";
import bioIcon from "@/assets/t(1).webp";

export default function ConsortiumSideCard({ title, consortiumLetter = "B" }) {
  return (
    <div className="h-full bg-[#cfddd6] border border-black/10 flex flex-col">
      {/* Título */}
      <div className="p-4">
        <div className="text-black font-extrabold text-[18px] leading-tight">
          {title}
        </div>
      </div>

      {/* Icono (crece para empujar el bloque inferior) */}
      <div className="flex-1 px-6 flex items-center justify-center">
        <img
          src={bioIcon}
          alt="Biorreactor"
          className="w-[140px] h-[140px] object-contain select-none mix-blend-multiply"
          draggable={false}
        />
      </div>

      {/* Bloque inferior */}
      <div className="px-4 pb-6 flex flex-col items-center justify-end">
        <div className="text-black font-extrabold text-[28px] leading-none">
          CONSORCIO
        </div>
        <div className="text-black font-extrabold text-[28px] leading-none mt-1">
          {consortiumLetter}
        </div>
      </div>
    </div>
  );
}