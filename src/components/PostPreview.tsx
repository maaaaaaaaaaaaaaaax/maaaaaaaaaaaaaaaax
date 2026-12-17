import Link from "next/link";
import type { Post } from "@/posts";
import LargeWrapper from "./LargeWrapper";
import SmallWrapper from "./SmallWrapper";

function formatDate(date: string) {
  return date.split("-").reverse().join(".");
}

export default function PostPreview({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.slug}`} className="block w-fit mb-2">
      <LargeWrapper>
        <h2 className="text-lg mb-2">{formatDate(post.date)}</h2>
        <SmallWrapper>
          <p className="text-sm">{post.title}</p>
        </SmallWrapper>
        <p className="mt-1 text-xs line-clamp-2">{post.preview}</p>
      </LargeWrapper>
    </Link>
  );
}
