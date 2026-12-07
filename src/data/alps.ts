// A date-flexible adaptation of the July 2026 family route.
export const photos = {
  seceda: { url: "/images/alps-seceda.jpg", caption: "The Dolomites from the Seceda ridgeline" },
  hinterstein: { url: "/images/alps-hinterstein.jpg", caption: "Hintersteiner See below the Wilder Kaiser" },
  ortisei: { url: "/images/alps-ortisei.jpg", caption: "Ortisei tucked into Val Gardena" },
  braies: { url: "/images/alps-braies.jpg", caption: "Lago di Braies beneath the Seekofel" },
  siusi: { url: "/images/alps-siusi.jpg", caption: "The Sassolungo group from Alpe di Siusi" },
  funes: { url: "/images/alps-funes.jpg", caption: "Santa Maddalena in Val di Funes" },
  fiss: { url: "/images/alps-fiss.jpg", caption: "Wolfsee on a summer morning just outside Fiss" },
  rail: { url: "/images/alps-rail.jpg", caption: "A Railjet crossing the Radonatobel bridge on the Arlberg line" },
};

type Day = { title: string; morning: string; afternoon: string; evening?: string };
type Base = {
  id: string; name: string; region: string; hotel: string; nights: number; start: number;
  photo: keyof typeof photos; intro: string; days: Day[];
};

export const bases: Base[] = [
  {
    id: "scheffau", name: "Scheffau", region: "Wilder Kaiser, Austria", hotel: "Kaiserlodge",
    nights: 3, start: 1, photo: "hinterstein",
    intro: "Start small after the flight. The first two outings pair a gondola ride with forest play and an afternoon by the lake.",
    days: [
      { title: "Munich to the Wilder Kaiser", morning: "Arrive at Munich Airport and collect the rental car with the requested child seats.", afternoon: "Drive to Scheffau and settle into the lodge. Leave time for a playground stop after the flight.", evening: "Have dinner close to the lodge and take a first look at the Wilder Kaiser." },
      { title: "Ellmi’s enchanted forest", morning: "In Ellmau, ride the Hartkaiserbahn to Ellmi’s Zauberwelt and follow the frog through the forest puzzles.", afternoon: "Have lunch at Bergkaiser, then let the kids choose between the maze, climbing and water games.", evening: "Return to Scheffau for a pool break and an easy dinner." },
      { title: "Barefoot paths and a lakeside swim", morning: "Head to Hexenwasser in Söll for barefoot paths and hands-on water play. Bring a change of clothes.", afternoon: "Spend the afternoon at Hintersteiner See. Pick the bathing area for a swim or take a short lakeside walk.", evening: "Pack for the drive into Italy over dinner at the lodge." },
    ],
  },
  {
    id: "ortisei", name: "Ortisei", region: "Val Gardena, Italy", hotel: "ADLER Spa Resort Dolomiti",
    nights: 5, start: 4, photo: "ortisei",
    intro: "Five nights put the Seceda ridgeline and the Alpe di Siusi meadows within reach of town. Give the clearest morning to Seceda.",
    days: [
      { title: "Over the Brenner to Ortisei", morning: "Leave Scheffau early for the drive via Innsbruck and the Brenner Pass. Allow extra time on the approach to Val Gardena.", afternoon: "Settle into the hotel, then take the kids to the Luis Trenker Promenade playground.", evening: "Walk the pedestrian center and pick a gelateria for dessert." },
      { title: "Seceda ridge to Col Raiser", morning: "Ride up from Ortisei for the Odle views. For a longer outing, descend on foot via Rifugio Firenze to the Col Raiser upper station. The shorter option is to return on the Seceda lift.", afternoon: "For the through-hike, descend by gondola to Santa Cristina and take the bus back. Col de Flam adventure park is a separate optional stop back in Ortisei.", evening: "Choose the Mar Dolomit pool or a quiet evening at the hotel." },
      { title: "Cadini di Misurina and Lago di Braies", morning: "Make an early start for Rifugio Auronzo and views toward Cadini. With young children, keep to the broad area near the hut and skip the exposed viewpoint spur.", afternoon: "Walk the shore at Lago di Braies, with a rowboat as an optional extra. Braies alone makes a shorter day if the family wants a slower start.", evening: "Return to Ortisei for dinner. Keep the evening free after the longest driving day." },
      { title: "E-bikes on Alpe di Siusi", morning: "Arrange adult bikes, a suitable child seat or trailer, and a correctly sized bike for the older rider with SG Bike Rent. Confirm carriage on the gondola.", afternoon: "Ride a short meadow loop with a hut lunch. The valley cycle path toward Santa Cristina is an alternative, or take the lift up for a walk.", evening: "Return the bikes and have dinner in Ortisei." },
      { title: "Val di Funes and a hut lunch", morning: "Drive to Zannes for an out-and-back toward Geisler Alm on the Adolf Munkel outing. Set a turnaround point for the children and check the trail surface before taking a stroller.", afternoon: "Stop for a view of Santa Maddalena, then spend the rest of the afternoon at the hotel pool or kids’ club.", evening: "Take one last stroll on the promenade." },
    ],
  },
  {
    id: "fiss", name: "Fiss", region: "Tyrol, Austria", hotel: "Schlosshotel Fiss",
    nights: 4, start: 9, photo: "fiss",
    intro: "Return the car in Innsbruck. From Fiss, local buses and lifts link the village to water playgrounds, treasure hunts and the mountain coaster.",
    days: [
      { title: "Hand back the car in Innsbruck", morning: "Drive north over the Brenner and return the car at the agreed Innsbruck branch.", afternoon: "Take a prearranged transfer to Fiss. Ask the hotel about Super.Summer.Card eligibility, lift coverage and supplements.", evening: "Find the village playground before dinner." },
      { title: "Murmliwasser and a lake afternoon", morning: "Take the bus to Serfaus, ride its underground village train and head up to Komperdell for water channels and the marmot play area.", afternoon: "Choose Högsee near Serfaus for more mountain play, or return to Fiss for a shorter walk around Wolfsee.", evening: "Dry the swim kit and eat at the hotel." },
      { title: "Follow the Pirate Trail", morning: "Start in Serfaus and revisit a favorite at Murmliwasser, or keep the morning for a slower village breakfast.", afternoon: "Try the Pirate Trail treasure hunt. X-Trees ropes park is an optional extra if the older child meets the operator’s requirements.", evening: "Catch the bus back to Fiss for dinner." },
      { title: "Sommer-Funpark at Möseralm", morning: "Take the Möseralmbahn to the mountain play area. Start with the marble runs and see which activities are operating.", afternoon: "Try the Fisser Flitzer coaster if conditions and rider rules fit. The rest of the family can stay at the play area and ride the gondola down.", evening: "Have a farewell dinner in Fiss and pack for the train." },
    ],
  },
  {
    id: "zurich", name: "Zürich Airport", region: "Kloten, Switzerland", hotel: "Hyatt Place Zurich Airport The Circle",
    nights: 1, start: 13, photo: "rail",
    intro: "Make the westbound rail journey part of the trip. A final night at The Circle keeps departure morning simple.",
    days: [
      { title: "By rail from Tyrol to Zürich", morning: "Ask the hotel to hold luggage after checkout for a final playground visit. Arrange a transfer to Landeck-Zams with time to reach the platform.", afternoon: "Take the westbound train through the Arlberg toward Zürich. Check whether the chosen service reaches Flughafen directly or needs a change at Zürich HB.", evening: "Walk to the hotel at The Circle, have dinner and repack for the flight." },
      { title: "Walk to the terminal and fly home", morning: "Have breakfast and walk from The Circle to the terminal, allowing time for the family and bags.", afternoon: "Fly home from Zürich. Set the airport timing once flights are selected." },
    ],
  },
];

export const routeStops = [
  { name: "Munich Airport", lat: 48.3538, lng: 11.7861, note: "Day 1 · collect the car" },
  { name: "Scheffau", lat: 47.529, lng: 12.252, note: "Nights 1–3 · Wilder Kaiser" },
  { name: "Ortisei", lat: 46.574, lng: 11.671, note: "Nights 4–8 · Val Gardena" },
  { name: "Innsbruck", lat: 47.269, lng: 11.404, note: "Day 9 · rental return, then transfer" },
  { name: "Fiss", lat: 47.056, lng: 10.618, note: "Nights 9–12 · Tyrol" },
  { name: "Landeck-Zams station", lat: 47.154, lng: 10.579, note: "Day 13 · board the westbound train" },
  { name: "Zürich Airport", lat: 47.451, lng: 8.562, note: "Night 13 · fly home on day 14" },
];

export const mapViews = [
  { name: "Full route", stops: routeStops },
  { name: "Wilder Kaiser", stops: [routeStops[1],
    { name: "Hartkaiser", lat: 47.5, lng: 12.263, note: "Day 2 · Ellmi’s Zauberwelt" },
    { name: "Hexenwasser", lat: 47.483, lng: 12.197, note: "Day 3 · Hochsöll" },
    { name: "Hintersteiner See", lat: 47.541, lng: 12.179, note: "Day 3 · lake" }] },
  { name: "Dolomites", stops: [routeStops[2],
    { name: "Seceda", lat: 46.601, lng: 11.728, note: "Day 5 · ridge" },
    { name: "Col Raiser", lat: 46.584, lng: 11.747, note: "Day 5 · upper station" },
    { name: "Rifugio Auronzo", lat: 46.612, lng: 12.295, note: "Day 6 · Cadini outing" },
    { name: "Lago di Braies", lat: 46.695, lng: 12.085, note: "Day 6 · lake" },
    { name: "Alpe di Siusi", lat: 46.537, lng: 11.643, note: "Day 7 · meadow plateau" },
    { name: "Zannes", lat: 46.636, lng: 11.765, note: "Day 8 · Val di Funes trailhead" }] },
  { name: "Fiss & Serfaus", stops: [routeStops[4],
    { name: "Serfaus", lat: 47.039, lng: 10.604, note: "Days 10–11 · village train" },
    { name: "Komperdell", lat: 47.039, lng: 10.564, note: "Day 10 · Murmliwasser" },
    { name: "Högsee", lat: 47.03, lng: 10.576, note: "Day 10 · lake option" },
    { name: "Wolfsee", lat: 47.061, lng: 10.63, note: "Day 10 · lake option" },
    { name: "Möseralm", lat: 47.061, lng: 10.59, note: "Day 12 · Sommer-Funpark" }] },
];
