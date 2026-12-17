import type { ReactNode } from "react";
import LargeWrapper from "./LargeWrapper";

export default function PostView({ title, body }: { title: string; body?: ReactNode }) {
  return (
    <article className="w-full px-4 pt-20 md:w-2/3 md:px-5 md:pt-4 lg:w-3/4">
      <LargeWrapper>
        <h1 className="caption wrap-anywhere text-5xl md:text-7xl lg:text-[9rem]/[9.9rem] bg-linear-to-r/srgb from-fuchsia-300 to-green-300">
          {title}
        </h1>
      </LargeWrapper>
      {body && <div className="post-body mt-10 max-w-3xl">{body}</div>}
    </article>
  );
}
