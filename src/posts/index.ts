import type { ReactNode } from "react";
import garmentsDigital from "./garments-digital";

export type Post = {
  slug: string;
  title: string;
  date: string;
  preview: string;
  body: ReactNode;
};

export const posts: Post[] = [garmentsDigital].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
