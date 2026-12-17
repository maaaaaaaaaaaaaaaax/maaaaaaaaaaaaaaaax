import type { ReactNode } from "react";
import example from "./example";

export type Post = {
  slug: string;
  title: string;
  date: string;
  body: ReactNode;
};

export const posts: Post[] = [example].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
