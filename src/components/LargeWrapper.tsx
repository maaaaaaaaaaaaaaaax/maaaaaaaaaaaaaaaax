import type { ReactNode } from "react";

export default function LargeWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="border border-gray-600 rounded-full max-w-fit hover:shadow-fuchsia transition-all duration-1000 ease-in-out cursor-pointer">
      {children}
    </div>
  );
}
