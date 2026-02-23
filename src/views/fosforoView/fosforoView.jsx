import React from "react";

import BottomBar from "@/components/common/bottom-bar/bottom-bar";
import CalendarBadge from "@/components/common/calendar-badge/calendar-badge";

import ConsortiumSideCard from "@/components/consortium-fosforo/consortium-side-card/consortium-side-card";
import FosforoHeaderBar from "@/components/consortium-fosforo/fosforo-header-bar/fosforo-header-bar";
import FosforoContent from "@/components/consortium-fosforo/fosforo-content/fosforo-content";

export default function FosforoView() {
  return (
    <div className="min-h-screen w-full bg-[#0b1623] relative overflow-hidden">
      {/* Fondo tipo "neblina/spotlight" */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_20%,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.04)_35%,rgba(0,0,0,0)_70%)]" />
      <div className="pointer-events-none absolute -top-64 -left-64 h-[720px] w-[720px] rounded-full bg-white/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-80 -right-72 h-[820px] w-[820px] rounded-full bg-white/5 blur-3xl" />

      {/* Contenido */}
      <div className="relative z-10 max-w-6xl mx-auto px-10 pt-10 pb-28">
        {/* Row superior: calendario izq + header verde */}
        <div className="flex items-start gap-10">
          {/* Calendario */}
          <div className="pt-2">
            <CalendarBadge month="October" day="10" />
          </div>

          {/* Header verde (con acciones opcionales) */}
          <div className="flex-1">
            <FosforoHeaderBar
              title={"SOLUBILIZADOR DE\nFOSFORO"}
              showHeaderActions={true}
              onBack={() => window.history.back()}
              onMenu={() => console.log("menu")}
            />
          </div>
        </div>

        {/* Body: panel izquierdo + panel derecho */}
        <div className="mt-6 grid grid-cols-12 gap-0 items-stretch">
          <div className="col-span-12 lg:col-span-3 h-full">
            <ConsortiumSideCard
              title={"SOLUBILIZADOR\nDE FOSFORO"}
              consortiumLabel="CONSORCIO"
              consortiumLetter="B"
            />
          </div>

          <div className="col-span-12 lg:col-span-9">
            <FosforoContent />
          </div>
        </div>
      </div>

      {/* BottomBar unificado */}
      <BottomBar />
    </div>
  );
}
