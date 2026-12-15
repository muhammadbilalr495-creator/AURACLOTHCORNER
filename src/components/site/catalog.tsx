import { useNavigate } from "@tanstack/react-router";
import { Check, Eye, Heart } from "lucide-react";
import { useEffect, useState } from "react";

import { formatPKR } from "@/lib/bag";
import { FILTERS, filterProducts, type FilterId, type Product, type Swatch } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./brand";
import { useStore } from "./store";

export function Swatches({
  product,
  selected,
  onSelect,
  size = "sm",
}: {
  product: Product;
  selected: Swatch;
  onSelect: (s: Swatch) => void;
  size?: "sm" | "lg";
}) {
  return (
    <div role="radiogroup" aria-label={`${product.name} colour`} className="flex items-center gap-2">
      {product.colors.map((c) => {
        const active = c.name === selected.name;
        return (
          <button
            key={c.name}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={c.name}
            title={c.name}
            onClick={() => onSelect(c)}
            className={cn(
              "rounded-full border p-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-ring",
              active ? "border-foreground" : "border-transparent hover:border-border",
            )}
          >
            <span
              className={cn("block rounded-full border border-border", size === "lg" ? "size-6" : "size-4")}
              style={{ backgroundColor: c.value }}
            />
          </button>
        );
      })}
    </div>
  );
}

/** "Add to bag" that briefly confirms before returning to its resting label. */
export function useAddedFlash(): [boolean, () => void] {
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);
  return [added, () => setAdded(true)];
}

function ProductCard({ product }: { product: Product }) {
  const { add, saved, toggleSaved, setQuickViewId } = useStore();
  const [color, setColor] = useState<Swatch>(product.colors[0]);
  const [added, flash] = useAddedFlash();
  const isSaved = saved.includes(product.id);

  return (
    <li className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-surface">
        <img
          src={product.image}
          alt={`${product.name} — ${product.detail}`}
          loading="lazy"
          width={1050}
          height={1400}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.tags.includes("new") ? (
          <span className="eyebrow absolute left-3 top-3 bg-background px-2.5 py-1 text-[0.5625rem] text-foreground">
            New
          </span>
        ) : null}
        <button
          type="button"
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          aria-pressed={isSaved}
          onClick={() => toggleSaved(product.id)}
          className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-background/90 text-foreground transition-colors hover:text-bronze-deep focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Heart className={cn("size-4", isSaved && "fill-bronze text-bronze")} strokeWidth={1.25} />
        </button>
        <button
          type="button"
          onClick={() => setQuickViewId(product.id)}
          aria-label={`Quick view ${product.name}`}
          className="eyebrow absolute inset-x-3 bottom-3 inline-flex items-center justify-center gap-2 bg-background/95 py-3 text-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ring lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-visible:translate-y-0"
        >
          <Eye className="size-3.5" strokeWidth={1.5} /> Quick view
        </button>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 font-serif text-2xl leading-tight">{product.name}</h3>
          <p className="shrink-0 pt-1.5 text-sm font-medium tabular-nums">{formatPKR(product.price)}</p>
        </div>
        <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{product.detail}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <Swatches product={product} selected={color} onSelect={setColor} />
          <span className="text-[0.6875rem] text-muted-foreground">{color.name}</span>
        </div>
        <button
          type="button"
          aria-label={`Add ${product.name} to bag`}
          onClick={() => {
            add(product.id, color.name);
            flash();
          }}
          className={cn(
            "eyebrow mt-5 inline-flex items-center justify-center gap-2 border py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-ring",
            added
              ? "border-bronze-deep bg-bronze-deep text-primary-foreground"
              : "border-foreground text-foreground hover:bg-foreground hover:text-background",
          )}
        >
          {added ? (
            <>
              <Check className="size-3.5" strokeWidth={1.75} /> Added to bag
            </>
          ) : (
            "Add to bag"
          )}
        </button>
      </div>
    </li>
  );
}

export function Catalog({ filter }: { filter: FilterId }) {
  const navigate = useNavigate({ from: "/" });
  const products = filterProducts(filter);

  return (
    <section id="articles" className="scroll-mt-24 border-t border-border px-4 py-20 sm:px-8 lg:py-28">
      <SectionHeading eyebrow="Curated Articles" title="The current edit">
        A small, considered selection. Add pieces to your inquiry bag and send it to us by direct
        message to confirm availability.
      </SectionHeading>

      <div role="tablist" aria-label="Filter articles" className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3">
        {FILTERS.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() =>
                void navigate({
                  to: ".",
                  search: f.id === "all" ? {} : { filter: f.id },
                  replace: true,
                  resetScroll: false,
                })
              }
              className={cn(
                "eyebrow border-b pb-2 transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                active
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <ul className="mx-auto mt-14 grid max-w-[90rem] grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </ul>
      <p className="mt-10 text-center text-xs text-muted-foreground" aria-live="polite">
        Showing {products.length} {products.length === 1 ? "article" : "articles"}
      </p>
    </section>
  );
}
