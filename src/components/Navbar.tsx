"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Sheet, SheetTrigger, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    cn(
      "relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-primary after:w-0 hover:after:w-full after:transition-all after:duration-300",
      "transition-colors duration-300",
      pathname.startsWith(path) ? "text-primary after:w-full" : ""
    );

  return (
    <header className="bg-card border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6 w-full">
          <Link href="/">
            <h2 className="text-xl font-semibold">🎬 Movie Explorer</h2>
          </Link>
          <div className="hidden md:flex flex-1 items-center justify-between ml-8">
            <nav className="flex gap-6 font-medium">
              <Link href="/movies" className={linkClass("/movies")}>
                Movies
              </Link>
              <Link href="/tv-shows" className={linkClass("/tv")}>
                TV Shows
              </Link>
            </nav>
            <Input type="search" placeholder="Search..." className="w-64" />
          </div>
          <div className="md:hidden ml-auto">
            <Sheet>
              <SheetTrigger>
                <Menu className="w-6 h-6" />
              </SheetTrigger>
              <SheetContent side="right" className="w-64 p-6">
                <div className="flex flex-col gap-6 mt-6">
                  <SheetTitle>
                    <Input type="search" placeholder="Search..." />
                  </SheetTitle>
                  <Link href="/movies" className={linkClass("/movies")}>
                    Movies
                  </Link>
                  <Link href="/tv-shows" className={linkClass("/tv")}>
                    TV Shows
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
