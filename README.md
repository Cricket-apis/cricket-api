# Cricket API – Live Scores, Ball-by-Ball Data, Scorecards & Odds

**Cricket API** is a REST cricket data API for developers building live-score apps, fantasy cricket platforms, betting tools, media match centres and prediction models. It covers Tests, ODIs, T20Is, ICC tournaments, the IPL, WPL, Big Bash, PSL, SA20, T20 Blast and domestic cricket worldwide, with live scores, innings scorecards, ball-by-ball deliveries, head-to-head records and pre-match and in-play odds from 18 bookmakers.

- 🚀 **RapidAPI:** [Cricket API Data – Live Scores, Stats, Odds & Predictions](https://rapidapi.com/jjrm365-kIFr3Nx_odV/api/cricket-api-data-live-scores-stats-odds-predictions) – free BASIC plan
- 🌐 **Website:** [cricket-api.net](https://cricket-api.net/)
- 🏟️ **SportsAPI365 Cricket API:** [sportsapi365.com/sports/cricket](https://sportsapi365.com/sports/cricket)
- 📘 **Documentation:** [Cricket API docs](https://sportsapi365.com/docs/rapid/cricket)

---

## Contents

- [Why this cricket API](#why-this-cricket-api)
- [Quick start](#quick-start)
- [Endpoints](#endpoints)
- [Live scores and WebSocket streaming](#live-scores-and-websocket-streaming)
- [Scorecards, overs and ball-by-ball data](#scorecards-overs-and-ball-by-ball-data)
- [Odds from 18 bookmakers](#odds-from-18-bookmakers)
- [Head-to-head, players and competitions](#head-to-head-players-and-competitions)
- [Competition coverage](#competition-coverage)
- [Update schedule](#update-schedule)
- [Plans and pricing](#plans-and-pricing)
- [Use cases](#use-cases)
- [FAQ](#faq)
- [Related sports APIs](#related-sports-apis)
- [Links](#links)

---

## Why this cricket API

| | |
|---|---|
| ⚡ **Live scores** | Runs, wickets, overs, innings and status over REST on every plan; WebSocket push (Socket.IO) on MEGA |
| 🏏 **Scorecards** | Batting and bowling cards: runs, balls, 4s, 6s, strike rate, overs, maidens, wickets, economy, extras, fall of wickets |
| 🎯 **Ball-by-ball** | Striker, non-striker, bowler, runs, extras, dismissals, commentary and ball-tracking fields (pitch position, zone, length) |
| 💰 **Odds** | Pre-match and live prices from 18 bookmakers, best-price detection and price history |
| 🤝 **Head-to-head** | By format: Test, ODI, T20I, T20, T10, First-class, List A |
| 👥 **Teams & players** | Squads, profiles, batting/bowling styles, IPL season stats 2022–2026 |
| 🏆 **Points tables** | Played, won, lost, tied, no result, points and net run rate |
| 📚 **History** | 11,000+ completed matches since 2007; ball-by-ball since February 2022 |
| 🌍 **Coverage** | 30 priority competitions plus wider live coverage |

---

## Quick start

1. Subscribe to the free BASIC plan on [RapidAPI](https://rapidapi.com/jjrm365-kIFr3Nx_odV/api/cricket-api-data-live-scores-stats-odds-predictions) and copy your key.
2. Call today's fixtures:

**Base URL**

```
https://cricket-api-data-live-scores-stats-odds-predictions.p.rapidapi.com/msdata/v1/cricket
```

### cURL

```bash
curl --request GET \
  --url 'https://cricket-api-data-live-scores-stats-odds-predictions.p.rapidapi.com/msdata/v1/cricket/fixtures/today?page=1&limit=10' \
  --header "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  --header 'X-RapidAPI-Host: cricket-api-data-live-scores-stats-odds-predictions.p.rapidapi.com'
```

### JavaScript (Node 18+)

```js
const HOST = "cricket-api-data-live-scores-stats-odds-predictions.p.rapidapi.com";
const BASE = `https://${HOST}/msdata/v1/cricket`;

const res = await fetch(`${BASE}/fixtures/today?page=1&limit=10`, {
  headers: {
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": HOST,
  },
});
const fixtures = await res.json();
console.log(fixtures.items);
```

### Python

```python
import os
import requests

HOST = "cricket-api-data-live-scores-stats-odds-predictions.p.rapidapi.com"
BASE = f"https://{HOST}/msdata/v1/cricket"
HEADERS = {"X-RapidAPI-Key": os.environ["RAPIDAPI_KEY"], "X-RapidAPI-Host": HOST}

# IPL results for May 2025
r = requests.get(
    f"{BASE}/events",
    params={"fromDate": "2025-05-01", "toDate": "2025-05-31",
            "tournamentId": 77922875, "status": "finished", "limit": 25},
    headers=HEADERS,
)
r.raise_for_status()
for match in r.json()["items"]:
    print(match)
```

More runnable samples are in [`examples/`](examples/). Keep your key on the server – never ship it in a browser or mobile app.

**Response shape.** Fixture and archive lists return `{ items, page, limit, total, totalPages, hasMore }` (default 10 rows, up to 100; date windows up to 31 days). Live routes return `{ success, message, results }`. Dates are UTC, `YYYY-MM-DD`.

---

## Endpoints

All paths are relative to the base URL above. Full parameters and JSON examples: [Cricket API reference](https://sportsapi365.com/docs/rapid/cricket).

| Endpoint | Returns |
|---|---|
| `GET /fixtures/today?date=YYYY-MM-DD` | All matches for one UTC day |
| `GET /events?fromDate=&toDate=&tournamentId=&status=` | Archive match list (up to 31 days per request) |
| `GET /event/{eventId}` | One match: teams, score, status, venue |
| `GET /event/{eventId}/innings` | Completed batting and bowling scorecards |
| `GET /event/{eventId}/overs` | Over-by-over totals and wickets |
| `GET /event/{eventId}/ball-by-ball` | Delivery-by-delivery record with commentary and tracking |
| `GET /event/{eventId}/h2h?format=ODI` | Head-to-head totals for one format |
| `GET /event/{eventId}/enrichments/h2h_events?status=finished&format=ODI` | The individual previous meetings |
| `GET /event/{eventId}/odds/compare?phase=prematch` | Best price per selection across 18 bookmakers |
| `GET /event/{eventId}/odds/compare?phase=live` | Current in-play prices |
| `GET /event/{eventId}/odds/history` | Timestamped price movements |
| `GET /event/{eventId}/odds` | Stored match odds and cricket-specific markets |
| `GET /extend/api/events/live` | Live board (filter with `tournamentId`) |
| `GET /extend/api/event/get/innings/{id}` | Live scorecard |
| `GET /extend/api/event/get/incidents/{id}` | Live delivery timeline |
| `GET /extend/api/event/get/lineups/{id}` | Live team sheets |
| `GET /extend/api/ws-token` | Token for Socket.IO streaming (MEGA) |

Guides: [Head-to-head and team records](https://sportsapi365.com/docs/rapid/cricket/head-to-head-team-records) · [Players and career stats](https://sportsapi365.com/docs/rapid/cricket/players-career-stats) · [Points tables](https://sportsapi365.com/docs/rapid/cricket/points-tables) · [Series and tournaments](https://sportsapi365.com/docs/rapid/cricket/series-tournaments)

---

## Live scores and WebSocket streaming

The live feed checks matches every 10 seconds while your application is connected. Where bet365 also covers a match, the scoreboard uses whichever feed is fresher; the `scoreFeed` field names the source.

**REST polling (all plans)**

```
GET /extend/api/events/live?tournamentId=77922875     # IPL matches in play
```

Send the last `ETag` as `If-None-Match`; an unchanged board returns `304 Not Modified`.

**Socket.IO streaming (MEGA)**

1. `GET /extend/api/ws-token` with your RapidAPI credentials.
2. Connect to the `/live` namespace with the returned token.
3. Emit `join-live-events-all` with `"cricket"` for the full board, or `join-event` with a match ID.
4. Listen for `live-events-all-update` or `event-update`; rejoin after a reconnect.

Guides: [Live scores and match detail](https://sportsapi365.com/docs/rapid/cricket/live-scores-ball-by-ball-odds) · [Socket.IO examples](https://sportsapi365.com/docs/rapid/cricket/socket-io)

---

## Scorecards, overs and ball-by-ball data

| You are building | Use |
|---|---|
| Live scorecard | `GET /extend/api/event/get/innings/{id}` |
| Live ball-by-ball feed | `GET /extend/api/event/get/incidents/{id}` |
| Final scorecard | `GET /event/{eventId}/innings` |
| Run-rate or chase chart | `GET /event/{eventId}/overs` |
| Ball tracker / pitch map | `GET /event/{eventId}/ball-by-ball` |

- Each delivery can carry over and ball number, batter, bowler, runs, extras, wicket type, commentary and pitch data (coordinates, zone, angle, length).
- `deliveryId` is the same in the live incidents feed and the archive, so a live entry can be matched to its final record.
- For over totals use `totalRuns` (includes extras). An over of `18.4` means 18 completed overs and 4 legal balls.
- Delivery records start in February 2022 (4,604 matches in the October 2026 snapshot). Earlier matches still have results, scorecards and over summaries.

Example: [ball-by-ball JSON](https://sportsapi365.com/docs/rapid/cricket/live-scores-ball-by-ball-odds/cricket-live-scores-ball-by-ball-odds-event-eventid-ball-by-ball) · [innings scorecard](https://sportsapi365.com/docs/rapid/cricket/live-scores-ball-by-ball-odds/cricket-live-scores-ball-by-ball-odds-event-eventid-innings)

---

## Odds from 18 bookmakers

bet365 · DraftKings · FanDuel · BetMGM US · BetRivers · Hard Rock Bet · Betfair Sportsbook · William Hill · Ladbrokes · Paddy Power · Unibet UK · Betway · Bovada · 1xBet · Melbet · Stake · BC.Game · Thunderpick

- The comparison matches the same market, period, selection and line across bookmakers; `best` names the top eligible price and every bookmaker offering it. Stale quotes are excluded.
- Pre-match prices can appear up to 72 hours before the start; the closed pre-match board keeps opening and closing prices once play begins.
- Price history follows moves, suspensions, reopenings and withdrawals by stable market and selection IDs (movement archive from 5 December 2026).
- Cricket-specific markets in the stored odds archive include match result, toss winner, most match sixes and whether a century will be scored, where offered (48,890 entries across 17 markets in October 2026).
- Comparison and history use cursor pagination – pass `nextCursor` back as `cursor`.

Guides: [Odds comparison and bookmaker IDs](https://sportsapi365.com/docs/rapid/cricket/odds-price-history/cricket-predictions-odds-event-eventid-odds-compare) · [Price history](https://sportsapi365.com/docs/rapid/cricket/odds-price-history/cricket-predictions-odds-event-eventid-odds-history)

---

## Head-to-head, players and competitions

- **Head-to-head by format** – `format` = Test, ODI, T20I, T20, T10, First-class or List A. `fromStoredMeetings` gives totals calculated from archived meetings.
- **Players and fantasy** – squads, profiles, batting and bowling styles, match histories and per-match performance. Player-season statistics cover IPL 2022–2026.
- **Series and tournaments** – fixtures, venues, seasons, group stages, knockouts and season leaders.
- **Points tables** – played, won, lost, tied, no result, points and net run rate where published.
- **Editorial context** – team form and streaks, team media and a highlights index.

---

## Competition coverage

The archive held **11,276 completed matches**, **374 seasons** and **327 teams** on 6 October 2026, from 2007 onwards.

| Competition | Country / region | Archive from | Tournament ID |
|---|---|---:|---:|
| Indian Premier League (IPL) | India | 2013 | 77922875 |
| Women's Premier League (WPL) | India | 2023 | 86467200 |
| ICC Cricket World Cup | World | 2011 | 33416122 |
| ICC T20 World Cup | World | 2007 | 24582052 |
| ICC Champions Trophy | World | 2009 | 72965451 |
| ICC World Test Championship | World | 2022 | 98763613 |
| Test Series | World | 2015 | 76719630 |
| One Day International | World | 2015 | 38794590 |
| T20 International | World | 2015 | 67096634 |
| Asia Cup | World | 2010 | 25392132 |
| Big Bash League | Australia | 2012 | 16791332 |
| Sheffield Shield | Australia | 2015 | 70052685 |
| One-Day Cup | Australia | 2014 | 73268558 |
| Pakistan Super League (PSL) | Pakistan | 2016 | 28691918 |
| President's Cup Grade-I | Pakistan | 2024 | 20514061 |
| SA20 League | South Africa | 2023 | 62404697 |
| CSA T20 Challenge | South Africa | 2014 | 60792487 |
| CSA One-Day Cup | South Africa | 2019 | 45215145 |
| Sunfoil Series | South Africa | 2018 | 74187615 |
| T20 Blast | United Kingdom | 2014 | 55833256 |
| Caribbean Premier League | West Indies | 2013 | 90819508 |
| Regional 4 Day Tournament | West Indies | 2022 | 34292582 |
| Bangladesh Premier League | Bangladesh | 2013 | 75140703 |
| Lanka Premier League | Sri Lanka | 2020 | 25544364 |
| Super Smash | New Zealand | 2016 | 43017579 |
| The Ford Trophy | New Zealand | 2018 | 79713263 |
| Major League Cricket | USA | 2023 | 99585448 |
| Abu Dhabi T10 League | World | 2021 | 81709720 |
| Ranji Trophy | India | 2022 | 29012052 |
| Tamil Nadu Premier League | India | 2018 | 14727490 |

Historical archives: Afghanistan Premier League, Global T20 Canada, Karnataka Premier League. The live board also covers matches outside the priority archive. Numeric match IDs are permanent; IDs starting with `x` are live-only and expire 24 hours after the match ends.

---

## Update schedule

| Data | Refreshed |
|---|---|
| Live scores and status | Every 10 seconds while a client is connected |
| Live innings, deliveries, lineups | On request, when a match is opened |
| Stored pre-match odds | Every 15 minutes for matches starting within 90 minutes |
| 18-bookmaker comparison | From up to 72 hours before the start, then live |
| Fixtures, start times, results | Hourly for recent days, today and tomorrow |
| Points tables, team-season data | Four times a day for competitions that just played |
| Competitions, seasons, brackets, leaders | Twice a day |
| Squads and profiles | Daily |

---

## Plans and pricing

| Plan | Price / month | Requests | Live delivery |
|---|---:|---|---|
| BASIC | Free | 50 / day | REST |
| PRO | $29 | 150,000 / month | REST |
| ULTRA | $59 | 1,200,000 / month | REST |
| MEGA | $99 | 3,800,000 / month | REST + WebSocket |

Scorecards, ball-by-ball data, live scores and the 18-bookmaker odds endpoints are available on every plan, including the free one. Larger or unlimited plans: [cricket pricing](https://sportsapi365.com/sports/cricket/pricing) · [contact SportsAPI365](https://sportsapi365.com/rapid/support).

---

## Use cases

- Live cricket score websites and mobile apps
- Fantasy cricket platforms and player research
- Ball trackers, pitch maps and wagon-wheel style graphics
- Run-chase and run-rate charts
- Odds comparison and sportsbook interfaces
- Cricket betting analytics and prediction models
- Media match centres, previews and series pages
- Historical cricket statistics databases

---

## FAQ

**Is there a free cricket API?**
Yes. The BASIC plan on RapidAPI is free with 50 requests per day and includes live scores, scorecards, ball-by-ball data and odds.

**Does it have ball-by-ball data?**
Yes – live through the incidents feed, and archived for completed matches from February 2022, with commentary and ball-tracking fields where supplied.

**Does it cover the IPL?**
Yes – IPL results from 2013 (tournament ID `77922875`), live scores, scorecards, odds and player season statistics for 2022–2026. The WPL is covered from 2023.

**Which formats are supported?**
Test, ODI, T20I, T20, T10, First-class and List A.

**Can I get live scores without polling?**
Yes. The MEGA plan includes WebSocket streaming via Socket.IO. On other plans, poll the live board with `ETag`/`If-None-Match`.

**Can I use it without RapidAPI?**
Yes – see the [getting-started guide](https://sportsapi365.com/docs/rapid/cricket/guides/getting-started) and [SportsAPI365 pricing](https://sportsapi365.com/sports/cricket/pricing).

---

## Related sports APIs

The same provider publishes APIs for 8 sports through [SportsAPI365](https://sportsapi365.com/):

- ⚽ [Soccer API](https://github.com/soccer-api/soccer-api) – live scores, xG, shot maps and odds · [soccer-api.com](https://soccer-api.com/)
- 🎾 [Tennis API](https://github.com/Tennis-API/tennis-api) – ATP, WTA, Challenger and ITF data since 1930 · [tennis-api.com](https://tennis-api.com)
- 🏀 Basketball · 🏒 Ice hockey · ⚾ Baseball · 🏈 NFL · 🏓 Table tennis – [sportsapi365.com](https://sportsapi365.com/)

---

## Links

| | |
|---|---|
| RapidAPI | https://rapidapi.com/jjrm365-kIFr3Nx_odV/api/cricket-api-data-live-scores-stats-odds-predictions |
| Website | https://cricket-api.net/ |
| SportsAPI365 Cricket API | https://sportsapi365.com/sports/cricket |
| Documentation | https://sportsapi365.com/docs/rapid/cricket |

---

## Support

- Email: [support@sportsapi365.com](mailto:support@sportsapi365.com)
- Support and custom plans: [sportsapi365.com/rapid/support](https://sportsapi365.com/rapid/support)
- WhatsApp: [chat with the team](https://wa.me/34611325048?text=RapidAPI%20Cricket%20API%20enquiry)

Tell the team which competitions you need, your expected monthly volume and your busiest period.

---

<sub>Keywords: cricket API, live cricket score API, cricket data API, ball-by-ball API, cricket scorecard API, IPL API, cricket odds API, T20 API, ODI API, Test cricket API, fantasy cricket API, cricket statistics API, REST cricket API, cricket JSON.</sub>
