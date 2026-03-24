# .NETGuru

Interactive .NET interview preparation: dashboard of topics, deep explanations, C# code samples (syntax highlighted), interview Q&A with **Interview Mode** (hide answers), **Quick Revision** (collapse long sections), bookmarks, search, filters, and a desktop topic sidebar.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** (dark-first UI, glass + glow)
- **Framer Motion** (dashboard + section motion)
- **react-syntax-highlighter** (C# samples)
- **lucide-react** (icons)

## Prerequisites

- Node.js **18.18+** or **20+** (LTS recommended)
- npm, pnpm, or yarn

## Local setup

```bash
cd dotnetguru
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Development server       |
| `npm run build`| Production build         |
| `npm run start`| Run production server    |
| `npm run lint` | ESLint                   |

## Project structure

```
src/
  app/                 # Routes (home, topic/[slug], not-found)
  components/
    dashboard/         # SearchBar, FilterBar, TopicCard, TopicGrid
    layout/            # Header, Sidebar, Footer, DesktopNav
    topic/             # Topic detail sections + InterviewQA
    ui/                # Button, Badge, CodeBlock, GlowCard
  data/
    topics.ts          # All topic content (extend here)
  hooks/               # useBookmarks, useSearch, useTheme
  types/               # Topic, Category, etc.
```

Add or edit topics in `src/data/topics.ts` (typed with `Topic` in `src/types/index.ts`).

## Features (quick reference)

- **Dashboard**: animated topic cards, hover glow/scale, click → `/topic/[slug]`
- **Search & filters**: category, difficulty, bookmarks-only
- **Bookmarks**: stored in `localStorage` under `dotnetguru_bookmarks`
- **Deep link**: `/?filter=bookmarks` opens bookmark filter (used by header link)
- **Interview Mode** (topic page): Q&A answers hidden until **Reveal Answer**
- **Quick Revision** (topic page): collapses deep/code/mistakes/interview/related sections
- **Theme toggle**: persists `theme` in `localStorage` (`dark` / `light`)
- **Desktop sidebar** (xl+): sticky topic list on the home dashboard

## Deploy on Vercel (free tier)

1. Push this folder to **GitHub** (or GitLab / Bitbucket).
2. Go to [vercel.com](https://vercel.com) and sign in.
3. **Add New Project** → import the repository.
4. Vercel detects **Next.js** automatically.
5. Set **Root Directory** to `dotnetguru` if the repo root is the parent folder (`DotNetGuru`).
6. **Framework Preset**: Next.js (default).
7. **Build Command**: `npm run build` (default).
8. **Output**: handled by Next.js (no static export required).
9. Click **Deploy**.

Environment variables are optional for this app; add any later under **Project → Settings → Environment Variables**.

### Custom domain

After deploy: **Project → Settings → Domains** → add your domain and follow DNS instructions.

## License

Private / personal use unless you specify otherwise.
