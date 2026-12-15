import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, Instagram } from "lucide-react";

import heroImg from "@/assets/hero.jpg.asset.json";
import catEmbroidered from "@/assets/cat-embroidered.jpg.asset.json";
import catVelvet from "@/assets/cat-velvet.jpg.asset.json";
import catLawn from "@/assets/cat-lawn-silk.jpg.asset.json";
import catDupattas from "@/assets/cat-dupattas.jpg.asset.json";
import craftImg from "@/assets/craft-embroidery.jpg.asset.json";
import look1 from "@/assets/look-1.jpg.asset.json";
import look2 from "@/assets/look-2.jpg.asset.json";
import look3 from "@/assets/look-3.jpg.asset.json";
import look4 from "@/assets/look-4.jpg.asset.json";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, type FilterId } from "@/lib/catalog";
import { btnOutline, btnPrimary, SectionHeading } from "./brand";
import { useStore } from "./store";

export function Hero() {
  return (
    <section className="relative isolate h-[100svh] overflow-hidden bg-foreground">
      <img
        src="/images/U.jpeg"
        alt="Model wearing an ivory South Asian outfit with antique-gold embroidery"
        width={1100}
        height={1375}
        fetchPriority="high"
        className="absolute inset-0 z-0 size-full object-cover object-top"
      />
      <div aria-hidden="true" className="hero-vignette pointer-events-none absolute inset-0 z-10" />
      <div className="relative z-20 flex size-full items-end px-6 pb-24 sm:px-12 sm:pb-28 lg:px-20 lg:pb-32">
        <div className="max-w-[52rem]">
          <p className="eyebrow text-hero-caption tracking-[0.25em]">The Unstitched Edit ’26</p>
          <h1 className="mt-5 font-serif text-5xl font-normal leading-[0.96] tracking-[-0.025em] text-balance text-hero-foreground sm:text-6xl md:text-[4rem]">
            <span className="block">AURA — THE ART</span>
            <span className="block">OF DRAPE</span>
          </h1>
          <Link to="/" hash="articles" className="hero-cta mt-8 inline-flex items-center justify-center">
            Explore the Collection
          </Link>
        </div>
      </div>
      <p className="eyebrow absolute bottom-8 right-7 z-20 text-hero-foreground/80 sm:right-12 lg:right-16" aria-label="Campaign 1 of 3">
        01 <span className="mx-1.5 opacity-60">/</span> 03
      </p>
    </section>
  );
}

const CATEGORIES: { title: string; note: string; image: string; filter: FilterId }[] = [
  { title: "Embroidered Unstitched", note: "Threadwork three-pieces", image: "/images/B.jpeg", filter: "unstitched" },
  { title: "Festive & Velvet Edit", note: "Zardozi, jamawar, velvet", image: "/images/C.jpeg", filter: "festive" },
  { title: "Lawn & Silk Drapes", note: "Light, fluid, everyday", image: "/images/D.jpeg", filter: "unstitched" },
  { title: "Signature Dupattas", note: "Hand-finished organza", image: "/images/E.jpeg", filter: "new" },
];

export function Categories() {
  return (
    <section id="collections" className="scroll-mt-24 px-4 py-20 sm:px-8 lg:py-28">
      <SectionHeading eyebrow="Collections" title="Fabric, by feeling" />
      <ul className="mx-auto mt-14 grid max-w-[90rem] grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
        {CATEGORIES.map((c) => (
          <li key={c.title}>
            <Link to="/" search={{ filter: c.filter }} hash="articles" className="group block">
              <div className="aspect-[3/4] overflow-hidden bg-surface">
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  width={1050}
                  height={1400}
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 font-serif text-2xl leading-tight">{c.title}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground">{c.note}</p>
              <span className="eyebrow mt-4 inline-flex items-center gap-2 border-b border-bronze pb-1 text-foreground transition-colors group-hover:text-bronze-deep">
                Shop the edit <ArrowUpRight className="size-3" strokeWidth={1.5} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const CRAFT_FACTS = [
  { label: "Threadwork", value: "Up to 40 hours of hand-guided embroidery per article" },
  { label: "Fabric weight", value: "From 60 gsm lawn to 320 gsm velvet, listed on every piece" },
  { label: "Cut lengths", value: "Generous unstitched metres for your own tailoring" },
];

export function Craft() {
  const { openInquiry } = useStore();
  return (
    <section id="about" className="scroll-mt-20 border-y border-border bg-surface">
      <div className="mx-auto grid max-w-[90rem] lg:grid-cols-2">
        <div className="aspect-[4/5] overflow-hidden lg:aspect-auto lg:max-h-[48rem]">
          <img
            src="/images/F.jpeg"
            alt="Artisan's hands embroidering gold thread onto ivory fabric"
            loading="lazy"
            width={1100}
            height={1375}
            className="size-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-20">
          <p className="eyebrow text-bronze-deep">Craft &amp; Detail</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-balance sm:text-5xl">
            Every motif begins with a single thread.
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground">
            We look for fabric with a good hand first — the weight, the fall, the way it holds a
            pleat. Only then comes the embroidery: fine zari, tonal resham and beadwork placed so the
            cloth still drapes the way it should.
          </p>
          <dl className="mt-10 divide-y divide-border border-y border-border">
            {CRAFT_FACTS.map((f) => (
              <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="eyebrow text-foreground">{f.label}</dt>
                <dd className="text-sm text-muted-foreground">{f.value}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className={`${btnPrimary} mt-10 self-start`} onClick={() => openInquiry()}>
            Request Details / DM to Order
          </button>
        </div>
      </div>
    </section>
  );
}

const LOOKS = [
  { image: "/images/F.jpeg", alt: "Sage embroidered shalwar kameez by an arched doorway" },
  { image: "/images/G.jpeg", alt: "Embroidered cuff detail on blush raw silk" },
  { image: "/images/H.jpeg", alt: "Maroon velvet festive outfit with gold embroidery" },
  { image: "/images/I.jpeg", alt: "Rolled fabric bolts in the atelier" },
];

export function Lookbook() {
  return (
    <section id="lookbook" className="scroll-mt-24 px-4 py-20 sm:px-8 lg:py-28">
      <SectionHeading eyebrow="Lookbook" title={INSTAGRAM_HANDLE}>
        Styled drapes, tailoring notes and new arrivals — as they land.
      </SectionHeading>
      <ul className="mx-auto mt-14 grid max-w-[90rem] grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {LOOKS.map((l) => (
          <li key={l.image}>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={`${l.alt} — view on Instagram`}
              className="group relative block aspect-square overflow-hidden bg-surface"
            >
              <img
                src={l.image}
                alt=""
                loading="lazy"
                width={1024}
                height={1024}
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center gap-5 bg-foreground/40 text-primary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Instagram className="size-5" strokeWidth={1.25} />
                <Heart className="size-5" strokeWidth={1.25} />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-12 text-center">
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className={btnOutline}>
          <Instagram className="size-3.5" strokeWidth={1.5} /> Follow {INSTAGRAM_HANDLE}
        </a>
      </div>
    </section>
  );
}
