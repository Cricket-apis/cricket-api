"""Cricket API – print a match's innings scorecard and over-by-over totals.

Usage:  pip install requests
        RAPIDAPI_KEY=your_key python examples/python/scorecard.py EVENT_ID
Docs:   https://sportsapi365.com/docs/rapid/cricket/live-scores-ball-by-ball-odds
"""
import json
import os
import sys

import requests

HOST = "cricket-api-data-live-scores-stats-odds-predictions.p.rapidapi.com"
BASE = f"https://{HOST}/msdata/v1/cricket"
HEADERS = {"X-RapidAPI-Key": os.environ["RAPIDAPI_KEY"], "X-RapidAPI-Host": HOST}


def get(path, **params):
    r = requests.get(f"{BASE}{path}", params=params, headers=HEADERS, timeout=30)
    r.raise_for_status()
    return r.json()


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: scorecard.py EVENT_ID")
    event_id = sys.argv[1]
    print("== Innings scorecard")
    print(json.dumps(get(f"/event/{event_id}/innings"), indent=2))
    print("== Overs (totalRuns includes extras)")
    print(json.dumps(get(f"/event/{event_id}/overs"), indent=2))
