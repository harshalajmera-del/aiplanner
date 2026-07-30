# Aria AI Travel Planner

Aria is a production-oriented hybrid conversational + interactive AI travel companion for a travel company offering AI trip planning, flight booking, hotel booking, activities, and checkout.

## Product principles

- **Not a chatbot:** the core experience is a consultant-style workspace with conversation, chips, itinerary cards, maps, hotels, flights, and activities.
- **Progressive collection:** Aria captures destination, origin, dates/flexible month, duration, travelers, and budget before drafting.
- **No initial clutter:** before interaction, the screen shows only Aria's greeting.
- **Destination intelligence:** broad destinations such as Portugal or Europe are narrowed before itinerary generation.
- **Booking gated by approval:** flights, hotels, activities, and checkout appear only after the traveler accepts the draft.
- **Partial regeneration:** changes such as budget can update the affected module instead of rebuilding the full trip.

## Stack

- Next.js App Router
- React + TypeScript
- TailwindCSS
- Framer Motion
- React Query-ready architecture
- Component-driven feature modules
- Mock MCP-style tool surface
- Playwright E2E tests
- Static/unit smoke checks

## Project structure

```text
src/app                 Next.js app shell and global styles
src/components          Reusable UI, weather, conversation, booking, itinerary, map components
src/features            Domain modules for conversation, memory, destinations, itinerary, flights, hotels, activities, weather, MCP
src/mcp                 Independently callable MCP-style tool registry
docs/prompts            Sample AI prompts for Aria
tests                   Static, unit, and Playwright E2E checks
```

## Development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Tests

```bash
npm run test:unit
npm run test:static
npx playwright install chromium
npm run test:browser
npm test
```

## MCP tools exposed

`suggest_destinations`, `plan_itinerary`, `regenerate_day`, `search_flights`, `search_hotels`, `search_activities`, `weather_lookup`, `destination_information`, `hotel_recommendations`, `restaurant_recommendations`, `route_planner`, `packing_assistant`, `budget_optimizer`, `visa_information`, `currency_converter`, `local_transport`, and `travel_alerts`.
