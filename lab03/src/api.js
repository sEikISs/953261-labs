// 953261 Lab 3 — talking to the API with fetch, async and await.
// These functions run in the browser (public/main.js imports them) AND in Node (npm test).
// base is "" in the browser (same server), and "http://localhost:<port>" in the tests.
// Rule: use await, not .then().

// Task 1 — fetch a URL and return the parsed JSON.
//   If the server answers with an error status (404, 500…), throw new Error(`HTTP ${status}`).
//   Hint: two awaits. res.ok is false for 404 and 500.
export async function getJSON(url) {
  const a = await fetch(url)
  if (!a.ok) {
    throw new Error (`HTTP ${a.status}`);
  }
  return a.json()
  // TODO Task 1
}

// Task 2 — all menu items: GET /api/menu
//   Hint: one line that uses getJSON and a template literal: `${base}/api/menu`
export async function getMenu(base = "") {
  // TODO Task 2
  return await getJSON(`${base}/api/menu`);
}

// Task 3 — one item: GET /api/menu/<id>   (an unknown id throws "HTTP 404")
export async function getItem(id, base = "") {
  return await getJSON(`${base}/api/menu/${id}`)
}

// Task 4 — the shop (GET /api/shop) AND the menu, fetched at the same time with Promise.all.
//   Returns { shop, menu }
export async function getPageData(base = "") {
  // TODO Task 4
  const [shop,menu] = await Promise.all ([
    getJSON(`${base}/api/shop`),
    getMenu(base),]
    
  )
  return {shop, menu};
}

// Task 8 (Part D, solo) — current weather in Chiang Mai from the public Open-Meteo API.
//   Returns { temperature, humidity, time }   — look at the JSON in your browser first!
export const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=18.79&longitude=98.98" +
  "&current=temperature_2m,relative_humidity_2m&timezone=Asia%2FBangkok";

export async function getWeather() {
  const response = await fetch(WEATHER_URL);

  if (!response.ok) {
    throw new Error(`Weather request failed with status ${response.status}`);
  }

  const data = await response.json();

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    time: data.current.time,
  };
}
