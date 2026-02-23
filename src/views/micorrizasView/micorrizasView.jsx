import React from "react";
import { MoreHorizontal, ChevronLeft } from "lucide-react";

import BottomBar from "@/components/common/bottom-bar/bottom-bar";
import bioIcon from "@/assets/t(1).webp";

function MiniCalendar({ month = "October", day = "10" }) {
  return (
    <div className="select-none">
      <div className="w-[96px] overflow-hidden rounded-2xl border border-white/20 shadow-[0_12px_24px_rgba(0,0,0,0.35)]">
        <div className="bg-[#4f7dff] text-white text-center font-bold text-[10px] py-1.5 leading-none">
          {month}
        </div>
        <div className="bg-[#e8e8ea] text-center py-2">
          <div className="text-[#1d2768] font-extrabold text-[38px] leading-none">
            {day}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderBar({ title = "MICORRIZAS", onBack, onMenu }) {
  return (
    <div className="relative bg-[#a7c653] min-h-[120px] md:min-h-[130px] px-6 md:px-8 flex items-center shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
      {/* Compensación visual por botones a la derecha */}
      <h1 className="w-full text-center text-black font-extrabold tracking-wide text-[30px] md:text-[44px] leading-none pr-20 md:pr-24">
        {title}
      </h1>

      <div className="absolute top-3 right-4 flex items-center gap-3">
        <button
          type="button"
          onClick={onMenu}
          className="h-10 w-10 md:h-11 md:w-11 rounded-full border-2 border-white/80 bg-transparent flex items-center justify-center hover:bg-white/10 transition"
          aria-label="Menú"
        >
          <MoreHorizontal className="h-5 w-5 text-white" />
        </button>

        <button
          type="button"
          onClick={onBack}
          className="h-10 w-10 md:h-11 md:w-11 rounded-full bg-[#dfe7bc] flex items-center justify-center hover:bg-[#edf4ce] transition"
          aria-label="Regresar"
        >
          <ChevronLeft className="h-5 w-5 text-[#4c4c4c]" />
        </button>
      </div>
    </div>
  );
}

function SidePanel() {
  return (
    <div className="h-full bg-[#d8e1dc]/95 border border-black/15 flex flex-col">
      <div className="px-4 pt-5">
        <h2 className="text-black font-extrabold text-[18px] leading-tight tracking-wide uppercase">
          MICORRIZAS
        </h2>
      </div>

      <div className="flex-1 flex items-center justify-center px-4">
        <img
          src={bioIcon}
          alt="Biorreactor"
          className="w-[118px] h-[118px] object-contain invert opacity-90"
          draggable={false}
        />
      </div>

      <div className="pb-5 text-center">
        <div className="text-black font-extrabold tracking-wide text-[22px] leading-none">
          CONSORCIO
        </div>
        <div className="text-black font-extrabold tracking-wide text-[22px] leading-none mt-1">
          D
        </div>
      </div>
    </div>
  );
}

function NumberedSection({ number, title, children }) {
  return (
    <section className="mb-5 md:mb-6 last:mb-0">
      <h3 className="text-[#4c8f51] font-extrabold uppercase tracking-wide text-[20px] md:text-[22px] leading-none">
        {number}. {title}
      </h3>
      <div className="mt-2 text-black text-[14px] md:text-[15px] leading-relaxed">
        {children}
      </div>
    </section>
  );
}

export default function MicorrizasView() {
  return (
    <div className="h-screen w-full overflow-hidden flex flex-col bg-[#0f1a25]">
      {/* Área principal */}
      <div className="flex-1 min-h-0 relative">
        {/* Fondo oscuro estilo Fósforo/Potasio */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 22% 18%, rgba(88,120,165,0.35) 0%, rgba(12,22,36,0.96) 40%, rgba(4,10,18,1) 78%)",
          }}
        />

        <div className="relative h-full max-w-[1080px] mx-auto px-4 md:px-6 pt-4 pb-4 flex flex-col">
          {/* Header alineado con el grid de abajo */}
          <div className="grid grid-cols-12 gap-4 md:gap-5 items-start">
            {/* Calendario alineado con panel izquierdo */}
            <div className="col-span-12 md:col-span-3 flex justify-start md:justify-center pt-1">
              <MiniCalendar month="October" day="10" />
            </div>

            {/* Header alineado con panel derecho */}
            <div className="col-span-12 md:col-span-9">
              <HeaderBar
                title="MICORRIZAS"
                onBack={() => window.history.back()}
                onMenu={() => console.log("menu")}
              />
            </div>
          </div>

          {/* Contenido */}
          <div className="mt-6 grid grid-cols-12 gap-4 md:gap-5 flex-1 min-h-0">
            {/* Panel izquierdo */}
            <div className="col-span-12 md:col-span-3 min-h-[260px] md:min-h-0">
              <SidePanel />
            </div>

            {/* Panel derecho */}
            <div className="col-span-12 md:col-span-9 min-h-0">
              <div className="h-full bg-[#d8e1dc]/95 border border-black/15 px-5 md:px-6 py-5 overflow-auto">
                <NumberedSection number="1" title="DEFINICIÓN TÉCNICA">
                  <p className="mb-1">Micorrizas arbusculares (MA).</p>
                  <p>
                    Hongos simbióticos del suelo que colonizan la raíz y forman una red
                    hifal externa, aumentando la zona de absorción de la planta.
                  </p>
                </NumberedSection>

                <NumberedSection number="2" title="FUNCIÓN AGRONÓMICA">
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>Incrementan la absorción de P, N, Zn, Cu y agua.</li>
                    <li>
                      Mejoran la estructura del suelo mediante la formación de
                      agregados estables.
                    </li>
                    <li>
                      Contribuyen a la resiliencia frente a estrés hídrico, salino y
                      nutricional.
                    </li>
                  </ul>
                </NumberedSection>

                <NumberedSection number="3" title="VENTAJAS PARA EL CULTIVO">
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>Mayor eficiencia de uso de fertilizantes fosforados.</li>
                    <li>Raíces más profundas y funcionales en menor tiempo.</li>
                    <li>
                      Reducción de estrés abiótico y mejor estabilidad del
                      rendimiento.
                    </li>
                  </ul>
                </NumberedSection>

                <NumberedSection
                  number="4"
                  title="ROL DEL BIORREACTOR DE PRECISIÓN AGRÍCOLA"
                >
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>
                      Producción controlada de consorcios micorrízicos endémicos,
                      adaptados al suelo local.
                    </li>
                    <li>
                      Condiciones de proceso estandarizadas: aireación, temperatura, pH
                      y conductividad monitoreadas.
                    </li>
                    <li>
                      Lotes trazables, con concentración biológica homogénea y
                      protocolo de calidad reproducible.
                    </li>
                  </ul>
                </NumberedSection>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <BottomBar
        bgColor="#a7c653"
        heightClass="h-20 md:h-24"
        logoClassName="h-8 md:h-10"
        textClassName="mt-1.5 md:mt-2 text-center text-white/90 text-[9px] md:text-[11px] leading-tight max-w-5xl"
      />
    </div>
  );
}