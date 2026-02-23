import React, { useMemo, useState } from "react";
import { ChevronLeft, MoreHorizontal } from "lucide-react";
import BottomBar from "@/components/common/bottom-bar/bottom-bar";

import bioIcon from "@/assets/t(1).webp";
import cristalImg from "@/assets/cristal.webp";
import flechaImg from "@/assets/flecha.webp";

const INITIAL_ITEMS = [
  {
    id: "potasio",
    title: "SOLUBILIZADOR\nDE POTASIO",
    active: false,
    accent: "orange",
  },
  {
    id: "nitrogeno",
    title: "FIJADORES DE\nNITRÓGENO",
    active: false,
    accent: "cyan",
  },
  {
    id: "fosforo",
    title: "SOLUBILIZADOR\nDE FÓSFORO",
    active: false,
    accent: "green",
  },
  {
    id: "micorrizas",
    title: "MICORRIZAS",
    active: true,
    accent: "blue",
  },
  {
    id: "biofungicidas",
    title: "HONGOS\nBIOFUNGICIDAS",
    active: false,
    accent: "purple",
  },
];

function TopRightActions({ onBack, onMenu }) {
  return (
    <div className="absolute top-3 right-4 flex items-center gap-2 z-10">
      <button
        type="button"
        onClick={onMenu}
        className="h-8 w-8 rounded-full border border-[#d7dfd4] bg-transparent flex items-center justify-center hover:bg-white/10 transition"
        aria-label="Menú"
      >
        <MoreHorizontal className="h-4 w-4 text-[#d7dfd4]" />
      </button>

      <button
        type="button"
        onClick={onBack}
        className="h-8 w-8 rounded-full bg-[#dfe7bc] flex items-center justify-center hover:bg-[#edf4ce] transition"
        aria-label="Regresar"
      >
        <ChevronLeft className="h-4 w-4 text-[#4b4b4b]" />
      </button>
    </div>
  );
}

function MiniCalendar({ month = "October", day = "10" }) {
  return (
    <div className="select-none">
      <div className="w-[76px] md:w-[84px] overflow-hidden rounded-2xl border border-white/20 shadow-[0_10px_22px_rgba(0,0,0,0.35)]">
        <div className="bg-[#4f7dff] text-white text-center font-bold text-[9px] md:text-[10px] py-1 leading-none">
          {month}
        </div>
        <div className="bg-[#e8e8ea] text-center py-2">
          <div className="text-[#1d2768] font-extrabold text-[26px] md:text-[34px] leading-none">
            {day}
          </div>
        </div>
      </div>
    </div>
  );
}

function getSwitchBgClass(color, checked) {
  if (!checked) return "bg-[#9fa7b2]";

  const map = {
    red: "bg-[#d73a36]",
    green: "bg-[#7cb33f]",
    orange: "bg-[#d77f3b]",
    cyan: "bg-[#2fa6d9]",
    blue: "bg-[#3d7dff]",
    purple: "bg-[#8f56d8]",
  };

  return map[color] || "bg-[#d73a36]";
}

function ToggleSwitch({ checked, onChange, color = "red" }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative w-12 h-6 rounded-full border border-white/15 transition ${getSwitchBgClass(
        color,
        checked
      )}`}
    >
      <span
        className={`absolute top-[2px] h-5 w-5 rounded-full bg-[#e7e8ea] shadow transition ${
          checked ? "left-[26px]" : "left-[2px]"
        }`}
      />
    </button>
  );
}

function getDishStyleByType(type) {
  const map = {
    potasio: {
      glow: "drop-shadow-[0_0_14px_rgba(255,153,51,0.45)]",
      ring: "border-[#ffb36b]/70",
      tint: "saturate-[1.15] hue-rotate-[330deg]",
      halo: "bg-[#ffb36b]/20",
    },
    nitrogeno: {
      glow: "drop-shadow-[0_0_14px_rgba(92,210,255,0.45)]",
      ring: "border-[#8adfff]/70",
      tint: "saturate-[1.15] hue-rotate-[180deg]",
      halo: "bg-[#8adfff]/20",
    },
    fosforo: {
      glow: "drop-shadow-[0_0_14px_rgba(132,214,113,0.45)]",
      ring: "border-[#9be383]/70",
      tint: "saturate-[1.2] hue-rotate-[70deg]",
      halo: "bg-[#9be383]/20",
    },
    micorrizas: {
      glow: "drop-shadow-[0_0_18px_rgba(120,185,255,0.55)]",
      ring: "border-[#8fc4ff]/80",
      tint: "saturate-[1.2] hue-rotate-[200deg]",
      halo: "bg-[#8fc4ff]/25",
    },
    biofungicidas: {
      glow: "drop-shadow-[0_0_14px_rgba(190,126,255,0.45)]",
      ring: "border-[#bf9cff]/70",
      tint: "saturate-[1.2] hue-rotate-[250deg]",
      halo: "bg-[#bf9cff]/20",
    },
  };

  return (
    map[type] || {
      glow: "drop-shadow-[0_0_12px_rgba(255,255,255,0.25)]",
      ring: "border-white/50",
      tint: "",
      halo: "bg-white/10",
    }
  );
}

function CardIcon({ type }) {
  const style = getDishStyleByType(type);

  return (
    <div className="h-[70px] md:h-[84px] flex items-center justify-center">
      <div className="relative">
        <div
          className={`absolute inset-0 blur-md rounded-full scale-110 ${style.halo}`}
        />
        <div
          className={`relative h-16 w-16 md:h-20 md:w-20 rounded-full border ${style.ring} bg-[#dfe7ec]/20 flex items-center justify-center`}
        >
          <img
            src={cristalImg}
            alt="Caja Petri"
            className={`w-14 h-14 md:w-18 md:h-18 object-contain ${style.glow} ${style.tint}`}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}

function CardBottomBioIcon() {
  return (
    <img
      src={bioIcon}
      alt=""
      aria-hidden="true"
      className="w-24 h-24 md:w-32 md:h-32 object-contain invert opacity-90 drop-shadow-[0_0_10px_rgba(255,255,255,0.14)]"
      draggable={false}
    />
  );
}

function OpenArrowButton({ onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-2 h-7 w-7 rounded-full bg-[#2f333a] border border-white/10 flex items-center justify-center hover:bg-[#3b414b] transition overflow-hidden"
      aria-label={label}
    >
      <img
        src={flechaImg}
        alt=""
        aria-hidden="true"
        className="w-4 h-4 object-contain opacity-90"
        draggable={false}
      />
    </button>
  );
}

function ConsorcioCard({ item, onToggle, onOpen }) {
  return (
    <div
      className={`h-full border rounded-sm px-2 md:px-3 py-3 md:py-4 flex flex-col items-center transition ${
        item.active
          ? "bg-[#5a616d]/95 border-[#9bc36a]/50 shadow-[0_0_0_1px_rgba(167,198,83,0.25),0_8px_20px_rgba(0,0,0,0.25)]"
          : "bg-[#4f5560]/90 border-white/10"
      }`}
    >
      {/* Cristal arriba */}
      <CardIcon type={item.id} />

      {/* Título */}
      <button
        type="button"
        onClick={onOpen}
        className="mt-3 text-center text-white font-bold tracking-wide text-[10px] md:text-[11px] leading-tight whitespace-pre-line hover:text-[#dfe7bc] transition uppercase"
      >
        {item.title}
      </button>

      {/* ✅ Zona GRANDE del biorreactor (estilo panel lateral) */}
      <div className="flex-1 w-full min-h-[180px] md:min-h-[260px] flex items-center justify-center">
        <CardBottomBioIcon />
      </div>

      {/* Controles abajo */}
      <div className="mt-auto flex flex-col items-center">
        <div className="mb-2">
          <ToggleSwitch
            checked={item.active}
            onChange={onToggle}
            color={item.accent}
          />
        </div>

        <OpenArrowButton
          onClick={onOpen}
          label={`Abrir ${item.title.replace("\n", " ")}`}
        />
      </div>
    </div>
  );
}

export default function ConsorcioSelectorView() {
  const [items, setItems] = useState(INITIAL_ITEMS);

  const activeCount = useMemo(
    () => items.filter((i) => i.active).length,
    [items]
  );

  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      )
    );
  };

  const handleOpen = (item) => {
    console.log("Abrir vista de:", item.id);
    // Aquí luego conectamos navegación real si quieres
  };

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col bg-[#0f1a25]">
      {/* Área principal */}
      <div className="flex-1 min-h-0 relative">
        {/* Fondo oscuro */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(92,122,163,0.32) 0%, rgba(14,24,38,0.96) 40%, rgba(4,10,18,1) 80%)",
          }}
        />

        <div className="relative h-full max-w-[1080px] mx-auto px-4 md:px-6 pt-4 pb-3 flex flex-col">
          {/* Header */}
          <div className="grid grid-cols-12 gap-4 md:gap-5 items-start">
            <div className="col-span-12 md:col-span-2 flex justify-start md:justify-center pt-8 md:pt-10">
              <MiniCalendar month="October" day="10" />
            </div>

            <div className="col-span-12 md:col-span-10 relative">
              <TopRightActions
                onBack={() => window.history.back()}
                onMenu={() => console.log("menu")}
              />

              <div className="bg-[#a7c653] min-h-[100px] md:min-h-[120px] px-4 md:px-8 flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
                <h1 className="text-center text-black font-extrabold tracking-wide text-[20px] sm:text-[24px] md:text-[44px] leading-tight uppercase">
                  ¿Qué consorcio quieres
                  <br /> reproducir?
                </h1>
              </div>
            </div>
          </div>

          {/* Tarjetas ocupando más alto */}
          <div className="mt-4 flex-1 min-h-0 flex flex-col">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 flex-1 min-h-0 auto-rows-fr">
              {items.map((item) => (
                <div key={item.id} className="min-h-[210px] md:min-h-0 h-full">
                  <ConsorcioCard
                    item={item}
                    onToggle={() => toggleItem(item.id)}
                    onOpen={() => handleOpen(item)}
                  />
                </div>
              ))}
            </div>

            <div className="mt-3 text-center text-white/70 text-xs md:text-sm">
              Consorcios activos:{" "}
              <span className="font-bold text-white">{activeCount}</span>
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