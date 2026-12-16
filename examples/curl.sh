#!/usr/bin/env bash
# Cricket API – cURL examples (https://cricket-api.net)
# Usage: RAPIDAPI_KEY=your_key ./examples/curl.sh
set -euo pipefail

HOST="cricket-api-data-live-scores-stats-odds-predictions.p.rapidapi.com"
BASE="https://${HOST}/msdata/v1/cricket"

call() {
  curl -sS --get "${BASE}$1" \
    --header "X-RapidAPI-Key: ${RAPIDAPI_KEY:?Set RAPIDAPI_KEY}" \
    --header "X-RapidAPI-Host: ${HOST}" "${@:2}"
  echo
}

# Today's fixtures (UTC)
call /fixtures/today --data-urlencode "page=1" --data-urlencode "limit=10"

# IPL matches currently in play
call /extend/api/events/live --data-urlencode "tournamentId=77922875"

# IPL results for May 2025
call /events --data-urlencode "fromDate=2025-05-01" --data-urlencode "toDate=2025-05-31" \
  --data-urlencode "tournamentId=77922875" --data-urlencode "status=finished" --data-urlencode "limit=25"

# Documented ball-by-ball example
call /event/80706893/ball-by-ball --data-urlencode "page=1" --data-urlencode "limit=10"

# With a match ID from the calls above:
# call /event/EVENT_ID/innings
# call /event/EVENT_ID/overs
# call /event/EVENT_ID/h2h --data-urlencode "format=ODI"
# call /event/EVENT_ID/odds/compare --data-urlencode "phase=prematch"
