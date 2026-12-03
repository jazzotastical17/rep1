// ---------- Fake quakes (step 3). Each one has the 5 things your Edge Function will send. ----------
const FAKE_QUAKES = [
  { place: "Honshu, Japan", mag: 6.4, depth: 35, time: Date.now() - 3600e3, lat: 36.2, lng: 140.1 },
  { place: "Central Chile", mag: 5.8, depth: 80, time: Date.now() - 7200e3, lat: -33.4, lng: -71.2 },
  { place: "Java, Indonesia", mag: 5.5, depth: 120, time: Date.now() - 9000e3, lat: -7.6, lng: 110.4 },
  { place: "Southern Iran", mag: 5.1, depth: 12, time: Date.now() - 12000e3, lat: 27.3, lng: 56.2 },
  { place: "Alaska, USA", mag: 5.9, depth: 25, time: Date.now() - 15000e3, lat: 61.2, lng: -150.1 },
  { place: "Fiji Region", mag: 6.1, depth: 560, time: Date.now() - 20000e3, lat: -18.1, lng: 178.4 },
  { place: "Peru", mag: 5.3, depth: 95, time: Date.now() - 30000e3, lat: -13.5, lng: -72.0 },
  { place: "Crete, Greece", mag: 4.9, depth: 18, time: Date.now() - 40000e3, lat: 35.2, lng: 25.1 }
];

let quakes = [];
let globe;

// ---------- Helpers ----------
function depthColor(km) { return km < 70 ? "#ffb703" : km < 300 ? "#fb5607" : "#8338ec"; }

function distanceKm(lat1, lng1, lat2, lng2) {          // haversine formula
  const r = Math.PI / 180, R = 6371;
  const a = Math.sin((lat2 - lat1) * r / 2) ** 2 +
            Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin((lng2 - lng1) * r / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(a)));
}

function timeAgo(ms) {
  const m = Math.round((Date.now() - ms) / 60000);
  return m < 60 ? m + " min ago" : Math.round(m / 60) + " h ago";
}

function tipHtml(q) {
  return `<div class="tip"><b>${q.place}</b><br>Magnitude ${q.mag}<br>
    Depth ${q.depth} km<br>${timeAgo(q.time)}<br>${q.km} km from ${CONFIG.HOME.name}</div>`;
}

// ---------- Globe ----------
function startGlobe() {
  globe = Globe()(document.getElementById("globe"))
    .globeImageUrl("https://unpkg.com/three-globe@2.31.0/example/img/earth-night.jpg")
    .backgroundColor("#070d1a")
    .pointLat("lat").pointLng("lng")
    .pointAltitude(q => q.mag * 0.012)
    .pointRadius(q => q.mag * 0.12)
    .pointColor(q => depthColor(q.depth))
    .pointLabel(tipHtml)
    .ringLat("lat").ringLng("lng")
    .ringColor(q => () => depthColor(q.depth))
    .ringMaxRadius(q => q.mag * 0.9)
    .ringPropagationSpeed(2).ringRepeatPeriod(1400)
    .labelsData([{ lat: CONFIG.HOME.lat, lng: CONFIG.HOME.lng, text: CONFIG.HOME.name }])
    .labelText("text").labelSize(1.2).labelColor(() => "#ffffff").labelDotRadius(0.5);
  globe.controls().autoRotate = true;
  globe.controls().autoRotateSpeed = 0.4;
  globe.pointOfView({ lat: 25, lng: 50, altitude: 2.4 });
}

function show(list) {
  globe.pointsData(list).ringsData(list);
  const ul = document.getElementById("list");
  ul.innerHTML = "";
  list.forEach(q => {
    const li = document.createElement("li");
    li.textContent = `M${q.mag}  ${q.place}`;
    li.onclick = () => { globe.controls().autoRotate = false;
      globe.pointOfView({ lat: q.lat, lng: q.lng, altitude: 1.6 }, 1000); };
    ul.appendChild(li);
  });
}

// ---------- Data ----------
async function getQuakes() {
  if (!CONFIG.FUNCTION_URL) return { quakes: FAKE_QUAKES, updated: new Date().toISOString() };
  const res = await fetch(CONFIG.FUNCTION_URL);
  const data = await res.json();
  if (!res.ok || data.error) throw new Error("API error");
  return data;   // expected shape: { quakes: [...], updated: "..." }
}

async function refresh() {
  const status = document.getElementById("status");
  try {
    const data = await getQuakes();
    quakes = data.quakes.map(q => ({ ...q, km: distanceKm(CONFIG.HOME.lat, CONFIG.HOME.lng, q.lat, q.lng) }));
    status.className = ""; status.textContent = `${quakes.length} earthquakes in the past day`;
    const near = quakes.reduce((a, b) => (a.km < b.km ? a : b));
    document.getElementById("closest").textContent =
      `Closest to ${CONFIG.HOME.name}: ${near.place} (${near.km} km)`;
    document.getElementById("updated").textContent =
      "Last updated " + new Date(data.updated).toLocaleTimeString();
    applySearch();
  } catch (e) {
    status.className = "error";
    status.textContent = "Can't reach the earthquake data right now. We'll try again soon.";  // your Planning Sheet question 6
  }
}

function applySearch() {
  const term = document.getElementById("search").value.trim().toLowerCase();
  const list = term ? quakes.filter(q => q.place.toLowerCase().includes(term)) : quakes;
  show(list);
  if (term && list.length) {
    globe.controls().autoRotate = false;
    globe.pointOfView({ lat: list[0].lat, lng: list[0].lng, altitude: 1.8 }, 1000);
  }
}

// ---------- Start, timer, and pause when the tab is hidden ----------
let timer;
function startTimer() { clearInterval(timer); timer = setInterval(refresh, CONFIG.REFRESH_SECONDS * 1000); }
document.addEventListener("visibilitychange", () => {
  if (document.hidden) clearInterval(timer); else { refresh(); startTimer(); }
});
document.getElementById("search").addEventListener("input", applySearch);

startGlobe();
refresh();
startTimer();
