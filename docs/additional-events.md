# Speaking events to add to the website, 2025 to 2027

Heather confirmed these events. Her public Sessionize profile lists events from 2017 up to Øredev in November 2025, and it is missing several of the events below, so do not assume it is complete. Last updated on 31 December 2026.

## Confirmed speaking events

| Event | Dates | Place | Talks or role |
|---|---|---|---|
| DEVintersection 2025 | 7 to 9 October 2025 | Orlando, Florida, USA | Imposter Syndrome: Overcoming Self-Doubt in Success |
| #HelloStavanger 2025 | October 2025 | Stavanger, Norway | AI Agents Need Permission Slips |
| Øredev 2025 | November 2025 | Malmö, Sweden | Back to the Future of Time Series Data |
| Distributed SQL Summit 2025 | 10 November 2025 | Atlanta, Georgia, USA | Host and MC. There is no talk title. |
| NDC London 2026 | 26 to 30 January 2026 | London, UK | AI Agents Need Permission Slips |
| KC Postgres and DevOps KC meetup | 23 February 2026 | Kansas City, Missouri, USA | Streamlining Database and Developer Work |
| O'Reilly Software Development Superstream: AI-Assisted Software Delivery | 16 April 2026 | Online | AI Agents Need Permission Slips |
| NDC Sydney 2026 | Week of 20 April 2026 | Sydney, Australia | AI Agents Need Permission Slips; Distributed Databases: What Could Possibly Go Wrong? |
| CommunityDays KC 2026 | 28 to 29 May 2026 | Kansas City, Missouri, USA | Building AI Feedback Loops in .NET with MCP |
| MCP Dev Summit Mumbai 2026 | 14 to 15 June 2026 | Mumbai, India | What a Database Team Discovers Building an MCP Server (with Sfurti Sarah) |
| AI Engineer World's Fair 2026 | 29 June to 2 July 2026 | San Francisco, California, USA | Agent Memory Is a Solved Problem. Agent Learning Is Not. (with Karthik Ranganathan) |
| MLOps Community: Memory for LLMs, Silicon Valley meetup | August 2026 | Silicon Valley, California, USA | The talk title is not known. List the event without one. |
| Postgres Summit US 2026 | 30 September to 2 October 2026 | New York, USA | Agent Memory Is Three Postgres Extensions in a Trench Coat |
| Momentum 2026 | 15 October 2026 | Cincinnati, Ohio, USA | Imposter Syndrome: Overcoming Self-Doubt in Success |

Heather confirmed these four later, on 1 January 2027:

| Event | Dates | Place | Talk |
|---|---|---|---|
| NDC Porto 2023 | October 2023 | Porto, Portugal | Imposter Syndrome: Overcoming Self-Doubt in Success |
| DDD Perth 2023 | 7 October 2023 | Perth, Australia | The Visible Developer: Why You Shouldn't Blend In |
| Copenhagen Developers Festival 2024 (CPH DevFest) | August 2024 | Copenhagen, Denmark | Mobile App Architecture: How to Conquer the Giant! |
| QCon San Francisco 2026 | November 2026 | San Francisco, California, USA | Your Agents Have Amnesia: Lessons from Building a Memory Layer for Multi-Agent Systems |

## Upcoming, already accepted

| Event | Talk |
|---|---|
| NDC London 2027 | What a Database Team Discovers Building an MCP Server |
| IglooConf 2027 | Your Agents Have Amnesia: Lessons from Building a Memory Layer for Multi-Agent Systems |

## Notes for whoever adds these to the site

- Add the events to `data/appearances.json` in the same shape as the existing entries: a year group, then for each event a `name`, a `details` list with the place and the date, and a `talks` list.
- Mark each entry with its source (`sessionize` or `manual`), so that a later automatic refresh from Sessionize does not remove the manual ones.
- Add only events that are in this file or on her public Sessionize profile. Do not add events from LinkedIn or from a web search. Ask Heather about anything else.
- Two events are still open and are not in the table: Distributed SQL Summit Mumbai 2026 and a private company developer day in May 2026. Ask Heather before you add either one.
- Source pages for the public details:
  - Postgres Summit US 2026: https://www.postgresql.org/about/event/postgres-summit-us-2026-2598/
  - AI Engineer World's Fair 2026 sessions: https://ai.engineer/worldsfair/2026/sessions.json
  - MLOps Community meetup video: https://home.mlops.community/home/videos/memory-for-llms-silicon-valley-august-2026-meetup
