# Castle PSL data sources

Last reconciled: 18 July 2026 (CAT)

- Standings: TNT Sports 2026 Castle Lager Premier Soccer League table after 22 matches, cross-checked against SofaScore's Zimbabwe Premier Soccer League tournament page.
- Fixtures and venues: Zim Football Data matchday 23 feed, updated 13 July 2026 and retrieved 17 July 2026.
- League and club identity: Zimbabwe Premier Soccer League official club directory.
- Club badges: verified club/competition artwork cached inside the app. Teams without a verified badge use an empty neutral crest circle rather than invented initials.
- Dynamos squad: Dynamos FC official fan portal 2026 squad, checked against the PSL club register.
- Scottland squad: Scottland FC official first-team page.
- Goal scorers: Zim Football Data's complete Matchday 22 scorer table, cached locally on 18 July 2026. It contains 168 recorded scorers and identifies Washington Navaya as the current leader with 12 goals.
- Reported matchday line-ups: ZimSports Connect WhatsApp channel posts supplied on 18 July 2026. These are stored with their original match/report context and displayed as **reported**, not PSL-confirmed, unless the report teams match the open fixture exactly. Player positions and shirt numbers remain blank when the source did not supply them.

SofaScore is a match-data cross-check, not an undocumented production API. Do not publish inferred goals, assists, clean sheets, injuries, or transfers as facts. Records without a reliable dated source should display as awaiting verification or remain hidden.

Sofascore confirms that the Zimbabwe PSL coverage can include automatically updated scores, scorers, assists, cards, substitutions and match statistics. However, Sofascore's official API availability notice says it cannot share sports-data endpoints because of agreements with its providers. The app therefore does not scrape or depend on Sofascore's undocumented internal endpoints. A licensed or PSL-operated feed can be connected through `EXPO_PUBLIC_MATCH_FEED_URL`; SofaScore remains a cross-check and potential widget/partnership route.
