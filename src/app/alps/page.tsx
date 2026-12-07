import Link from "next/link";
import type { Metadata } from "next";
import AlpsRouteMap from "@/components/AlpsRouteMap";
import Gallery from "@/components/Gallery";
import SmartImage from "@/components/SmartImage";
import IcelandChecklist from "@/components/IcelandChecklist";
import { bases, photos } from "@/data/alps";

export const metadata: Metadata = {
  title: "Munich to Zürich through the Alps · Drive & Explore",
  description: "A prospective 14-day family itinerary through the Wilder Kaiser, the Dolomites and Tyrol, ending by train in Zürich.",
};

const sections = [["bases", "Overnight bases"], ["map", "Route map"], ["days", "Day by day"], ["photos", "Photos"], ["planning", "Booking notes"]];
const heading = "font-display text-2xl font-semibold text-sea-900 sm:text-3xl";
const checks = [
  { icon: "🛏️", title: "Dates and beds", items: ["Choose summer dates and open-jaw flights into Munich and out of Zürich.", "Check family rooms, bed layouts and cancellation terms at the four suggested hotels."] },
  { icon: "🚠", title: "Mountain days", items: ["Check Seceda lift slots, trail conditions and the last Col Raiser descent.", "Check Rifugio Auronzo road access and Braies parking or shuttle reservations separately.", "Confirm child-size bikes, seat fit and gondola carriage. Check Geisler Alm lunch availability."] },
  { icon: "🚆", title: "Car and rail", items: ["Price a Munich pickup with Innsbruck return, cross-border cover, road charges and child seats.", "Request child seats on both transfers, Innsbruck to Fiss and Fiss to Landeck-Zams.", "Check the train to Zürich Flughafen for the travel date, including any change at Zürich HB."] },
];
const sources = [
  ["Seceda cableways", "https://www.seceda.it/en/summer"],
  ["Col de Flam, Ortisei", "https://www.coldeflam.it/index_en.php"],
  ["Tre Cime shuttle", "https://www.drei-zinnen.bz/en/ticket"],
  ["Braies valley access", "https://www.prags.bz/"],
  ["Serfaus–Fiss–Ladis", "https://www.serfaus-fiss-ladis.at/en"],
  ["ÖBB rail planner", "https://www.oebb.at/en/"],
  ["SBB rail planner", "https://www.sbb.ch/en"],
];

export default function AlpsPage() {
  return (
    <main className="pb-20">
      <header className="relative flex min-h-[430px] flex-col justify-end overflow-hidden sm:min-h-[480px]">
        <SmartImage src={photos.seceda.url} alt={photos.seceda.caption} eager className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-sea-900/95 via-sea-900/35 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-10 pt-28 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.19em] text-sand-100">Prospective family trip · Summer · Dates open</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight text-white sm:text-6xl">Munich to Zürich<br />through the Alps</h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-sand-50 sm:text-lg">Water play in the Wilder Kaiser, five nights beneath the Dolomites, and a mountain train ride home from Tyrol.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["14 days · 13 nights", "4 overnight bases", "Car → transfers → rail"].map(tag =>
              <span key={tag} className="rounded-full border border-white/30 bg-sea-900/35 px-3 py-1 text-xs font-semibold text-white">{tag}</span>
            )}
          </div>
        </div>
      </header>
      <nav aria-label="Itinerary sections" className="sticky top-[49px] z-30 border-b border-sand-200 bg-sand-50/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 sm:px-6">
          {sections.map(([id, label]) => <a key={id} href={"#" + id} className="shrink-0 rounded-full px-3 py-1 text-sm font-medium text-sea-700 hover:bg-sea-500/10">{label}</a>)}
        </div>
      </nav>
      <div className="mx-auto max-w-6xl space-y-12 px-4 pt-9 sm:px-6">
        <section id="bases" className="scroll-mt-28">
          <h2 className={heading}>Where to stay along the way</h2>
          <p className="mt-1.5 text-sm text-sea-700">Suggested stays from the original July route. Select a base to see its days.</p>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {bases.map(base => (
              <a key={base.id} href={"#" + base.id} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-sea-900/5 transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="relative aspect-[1.7]">
                  <SmartImage src={photos[base.photo].url} alt={photos[base.photo].caption} className="h-full w-full object-cover" />
                  <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-sea-800">{base.nights} {base.nights === 1 ? "night" : "nights"}</span>
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="font-display text-lg font-semibold text-sea-900 sm:text-xl">{base.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-sea-700">{base.hotel}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section id="map" className="scroll-mt-28">
          <h2 className={heading}>Across the Alps</h2>
          <p className="mt-1.5 text-sm text-sea-700">Follow the transfer sequence or explore the outings around each mountain base. The dotted line shows stop order. Select a place name for its location in Google Maps.</p>
          <AlpsRouteMap />
        </section>
        <section id="days" className="scroll-mt-28">
          <h2 className={heading}>Day by day</h2>
          {bases.map(base => (
            <article key={base.id} id={base.id} className="mt-5 scroll-mt-28 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-sea-900/5">
              <div className="grid bg-sea-800 text-white sm:grid-cols-[1fr,2fr]">
                <SmartImage src={photos[base.photo].url} alt={photos[base.photo].caption} className="h-36 w-full object-cover sm:h-full sm:max-h-52" />
                <div className="self-center px-5 py-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sand-100">Days {base.start}–{base.start + base.days.length - 1} · {base.region}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">{base.name}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-sand-50">{base.intro}</p>
                </div>
              </div>
              <div className="divide-y divide-sand-200">
                {base.days.map((day, i) => (
                  <div key={day.title} className="p-5 sm:p-6">
                    <div className="flex items-baseline gap-3">
                      <span className="shrink-0 text-xs font-bold uppercase tracking-wide text-terracotta-600">Day {base.start + i}</span>
                      <h4 className="font-display text-lg font-semibold text-sea-900">{day.title}</h4>
                    </div>
                    <dl className="mt-3 grid gap-3 sm:grid-cols-3 sm:gap-5">
                      {([["Morning", day.morning], ["Afternoon", day.afternoon], ["Evening", day.evening]] as const).map(([slot, detail]) => detail && (
                        <div key={slot}><dt className="text-xs font-semibold text-sea-800">{slot}</dt><dd className="mt-1 text-sm leading-relaxed text-sea-700">{detail}</dd></div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
        <section id="photos" className="scroll-mt-28">
          <h2 className={heading}>The route in pictures</h2>
          <p className="mb-4 mt-1.5 text-sm text-sea-700">Open a photo to see the location and browse full-screen.</p>
          <Gallery images={Object.values(photos)} />
          <a className="mt-3 inline-block text-xs font-medium text-sea-700 underline" href="/images/CREDITS.md">Photo credits and licenses</a>
        </section>
        <section id="planning" className="scroll-mt-28">
          <h2 className={heading}>Before booking</h2>
          <p className="mb-4 mt-1.5 text-sm text-sea-700">All arrangements are prospective. Use the checklist to track your planning on this device.</p>
          <IcelandChecklist groups={checks} storageKey="alps-family-checklist" />
          <div className="mt-4 flex flex-wrap gap-2">{sources.map(([label, url]) => <a key={url} href={url} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-sea-700 ring-1 ring-sea-900/10 hover:underline">{label} ↗</a>)}</div>
        </section>
        <Link href="/" className="inline-block text-sm font-semibold text-terracotta-600">← All travel plans</Link>
      </div>
    </main>
  );
}
