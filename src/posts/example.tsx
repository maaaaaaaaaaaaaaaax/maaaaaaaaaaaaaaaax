import GreenLink from "@/components/GreenLink";
import type { Post } from ".";

export default {
  slug: "example",
  title: "Example",
  date: "2026-12-17",
  body: (
    <>
      <p>
        A post is a plain TSX file with <strong>bold</strong>, <em>italic</em> and{" "}
        <GreenLink href="https://garments.digital/">links</GreenLink>.
      </p>
      <p>Images and videos live in public/posts/&lt;slug&gt;/.</p>
      <img src="/posts/example/cover.png" alt="Gradient from fuchsia to green" />
      <video src="/posts/example/clip.mp4" controls autoPlay muted loop playsInline />
    </>
  ),
} satisfies Post;
