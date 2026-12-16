// Cricket API – live scoreboard with ETag polling (Node 18+)
// Usage: RAPIDAPI_KEY=your_key node examples/node/live-scores.mjs [tournamentId]
// Docs: https://sportsapi365.com/docs/rapid/cricket/live-scores-ball-by-ball-odds

const HOST = "cricket-api-data-live-scores-stats-odds-predictions.p.rapidapi.com";
const url = new URL(`https://${HOST}/msdata/v1/cricket/extend/api/events/live`);
if (process.argv[2]) url.searchParams.set("tournamentId", process.argv[2]); // e.g. 77922875 = IPL
const POLL_MS = 15_000;

let etag;

async function poll() {
  const headers = {
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": HOST,
  };
  if (etag) headers["If-None-Match"] = etag;

  const res = await fetch(url, { headers });
  if (res.status === 304) return console.log("No change");
  if (res.status === 429) return console.warn("Rate limited – slowing down");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  etag = res.headers.get("etag") ?? etag;
  const body = await res.json();
  console.log(`${body.count ?? body.results?.length ?? 0} live matches`);
  for (const m of body.results ?? []) console.log(JSON.stringify(m));
}

if (!process.env.RAPIDAPI_KEY) {
  console.error("Set RAPIDAPI_KEY first – free key at https://rapidapi.com/jjrm365-kIFr3Nx_odV/api/cricket-api-data-live-scores-stats-odds-predictions");
  process.exit(1);
}

await poll();
setInterval(() => poll().catch(console.error), POLL_MS);
