# Setup

## Run locally on macOS

1. Install Node.js 20.9 or newer, either with Homebrew or nvm:

   ```bash
   brew install node
   ```

   ```bash
   nvm install --lts
   ```

2. Get the code and switch to the `revamp` branch:

   ```bash
   git clone git@github.com:maaaaaaaaaaaaaaaax/maaaaaaaaaaaaaaaax.git
   cd maaaaaaaaaaaaaaaax
   git switch revamp
   ```

3. Install and start the dev server, then open http://localhost:3000:

   ```bash
   npm install
   npm run dev
   ```

## Check before deploying

```bash
npm run build
npm run lint
npm run start
```

`npm run start` serves the production build on http://localhost:3000.

## Adding a post

In Claude Code, run `/add-post` with the text and media. To do it by hand:

1. Copy `src/posts/garments-digital.tsx` to `src/posts/<slug>.tsx` and set `slug`, `title`, `date` (YYYY-MM-DD), `preview` (one short sentence, two lines max in the sidebar) and `body`.
2. Import it in `src/posts/index.ts` and add it to the `posts` array.
3. Put images and videos in `public/posts/<slug>/` and reference them as `/posts/<slug>/file.png`.

The body is JSX: `<p>`, `<strong>`, `<em>`, `<GreenLink href="…">`, `<img>` and `<video>`.
The about text lives in `src/posts/about.tsx`.
