# Matchday data system

Reviewed 18 July 2026.

## What the Premier League does

- The Premier League publishes starting XIs and formations on its app and website from about **75 minutes before kick-off**. Team-news notifications are available to followers. Source: [Premier League — Be first for team news](https://www.premierleague.com/en/news/4081650).
- Matchday Live carries team news, goals and red-card alerts, live text commentary, match statistics, reports and post-match analysis. Source: [Premier League — myPremierLeague](https://www.premierleague.com/en/news/4374289/mypremierleague-promotional-article).
- A Match Centre record contains line-ups, goalscorers, assists, substitutions and other key statistics. Source: [Premier League — Match Centre coverage](https://www.premierleague.com/en/news/3604126).
- Official performance data is collected by Opta/Stats Perform. A three-person team covers each match: two live analysts and a quality-control analyst who can review video frame by frame. The data receives a further post-match accuracy check. Source: [Premier League — Stats explained](https://www.premierleague.com/en/stats/clarification).
- Opta distributes structured real-time feeds for scores, events, player data, standings and play-by-play. Source: [Stats Perform — Opta data feeds](https://www.statsperform.com/products/opta-data-feeds/).

The private club/league submission interface is not publicly documented. The safe inference is that official team-sheet data enters a league or provider workflow, is validated against registered players, and is then distributed to the app, clubs and rights-holders. We should copy the **workflow qualities**, not claim access to their private system.

## Castle PSL workflow

```text
Club submitter
   ↓
Starting XI + substitutes + captain + formation
   ↓
Automatic validation
registered player / duplicate / 11 starters / deadline
   ↓
PSL or trusted editor approval
   ↓
Published match version
   ↓
App line-up, notification and player links
```

## Live-feed adapter

The Expo app polls `GET {EXPO_PUBLIC_MATCH_FEED_URL}/matches/live` every 15 seconds. With no configured feed, Latest shows an honest no-live state and upcoming fixtures. It never generates a score locally.

Each live record can contain `status`, `minute`, home/away scores, events and match statistics. The same record powers the Latest live rail and the open Match Centre, avoiding different scores on different screens.

Sofascore is not connected as an undocumented API. Its official help centre states that sports-data API endpoints cannot be shared because of provider agreements. A media partnership/widget may be discussed with Sofascore, but a native product feed needs explicit permission or another licensed supplier.

### Line-up states

1. `draft` — visible only to the submitting club/editor.
2. `reported` — received from a named media source; shown with amber provenance.
3. `confirmed` — approved for that exact fixture; shown in green.
4. `superseded` — replaced by a late change but retained in version history.
5. `corrected` — changed after publication with editor, timestamp and reason.

The app currently imports the supplied ZimSports Connect reports as `reported`. A report for another opponent can help populate player discovery, but the UI explicitly says it is not confirmed for the open fixture.

## Required line-up record

```json
{
  "matchId": "psl-2026-m23-mwos-agama",
  "teamId": "mwos",
  "status": "reported",
  "formation": null,
  "captainPlayerId": null,
  "starting": [
    { "playerId": null, "displayName": "Tedious Baye", "shirtNumber": null }
  ],
  "substitutes": [],
  "source": { "name": "ZimSports Connect", "url": "https://…" },
  "submittedAt": "2026-07-18T10:55:00+02:00",
  "approvedAt": null,
  "version": 1
}
```

Names received without a player ID must go through an identity-matching queue. Do not silently merge similarly named players.

## Timeline event model

Every event is append-only and versioned:

```json
{
  "eventId": "evt_01",
  "matchId": "psl-2026-m23-mwos-agama",
  "type": "goal",
  "period": "second_half",
  "minute": 67,
  "addedTime": 1,
  "teamId": "mwos",
  "playerId": "player_123",
  "assistPlayerId": "player_456",
  "score": { "home": 2, "away": 1 },
  "status": "confirmed",
  "source": "venue_operator",
  "createdAt": "2026-07-18T16:24:10+02:00",
  "supersedesEventId": null
}
```

Supported types: team news, delayed kick-off, kick-off, goal, own goal, penalty, missed penalty, yellow card, second yellow, red card, substitution, injury, VAR review, VAR decision, half-time, second-half start, full-time, abandonment and correction.

## Dispute protection

- Keep every submission and edit as an immutable version.
- Record submitter, approver, device time and server time.
- Require evidence for community matches: continuous video or two-team confirmation.
- Never delete a corrected event; supersede it.
- Display a visible source and verification state in the app.
- Push score/ranking changes only after confirmation rules pass.
