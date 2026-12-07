"use client";

import { useState } from "react";
import IcelandDayMap from "./IcelandDayMap";
import { mapViews } from "@/data/alps";

export default function AlpsRouteMap() {
  const [index, setIndex] = useState(0);
  const view = mapViews[index];
  return (
    <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-sea-900/5 sm:p-6">
      <div className="mb-4 flex flex-wrap gap-2" aria-label="Map area">
        {mapViews.map((item, i) => (
          <button key={item.name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${i === index ? "bg-sea-700 text-white" : "bg-sand-100 text-sea-700 hover:bg-sea-500/10"}`}>
            {item.name}
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[2fr,1fr]">
        <IcelandDayMap key={view.name} stops={view.stops} color="#286969" label={view.name + " route map"} showLine={index === 0} />
        <ol className="grid content-start gap-1 text-sm sm:grid-cols-2 lg:grid-cols-1" aria-label={view.name + " stops"}>
          {view.stops.map((stop, i) => (
            <li key={stop.name} className="flex items-baseline gap-2">
              <span className="w-5 shrink-0 text-right font-bold text-terracotta-600">{i + 1}</span>
              <a className="font-semibold text-sea-800 hover:underline" href={`https://www.google.com/maps/search/?api=1&query=${stop.lat},${stop.lng}`} target="_blank" rel="noreferrer">
                {stop.name}<span className="block text-xs font-normal text-sea-700/80">{stop.note}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
