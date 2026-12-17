import type { ReactNode } from "react";

export default function SmallWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="border border-gray-500 rounded-lg max-w-fit hover:shadow-blue transition-all duration-1000 ease-in-out cursor-pointer">
      {children}
    </div>
  );
}
