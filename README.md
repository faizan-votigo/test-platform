# CampaignOS — JSON-Driven Campaign Management Platform

CampaignOS is a React-based, JSON-driven digital campaign management platform that lets teams create, configure, preview, and manage complete campaign experiences from a single structured JSON configuration.

## Key Features

### 1. JSON-Driven Configuration & Live Sync
- **Template or JSON Creation**: Launch new campaigns from starter templates or by pasting/uploading a campaign JSON object with schema validation.
- **Bidirectional JSON Config Editor**: Edit campaign JSON directly in the admin workspace with syntax and schema validation, auto-formatting, copy/download/import actions, and live synchronization with visual editors and public pages.
- **Browser Persistence**: Campaigns, configuration changes, and form submissions persist in `localStorage`, with a one-click **Reset Demo Data** option to restore the three pre-seeded campaigns (*Horizon AI Summit 2026*, *Global Creator Awards*, and *EcoPulse Product Drop*).

### 2. Three Automated Public Experiences
Every campaign automatically renders tailored public views:
- **Landing Page**: Custom branding, hero imagery, optional YouTube or `<video>` embeds, feature highlights, and call-to-action (CTA) buttons.
- **Form Page**: Dynamically built from `form.fields` with support for `text`, `email`, `number`, `date`, `textarea`, `select`, `radio`, `checkbox`, and (on Beta campaigns) `file` uploads, complete with required checks, length/numeric bounds, and regex validation.
- **Confirmation Page**: Displays a customizable confirmation message, a summary of submitted responses (including uploaded media previews), external CTA links, and share actions.

### 3. Campaign Types: Alpha vs. Beta
- **Alpha (Standard)**: Text-based submissions only; file upload fields are disallowed and stripped if switching from Beta to Alpha.
- **Beta (Media-Enabled)**: Supports text inputs alongside drag-and-drop or file-picker media uploads (images, videos, and documents) with size limits and accepted MIME/extension rules.

### 4. Three Lifecycle Phases & Simulator
Campaigns automatically evaluate their current phase from `lifecycle.launchDate` and `lifecycle.endDate`:
- **Pre-launch**: Coming-soon teaser page with a live countdown timer and scheduled open date.
- **Launch**: Active campaign experience with Landing, Form, and Confirmation views.
- **End**: Campaign-closed state with archive messaging and CTA.

The public view includes a collapsible **Preview & Simulator Bar** so you can force `pre-launch`, `launch`, or `end` phases and switch between public pages while testing.

### 5. Dedicated Campaign Admin Workspace
Each campaign includes a six-section admin area:
1. **Overview & Lifecycle**: Edit campaign name, slug, Alpha/Beta type, and launch/end timestamps.
2. **Branding & Pages**: Customize primary, secondary, accent, and background colors, logo URL, landing highlights, and copy for Pre-launch, Confirmation, and End states.
3. **Form Builder**: Add, reorder, remove, and configure form fields and validation rules.
4. **JSON Config Editor**: Inspect, validate, format, import, export, and apply raw JSON configurations.
5. **Submissions & Media**: Search submissions, inspect full entries in a slide-over drawer, preview/download uploaded media files, and export data as **CSV** or **JSON**.
6. **SEO & Social**: Configure page `<title>`, meta description, keywords, robots directive, canonical URL, Open Graph metadata, and Twitter card settings with live Google SERP and social share card previews.

## Running Locally

Requires **Node.js 18+**.

```bash
npm create vite@latest campaign-platform -- --template react
cd campaign-platform
npm install
npm install lucide-react tailwindcss @tailwindcss/vite
```

1. Configure `vite.config.js` with `@tailwindcss/vite` (and `base: './'` if deploying to a subpath such as GitHub Pages).
2. Add `@import "tailwindcss";` to `src/index.css`.
3. Place the platform component in `src/` (for example `src/CampaignPlatform.jsx` or `src/App.jsx`) and mount it to `#root`.
4. Start the dev server:

```bash
npm run dev
```

## Deploying to GitHub Pages

You can deploy as a static site via GitHub Actions by building the Vite app (`npm run build`) and uploading `./dist` with `actions/upload-pages-artifact` and `actions/deploy-pages`, then setting **Settings -> Pages -> Source** to **GitHub Actions**. Because storage uses browser `localStorage`, submissions and edits stay local to each visitor's browser unless backed by an external API or database.
