import React from "react";

import BottomBar from "@/components/common/bottom-bar/bottom-bar";
import CalendarBadge from "@/components/common/calendar-badge/calendar-badge";

import ConsortiumSideCard from "@/components/consortium-fijadores/consortium-side-card/consortium-side-card";
import FijadoresHeaderBar from "@/components/consortium-fijadores/fijadores-header-bar/fijadores-header-bar";
import FijadoresContent from "@/components/consortium-fijadores/fijadores-content/fijadores-content";

import bioBg from "@/assets/t(1).webp";

export default function FijadoresView() {
  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#0b1623]">
      {/* ✅ Fondo con imagen */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${bioBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* ✅ Capas tipo “neblina/spotlight” encima de la imagen */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_20%,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.04)_35%,rgba(0,0,0,0)_70%)]" />
      <div className="pointer-events-none absolute -top-64 -left-64 h-[720px] w-[720px] rounded-full bg-white/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-80 -right-72 h-[820px] w-[820px] rounded-full bg-white/5 blur-3xl" />

      <div className="relative z-10 w-full px-10 pt-10 pb-28">
        {/* Top: calendario (izquierda) + barra verde (derecha) */}
        <div className="flex items-start gap-10">
          <div className="shrink-0">
            <CalendarBadge month="October" day="10" />
          </div>

          <div className="flex-1">
            <FijadoresHeaderBar
              title="FIJADORES DE NITRÓGENO"
              showHeaderActions={true}
              onBack={() => window.history.back()}
              onMenu={() => console.log("menu")}
            />
          </div>
        </div>

        {/* Body */}
        <div className="mt-10 grid grid-cols-12 gap-0">
          <div className="col-span-12 lg:col-span-3">
            <ConsortiumSideCard
              title="FIJADORES DE NITRÓGENO"
              consortiumLabel="CONSORCIO"
              consortiumLetter="B"
            />
          </div>

          <div className="col-span-12 lg:col-span-9">
            <FijadoresContent />
          </div>
        </div>
      </div>

      <BottomBar />
    </div>
  );
}