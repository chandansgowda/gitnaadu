# GitNaadu

A fully **client-side Git simulator and learning playground**. It runs an
in-browser Git engine (no backend, no real `git`) so you can experiment with
commits, branches, merges, diffs, remotes, and guided challenges — all from a
simulated terminal with a live commit-graph visualizer.

Everything runs in the browser: the "filesystem", the Git object model, and the
command parser all live in `src/lib/`.

## Certificate

Complete all the guided challenges and GitNaadu issues a free certificate of
completion from Engineering in Kannada. Learners enter their name, email, phone
and college or company (sent to a Google Form), then download the certificate
as PDF or PNG or share it on LinkedIn, X and WhatsApp with a ready-made post. Each
certificate carries a QR code that opens a public page showing it
(`/?cert=<code>`). See `src/lib/certificateForm.js` to point it at a different
form, and `public/privacy.html` for the privacy policy.

## Tech stack

- **React 18** (with React Fast Refresh in dev)
- **Webpack 5** + Babel — bundling and dev server
- **Tailwind CSS 3** + [`tailwindcss-animate`] — styling (shadcn/ui-style tokens)
- **Radix UI**, **lucide-react**, **framer-motion**, **sonner** — UI primitives

## Keyboard shortcuts to navigate
- **↑   ↓** - Navigate History
- **Tab** - Path Completion
- **Ctrl + `** - Focus Terminal
- **Ctrl + L** - Clear Terminal
- **Ctrl + S** - Save File
- **Alt + C** - Open Guided Challenges
- **Alt + 1,2,3,4,5** - Switch between Git Files Edior Diff Remote tabs
- **Backspace** - Back to Challenges List from active challenge view
- **Esc** - Close Welcome Overlay

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:3000
npm run build    # produce a production bundle in dist/
npm test         # run the engine unit tests (Jest)
```

`npm start` is an alias for `npm run dev`.

## Project layout

```
src/
  index.js          # React entry point
  index.css         # Tailwind directives + custom global styles
  App.js            # top-level layout, wires panels + hooks together
  components/       # UI panels (Terminal, GitTree, Editor, DiffView, ...)
    ui/             # shadcn/ui-style primitives (button, dialog, tabs, ...)
  hooks/            # useGitNaadu (state), useChallenges, useSound
  lib/              # the simulator core
    gitEngine.js    #   in-memory Git object model + operations
    merge3.js       #   three-way merge + conflict markers
    graphLayout.js  #   commit-graph lanes for the Git Tree panel
    commands.js     #   parses/executes terminal commands
    filesystem.js   #   virtual filesystem
    objects.js      #   safe own-property lookups for name-keyed maps
    diff.js         #   diffing
    __tests__/      #   Jest tests for the simulator core
    challenges.js   #   guided lessons/challenges
    initialState.js #   starting repo state
public/
  index.html        # HTML template (webpack injects the bundle)
```

The `@/` import alias maps to `src/` (configured in `webpack.config.js` and
`jsconfig.json`).
