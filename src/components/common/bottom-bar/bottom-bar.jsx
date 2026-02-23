import React from "react";
import Logo from "@/assets/precision-agricola-logo.png";

export default function BottomBar({
  heightClass = "h-20 md:h-24",
  bgColor = "#a7c653",
  logoClassName = "h-8 md:h-10",
  textClassName = "mt-1.5 md:mt-2 text-center text-white/90 text-[10px] md:text-[11px] leading-tight max-w-5xl",
  containerClassName = "px-4 md:px-6",
  legalText = "© 2025 Precisión Agrícola S.A. de C.V.  Plataforma e interfaz protegidas por leyes de propiedad intelectual. Prohibida su copia, modificación o uso no autorizado.",
}) {
  return (
    <footer
      className={`w-full ${heightClass} shrink-0`}
      style={{ backgroundColor: bgColor }}
    >
      <div
        className={`h-full w-full flex flex-col items-center justify-center ${containerClassName}`}
      >
        <img
          src={Logo}
          alt="Precisión Agrícola"
          className={`${logoClassName} object-contain opacity-95 mix-blend-screen select-none`}
          draggable={false}
        />

        <div className={textClassName}>{legalText}</div>
      </div>
    </footer>
  );
}