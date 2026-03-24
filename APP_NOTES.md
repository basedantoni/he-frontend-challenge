# Habitat App - Setup Notes

## Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io) (used for package management)
- The backend API running on port 8000 (see `../api/API_NOTES.md`)

## Getting Started

Install dependencies:

```bash
pnpm install
```

Start the dev server:

```bash
pnpm dev
```

The app will be available at **http://localhost:5173**.

> The API must be running before the app will display any data. See `../api/API_NOTES.md` for backend setup.

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `pnpm dev`        | Start the Vite dev server with HMR   |
| `pnpm build`      | Type-check and build for production  |
| `pnpm preview`    | Preview the production build locally |
| `pnpm test`       | Run tests once                       |
| `pnpm test:watch` | Run tests in watch mode              |
| `pnpm lint`       | Run ESLint                           |

## Tech Stack

- **React 19** with TypeScript
- **TanStack Router** — file-based routing (`src/routes/`)
- **TanStack Query** — data fetching and caching
- **TanStack Form** — form state management with validation
- **Recharts** — power history/forecast charts
- **shadcn/ui** + **Tailwind CSS v4** — UI components and styling
- **Sonner** — toast notifications
- **Vite** — build tool

## Project Structure

```
src/
├── components/         # Shared UI components
│   ├── form/           # Reusable form field wrappers (TextField, NumberField, etc.)
│   └── ui/             # shadcn/ui primitives
├── lib/
│   ├── api.ts          # API client (base URL: http://localhost:8000)
│   ├── api.types.ts    # TypeScript types for all API responses
│   ├── queries.ts      # TanStack Query query options
│   ├── mutations.ts    # TanStack Query mutation hooks
│   └── form.ts         # useAppForm hook with registered field components
└── routes/             # File-based routes (auto-generated route tree)
    ├── index.tsx        # Asset list
    └── assets/
        ├── $assetId.tsx           # Asset detail + power chart
        └── $assetId_.configure.tsx # Asset configuration form
```

## What Would I Improve Given More Time

- Implement WebSockets: Tanstack Query the data fetching library I chose doesn't have any built in websocket integrations, but I could've used the browser's native WebSocket API and use React's `useEffect` for subscribing to events for the telemetry data
- The consumption vs. generation for the power viz could be more visually descriptive for what is actually being displayed in the chart. The y axis is the only indication on the left of the chart, but some secondary description would be helpful. Maybe a shaded area denoting above or below the reference line of 0 on the y axis
- I'd also make the messaging on the asset config forms read to say update instead of create for everything

## Assumptions/Decisions

- Originally thought the assets table would be rather large hence the decision I made to make it a table with the thoughts of adding filters and sorting functionality
- I assumed the efficiency of metrics weren't included in the response and would need to be calculated on the frontend

## My Notes Kept During Challenge

### Requirements

#### Asset List View

Asset list view would be easily digestible in as a table with status indicators which can be simple badge with success or destructive color for quick indication

#### Telemetry Display

A selected asset could display a log window including timestamps and description messaging depending on data while metrics can be shown above or below the log window with badges or simply icons + tooltips for clarity of data

#### Power Consumption Viz

Differentiate the historical vs. forecast data with a one being a tertiary color or faded color of the other. A line chart should suffice for this. Efficiency metrics should just be the sum of the consumption and generation. This could be indicated with success vs destructive to display the positive and negatives

#### Asset Config Form

Handle server-side validation with destructive indicators around incorrect input fields and form submission feedback with toast notifications. Client side matching can be handled with form library for a quick implementation of form state and validation (Tanstack Form or React Hook Form)

### Wireframe

![Wireframe](app/src/assets/he-fe-challenge-wireframe.png)

### Data Ingest

Feed API response schemas to Claude for type generation

## Development

### Stream of Thought

Before getting too far into the UI portion I'm going to focus on the API client layer and get the basic queries right. I'll stick with the simple `fetch` HTTP client in a wrapper for reusability

Next is to integrate the http calls with tanstack query for easy state management, cache invalidation, and integrates well with the router so that loading indication is shown instead of blank screens

Now, I'll go ahead and get the first view going with the table of the assets list and then fetch telemetry data whenever an asset is clicked to be shown under the table. Added some detail on selected asset in table for additional visual indication of currently selected asset.

I'd like to display the telemetry in a log panel, before I take a swing at the websockets I'll just append each new polled fetch to the `/telemetry` endpoint to an array to show in the list.

Seems like a good time to write test for some of this logic living in the components built so far.

Now, I'll get started with the power data viz, I'd like this to be accessible as a clickable icon in the asset list table. This will route to a new page with the line chart. Scratch that I've realized an area chart would be more visually helpful for showing historic vs forecasted data. After looking over the requirements and taking a look at the data viz library I'm using going to use something the call a composed chart so I can combine line and area charts into one.

Now, I'll utilize the tanstack form library to do some basic CRUD on the asset configurations. I think I'll make it a modal/dialog that pops up when clicking another button on the assets table
