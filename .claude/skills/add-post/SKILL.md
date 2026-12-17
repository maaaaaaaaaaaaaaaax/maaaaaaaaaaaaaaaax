---
name: add-post
description: Add, edit or remove a blog post on this portfolio site. Use when the user wants to publish a new post, turn text, images or videos into a post, change an existing post, or delete one (including the example post).
---

# Add a post

Posts are plain TSX modules. There is no Markdown, CMS or content library, and none should be added.

## Files

- `src/posts/<slug>.tsx`: the post.
- `src/posts/index.ts`: imports every post into the `posts` array (sorted newest first automatically).
- `public/posts/<slug>/`: the post's images and videos, served as `/posts/<slug>/<file>`.
- `src/posts/about.tsx`: the About text in the sidebar. It is not a post.

## Steps

1. **Collect the content.** You need a title, a date (`YYYY-MM-DD`, default today), the body text, and any media files. Ask only for what is missing.
2. **Write the preview.** One sentence of about 70 characters (two lines at most in the sidebar, which clips anything longer). It is also the page's meta description. Derive it from the body unless the user gives one.
3. **Choose the slug.** Lowercase kebab-case from the title, e.g. `garments-digital`. It must be unique among the files in `src/posts/`. The filename, the `slug` field and the media folder all use the same slug.
4. **Copy the media** into `public/posts/<slug>/` with short lowercase names (`cover.png`, `demo.mp4`).
   - Images: png, jpg or webp.
   - Video: mp4 with H.264. Convert `.mov` or other formats if ffmpeg is available: `ffmpeg -i in.mov -c:v libx264 -pix_fmt yuv420p -movflags +faststart -an out.mp4` (drop `-an` to keep sound).
   - Tell the user about any file over about 10 MB and offer to compress it.
5. **Write `src/posts/<slug>.tsx`** following the template below.
6. **Register it** in `src/posts/index.ts`: add `import <camelCaseSlug> from "./<slug>";` and put it in the array passed to `posts`.
7. **Verify:** run `npm run build && npm run lint`. The build output must list `/posts/<slug>`.

## Template

```tsx
import GreenLink from "@/components/GreenLink";
import type { Post } from ".";

export default {
  slug: "garments-digital",
  title: "Garments Digital",
  date: "2023-11-21",
  preview: "Turning prints into animated 3D T-shirt mockups, right in the browser.",
  body: (
    <>
      <p>
        Text with <strong>bold</strong>, <em>italic</em> and a{" "}
        <GreenLink href="https://garments.digital/">link</GreenLink>.
      </p>
      <img src="/posts/garments-digital/cover.png" alt="Describe the image" />
      <video src="/posts/garments-digital/demo.mp4" controls playsInline />
    </>
  ),
} satisfies Post;
```

## Rules

- Wrap every paragraph in `<p>`. Use only `<p>`, `<strong>`, `<em>`, `<GreenLink>`, `<img>` and `<video>`. Styling comes from `.post-body` in `src/app/globals.css`, so don't add classes.
- Escape JSX characters in text: `{"{"}`, `&lt;`, `&gt;`, `&amp;`. Use `{" "}` before an element at the start of a new line.
- Every `<img>` needs a meaningful `alt`.
- A looping, silent video works like a GIF: `controls autoPlay muted loop playsInline`. Otherwise use `controls playsInline`.
- The title is shown very large. A single word longer than about 12 characters breaks mid-word on phones, so prefer titles with spaces between words (e.g. "Garments Digital", not "Garments.Digital").
- No code comments.
- If only one post is left, the array still needs to be an array: `[onlyPost]`.

## Removing a post

Delete `src/posts/<slug>.tsx` and `public/posts/<slug>/`, then remove its import and array entry from `src/posts/index.ts`. If no posts remain, use `export const posts: Post[] = [];`. Run the build to confirm.
