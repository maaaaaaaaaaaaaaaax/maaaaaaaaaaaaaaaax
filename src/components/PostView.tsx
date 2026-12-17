import type { ReactNode } from "react";
import LargeWrapper from "./LargeWrapper";

export default function PostView({ title, body }: { title: string; body?: ReactNode }) {
  return (
    <article className="px-4 md:px-5">
      <LargeWrapper>
        <h1 className="caption wrap-anywhere text-6xl md:text-8xl lg:text-[9rem]/[9.9rem] bg-linear-to-r/srgb from-fuchsia-300 to-green-300">
          {title}
        </h1>
      </LargeWrapper>
      {body && <div className="post-body mt-10 max-w-3xl">{body}</div>}
    </article>
  );
}
