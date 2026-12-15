import { Check, Copy, Heart, Instagram, Minus, Plus, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { formatPKR } from "@/lib/bag";
import {
  getProduct,
  INSTAGRAM_DM_URL,
  INSTAGRAM_HANDLE,
  PRODUCTS,
  type Product,
  type Swatch,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { btnOutline, btnPrimary } from "./brand";
import { Swatches, useAddedFlash } from "./catalog";
import { useStore } from "./store";

const qtyBtn =
  "inline-flex size-8 items-center justify-center text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-ring";

function Stepper({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (v: number) => void;
  label: string;
}) {
  return (
    <div className="inline-flex items-center border border-border">
      <button type="button" className={qtyBtn} aria-label={`Decrease quantity of ${label}`} onClick={() => onChange(value - 1)}>
        <Minus className="size-3" strokeWidth={1.5} />
      </button>
      <span className="w-8 text-center text-sm tabular-nums" aria-label={`Quantity of ${label}`}>
        {value}
      </span>
      <button type="button" className={qtyBtn} aria-label={`Increase quantity of ${label}`} onClick={() => onChange(value + 1)}>
        <Plus className="size-3" strokeWidth={1.5} />
      </button>
    </div>
  );
}

export function BagDrawer() {
  const { drawer, setDrawer, lines, count, subtotal, setQuantity, saved, toggleSaved, setQuickViewId, openInquiry } =
    useStore();
  const tab = drawer ?? "bag";
  const savedProducts = saved.map(getProduct).filter((p): p is Product => Boolean(p));

  return (
    <Sheet open={drawer !== null} onOpenChange={(open) => !open && setDrawer(null)}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <div className="border-b border-border px-6 pb-0 pt-6">
          <SheetTitle className="font-serif text-3xl font-normal">Your selection</SheetTitle>
          <SheetDescription className="sr-only">Inquiry bag and saved articles</SheetDescription>
          <div role="tablist" className="mt-5 flex gap-7">
            {(["bag", "saved"] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setDrawer(t)}
                className={cn(
                  "eyebrow -mb-px border-b pb-3 transition-colors",
                  tab === t ? "border-foreground text-foreground" : "border-transparent text-muted-foreground",
                )}
              >
                {t === "bag" ? `Inquiry bag (${count})` : `Saved (${saved.length})`}
              </button>
            ))}
          </div>
        </div>

        {tab === "bag" ? (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 ? (
                <p className="py-16 text-center text-sm leading-7 text-muted-foreground">
                  Your inquiry bag is empty.
                  <br />
                  Add an article to begin.
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {lines.map((line) => {
                    const product = getProduct(line.productId);
                    if (!product) return null;
                    const label = `${product.name} in ${line.color}`;
                    return (
                      <li key={`${line.productId}-${line.color}`} className="flex gap-4 py-5">
                        <div className="aspect-[3/4] w-20 shrink-0 overflow-hidden bg-surface">
                          <img src={product.image} alt="" className="size-full object-cover" />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="min-w-0 font-serif text-xl leading-tight">{product.name}</h3>
                            <button
                              type="button"
                              aria-label={`Remove ${label}`}
                              className="shrink-0 text-muted-foreground hover:text-foreground"
                              onClick={() => setQuantity(line.productId, line.color, 0)}
                            >
                              <X className="size-4" strokeWidth={1.25} />
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">{line.color}</p>
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <Stepper
                              value={line.quantity}
                              label={label}
                              onChange={(q) => setQuantity(line.productId, line.color, q)}
                            />
                            <p className="text-sm font-medium tabular-nums">
                              {formatPKR(product.price * line.quantity)}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            <div className="border-t border-border bg-surface px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow">Subtotal</span>
                <span data-testid="bag-subtotal" className="font-serif text-2xl tabular-nums">
                  {formatPKR(subtotal)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                Demo catalog — nothing is charged here. Delivery and availability are confirmed by
                direct message.
              </p>
              <button
                type="button"
                disabled={lines.length === 0}
                className={`${btnPrimary} mt-5 w-full`}
                onClick={() => {
                  setDrawer(null);
                  openInquiry();
                }}
              >
                Send inquiry via DM
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-y-auto px-6">
            {savedProducts.length === 0 ? (
              <p className="py-16 text-center text-sm leading-7 text-muted-foreground">
                Nothing saved yet.
                <br />
                Tap the heart on an article to keep it here.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {savedProducts.map((p) => (
                  <li key={p.id} className="flex gap-4 py-5">
                    <div className="aspect-[3/4] w-20 shrink-0 overflow-hidden bg-surface">
                      <img src={p.image} alt="" className="size-full object-cover" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="font-serif text-xl leading-tight">{p.name}</h3>
                      <p className="mt-1 text-sm tabular-nums">{formatPKR(p.price)}</p>
                      <div className="mt-auto flex gap-5 pt-3">
                        <button
                          type="button"
                          className="eyebrow border-b border-bronze pb-0.5"
                          onClick={() => {
                            setDrawer(null);
                            setQuickViewId(p.id);
                          }}
                        >
                          View
                        </button>
                        <button
                          type="button"
                          className="eyebrow text-muted-foreground hover:text-foreground"
                          onClick={() => toggleSaved(p.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function QuickViewBody({ product }: { product: Product }) {
  const { add, saved, toggleSaved, setQuickViewId, openInquiry } = useStore();
  const [color, setColor] = useState<Swatch>(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, flash] = useAddedFlash();
  const isSaved = saved.includes(product.id);

  return (
    <div className="grid max-h-[90vh] overflow-y-auto md:grid-cols-2">
      <div className="aspect-[3/4] overflow-hidden bg-surface">
        <img src={product.image} alt={`${product.name} — ${product.detail}`} className="size-full object-cover" />
      </div>
      <div className="flex flex-col p-7 sm:p-10">
        <p className="eyebrow text-bronze-deep">{product.detail}</p>
        <DialogTitle className="mt-3 font-serif text-4xl font-normal leading-tight">{product.name}</DialogTitle>
        <p className="mt-3 text-lg tabular-nums">{formatPKR(product.price)}</p>
        <DialogDescription className="mt-5 text-sm leading-7 text-muted-foreground">
          {product.description}
        </DialogDescription>
        <p className="mt-4 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">
          <span className="eyebrow mr-2 text-foreground">Includes</span>
          {product.fabric}
        </p>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div>
            <p className="eyebrow mb-2.5">Colour — {color.name}</p>
            <Swatches product={product} selected={color} onSelect={setColor} size="lg" />
          </div>
          <div>
            <p className="eyebrow mb-2.5">Quantity</p>
            <Stepper value={quantity} label={product.name} onChange={(q) => setQuantity(Math.max(1, q))} />
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            type="button"
            className={cn(btnPrimary, "flex-1 px-4", added && "bg-bronze-deep")}
            onClick={() => {
              add(product.id, color.name, quantity);
              flash();
            }}
          >
            {added ? (
              <>
                <Check className="size-3.5" strokeWidth={1.75} /> Added to bag
              </>
            ) : (
              `Add to bag — ${formatPKR(product.price * quantity)}`
            )}
          </button>
          <button
            type="button"
            aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
            aria-pressed={isSaved}
            onClick={() => toggleSaved(product.id)}
            className="inline-flex w-14 items-center justify-center border border-foreground transition-colors hover:bg-surface"
          >
            <Heart className={cn("size-4", isSaved && "fill-bronze text-bronze")} strokeWidth={1.25} />
          </button>
        </div>
        <button
          type="button"
          className="eyebrow mt-5 self-start border-b border-bronze pb-1 text-foreground hover:text-bronze-deep"
          onClick={() => {
            setQuickViewId(null);
            openInquiry(`${product.name} (${color.name})`);
          }}
        >
          Request details / DM to order
        </button>
      </div>
    </div>
  );
}

export function QuickView() {
  const { quickViewId, setQuickViewId } = useStore();
  const product = quickViewId ? getProduct(quickViewId) : undefined;
  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && setQuickViewId(null)}>
      <DialogContent className="max-w-4xl gap-0 overflow-hidden p-0 sm:rounded-none">
        {product ? <QuickViewBody key={product.id} product={product} /> : null}
      </DialogContent>
    </Dialog>
  );
}

function buildMessage(subject: string | null, lines: ReturnType<typeof useStore>["lines"], subtotal: number) {
  const out = ["Hello Aura Cloth Corner,", ""];
  if (subject) {
    out.push(`I'd like more details on: ${subject}.`);
  } else if (lines.length > 0) {
    out.push("I'd like to inquire about these articles:");
    for (const l of lines) {
      const p = getProduct(l.productId);
      if (p) out.push(`• ${p.name} — ${l.color} × ${l.quantity} (${formatPKR(p.price * l.quantity)})`);
    }
    out.push(`Subtotal: ${formatPKR(subtotal)}`);
  } else {
    out.push("I'd like to know more about your current unstitched and festive articles.");
  }
  out.push("", "Could you share availability and delivery details? Thank you.");
  return out.join("\n");
}

function InquiryBody() {
  const { inquiry, lines, subtotal } = useStore();
  const [message, setMessage] = useState(() => buildMessage(inquiry.subject, lines, subtotal));
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      toast("Message copied — paste it into your DM.");
      return true;
    } catch {
      toast("Couldn't copy automatically — select the text and copy it.");
      return false;
    }
  };

  return (
    <div className="p-7 sm:p-10">
      <p className="eyebrow text-bronze-deep">DM to order</p>
      <DialogTitle className="mt-3 font-serif text-4xl font-normal leading-tight">Request details</DialogTitle>
      <DialogDescription className="mt-4 text-sm leading-7 text-muted-foreground">
        Orders and custom requests are handled personally on Instagram. We've drafted your message —
        edit it if you like, then send it to {INSTAGRAM_HANDLE}.
      </DialogDescription>
      <label htmlFor="inquiry-message" className="eyebrow mt-7 block">
        Your message
      </label>
      <textarea
        id="inquiry-message"
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          setCopied(false);
        }}
        rows={8}
        className="mt-3 w-full resize-none border border-border bg-surface p-4 text-sm leading-6 text-foreground focus-visible:outline-2 focus-visible:outline-ring"
      />
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={INSTAGRAM_DM_URL}
          target="_blank"
          rel="noreferrer"
          className={`${btnPrimary} flex-1 px-4`}
          onClick={() => void copy()}
        >
          <Instagram className="size-3.5" strokeWidth={1.5} /> Copy &amp; open Instagram
        </a>
        <button type="button" className={`${btnOutline} px-6`} onClick={() => void copy()}>
          {copied ? <Check className="size-3.5" strokeWidth={1.75} /> : <Copy className="size-3.5" strokeWidth={1.5} />}
          {copied ? "Copied" : "Copy message"}
        </button>
      </div>
    </div>
  );
}

export function InquiryDialog() {
  const { inquiry, closeInquiry } = useStore();
  return (
    <Dialog open={inquiry.open} onOpenChange={(open) => !open && closeInquiry()}>
      <DialogContent className="max-h-[92vh] max-w-xl gap-0 overflow-y-auto p-0 sm:rounded-none">
        {inquiry.open ? <InquiryBody /> : null}
      </DialogContent>
    </Dialog>
  );
}

export function SearchDialog() {
  const { searchOpen, setSearchOpen, setQuickViewId } = useStore();
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (!searchOpen) setQuery("");
  }, [searchOpen]);

  const q = query.trim().toLowerCase();
  const results = q
    ? PRODUCTS.filter((p) => `${p.name} ${p.detail} ${p.tags.join(" ")}`.toLowerCase().includes(q))
    : PRODUCTS.slice(0, 4);

  return (
    <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
      <DialogContent className="top-[12%] max-w-xl translate-y-0 gap-0 p-0 sm:rounded-none">
        <DialogTitle className="sr-only">Search articles</DialogTitle>
        <DialogDescription className="sr-only">Search the catalog by name, fabric or occasion</DialogDescription>
        <div className="flex items-center gap-3 border-b border-border px-6 py-5">
          <Search className="size-4 text-muted-foreground" strokeWidth={1.25} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search velvet, lawn, dupatta…"
            aria-label="Search articles"
            className="mr-8 w-full bg-transparent font-serif text-2xl placeholder:text-muted-foreground focus:outline-hidden"
          />
        </div>
        <div className="max-h-[60vh] overflow-y-auto px-6 py-4">
          <p className="eyebrow py-2 text-muted-foreground">{q ? `${results.length} found` : "Suggested"}</p>
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">No articles match "{query}".</p>
          ) : (
            <ul className="divide-y divide-border">
              {results.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-4 py-3 text-left transition-colors hover:bg-surface"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuickViewId(p.id);
                    }}
                  >
                    <span className="aspect-[3/4] w-12 shrink-0 overflow-hidden bg-surface">
                      <img src={p.image} alt="" className="size-full object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-xl leading-tight">{p.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{p.detail}</span>
                    </span>
                    <span className="shrink-0 text-sm tabular-nums">{formatPKR(p.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
