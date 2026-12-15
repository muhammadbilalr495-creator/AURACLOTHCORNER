import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/catalog";
import { Wordmark } from "./brand";
import { useStore } from "./store";

const link = "text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground";

export function Footer() {
  const { openInquiry, setDrawer } = useStore();
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 py-20 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Wordmark className="items-start [&>span:last-child]:text-primary-foreground/60" />
          <p className="mt-6 max-w-xs text-sm leading-7 text-primary-foreground/70">
            A small boutique for unstitched fabric, fine embroidery and festive pieces — chosen with
            care and sent to be tailored your way.
          </p>
        </div>

        <nav aria-label="Shop">
          <h2 className="eyebrow text-bronze">Shop</h2>
          <ul className="mt-5 space-y-3">
            <li><Link to="/" hash="collections" className={link}>Collections</Link></li>
            <li><Link to="/" search={{ filter: "unstitched" }} hash="articles" className={link}>Unstitched</Link></li>
            <li><Link to="/" search={{ filter: "festive" }} hash="articles" className={link}>Festive edit</Link></li>
            <li><Link to="/" search={{ filter: "new" }} hash="articles" className={link}>New arrivals</Link></li>
            <li><Link to="/" hash="lookbook" className={link}>Lookbook</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow text-bronze">Customer care</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <button type="button" className={link} onClick={() => openInquiry()}>
                Order inquiry
              </button>
            </li>
            <li>
              <button type="button" className={link} onClick={() => setDrawer("bag")}>
                Your inquiry bag
              </button>
            </li>
            <li><Link to="/" hash="about" className={link}>Craft &amp; fabric notes</Link></li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className={link}>
                Instagram {INSTAGRAM_HANDLE}
              </a>
            </li>
          </ul>
          <p className="mt-5 text-xs leading-6 text-primary-foreground/50">
            Orders are confirmed personally by direct message.
          </p>
        </div>

        <div>
          <h2 className="eyebrow text-bronze">The Aura letter</h2>
          <p className="mt-5 text-sm leading-7 text-primary-foreground/70">
            First look at new articles and festive edits.
          </p>
          <form
            className="mt-5 flex items-center border-b border-primary-foreground/30 focus-within:border-bronze"
            onSubmit={(e) => {
              e.preventDefault();
              setEmail("");
              toast("Thank you — this is a demo, so your email wasn't saved.");
            }}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full bg-transparent py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-hidden"
            />
            <button type="submit" aria-label="Subscribe" className="p-2 text-primary-foreground hover:text-bronze">
              <ArrowRight className="size-4" strokeWidth={1.25} />
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-[90rem] px-6 py-6 text-[0.6875rem] tracking-wide text-primary-foreground/50 sm:px-8">
          © 2026 Aura Cloth Corner. Demo catalog — articles and prices are samples.
        </p>
      </div>
    </footer>
  );
}
