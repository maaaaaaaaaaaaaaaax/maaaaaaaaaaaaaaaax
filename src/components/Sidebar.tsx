import { posts } from "@/posts";
import { about } from "@/posts/about";
import PostPreview from "./PostPreview";
import LargeWrapper from "./LargeWrapper";

export default function Sidebar({ hideOnMobile = false }: { hideOnMobile?: boolean }) {
  return (
    <aside className={`${hideOnMobile ? "hidden md:block" : ""} w-full px-4 py-8 md:order-first md:w-1/3 md:pl-4 md:pr-3 md:pt-16 md:pb-0 md:max-h-screen md:overflow-y-auto scrollbar-hidden md:sticky md:top-0 lg:w-1/4`}>
      <LargeWrapper>
        <div className="text-sm md:text-xs">{about}</div>
      </LargeWrapper>
      <div className="mt-4 border border-gray-600 rounded-full">
        {posts.map((post) => (
          <PostPreview key={post.slug} post={post} />
        ))}
      </div>
    </aside>
  );
}
