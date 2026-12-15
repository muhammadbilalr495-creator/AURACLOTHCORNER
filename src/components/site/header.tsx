import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Wordmark } from "./brand";
import { useStore } from "./store";

const iconBtn =
  "relative inline-flex size-10 items-center justify-center text-current transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-current";

function NavLinks({ onNavigate, className }: { onNavigate?: () => void; className: string }) {
  const props = { to: "/", className, ...(onNavigate ? { onClick: onNavigate } : {}) } as const;
  return (
    <>
      <Link {...props} search={{ filter: "new" }} hash="articles">
        New In
      </Link>
      <Link {...props} search={{ filter: "unstitched" }} hash="articles">
        Unstitched
      </Link>
      <Link {...props} search={{ filter: "festive" }} hash="articles">
        Festive
      </Link>
    </>
  );
}

export function Header() {
  const { count, saved, setDrawer, setSearchOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ease-out ${
        scrolled ? "border-border bg-background text-foreground" : "border-transparent bg-transparent text-hero-foreground"
      }`}
    >
      <div className="mx-auto grid h-20 max-w-[90rem] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8">
        <div className="flex items-center">
          <button
            type="button"
            className={`${iconBtn} lg:hidden`}
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-5" strokeWidth={1.25} />
          </button>
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            <NavLinks className="eyebrow text-current transition-opacity hover:opacity-70" />
          </nav>
        </div>

        <Link to="/" aria-label="Aura Cloth Corner — home" className="text-current">
          <Wordmark />
        </Link>

        <div className="flex items-center justify-end gap-0.5 sm:gap-2">
          <button type="button" className={iconBtn} aria-label="Search" onClick={() => setSearchOpen(true)}>
            <Search className="size-[1.125rem]" strokeWidth={1.25} />
          </button>
          <button
            type="button"
            className={iconBtn}
            aria-label={`Inquiry bag (${count})`}
            onClick={() => setDrawer("bag")}
          >
            <ShoppingBag className="size-[1.125rem]" strokeWidth={1.25} />
            <span
              data-testid="bag-count"
              className={`absolute -right-0.5 top-0.5 flex min-w-4 items-center justify-center rounded-full px-1 text-[0.5625rem] font-semibold leading-4 ${
                scrolled ? "bg-primary text-primary-foreground" : "bg-background text-foreground"
              }`}
            >
              {count}
            </span>
          </button>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="flex flex-col gap-8 pt-16">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
          <nav aria-label="Mobile" className="flex flex-col gap-6">
            <NavLinks onNavigate={() => setMenuOpen(false)} className="font-serif text-3xl text-foreground" />
          </nav>
          <button
            type="button"
            className="eyebrow self-start text-bronze-deep"
            onClick={() => {
              setMenuOpen(false);
              setDrawer("saved");
            }}
          >
            Saved articles ({saved.length})
          </button>
        </SheetContent>
      </Sheet>
    </header>
  );
}
