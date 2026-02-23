import React from "react";
import bioIcon from "@/assets/t(1).webp";

export default function ConsortiumSideCard({
  title = "FIJADORES DE NITRÓGENO",
  consortiumLabel = "CONSORCIO",
  consortiumLetter = "B",
}) {
  return (
    <div className="h-full bg-[#cfded6] border-r border-black/10 flex flex-col items-center justify-between py-10">
      {/* Título arriba */}
      <div className="text-center px-6">
        <div className="text-black font-extrabold text-[26px] leading-tight">
          {title}
        </div>
      </div>

      {/* ✅ ICONO grande (imagen webp) */}
      <div className="flex items-center justify-center py-8">
        <img
          src={bioIcon}
          alt="Icono bioreactor"
          className="
            w-[190px] h-[190px] object-contain select-none
            mix-blend-multiply opacity-90
          "
          draggable={false}
        />
      </div>

      {/* Consorcio abajo */}
      <div className="text-center pb-6">
        <div className="text-black font-extrabold text-[28px] leading-none">
          {consortiumLabel}
        </div>
        <div className="text-black font-extrabold text-[34px] mt-2 leading-none">
          {consortiumLetter}
        </div>
      </div>
    </div>
  );
}