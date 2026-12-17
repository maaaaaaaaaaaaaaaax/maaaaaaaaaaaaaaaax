import type { ReactNode } from "react";

export default function GreenLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-green-300 hover:text-fuchsia-300 underline" href={href}>
      {children}
    </a>
  );
}
