"use client";

import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavigationItems = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Test",
    path: "/test",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <div className="container mx-auto mt-5 flex max-w-3xl items-center justify-between rounded-md border-2 border-[#1C1917] bg-[#0C0A09] px-3 py-2 font-semibold text-white">
      <span className="-translate-y-0.5 text-[22px] font-bold">
        lavy/
        <span className="tracking-tighter text-purple-300 text-glow-purple-500/50">
          lavender
        </span>
      </span>
      <div className="md:flex sm:hidden -translate-y-px items-center gap-2">
        {NavigationItems.map((x, i) => (
          <div className="px-2 py-1 rounded-lg hover:bg-[#161616] transition-all" key={i}>
            <Link href={x.path}>
              <p
                className={cn(
                  pathname == x.path ? "text-white" : "text-white/50",
                )}
              >
                {x.name}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
