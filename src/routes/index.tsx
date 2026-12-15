import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { Catalog } from "@/components/site/catalog";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { BagDrawer, InquiryDialog, QuickView, SearchDialog } from "@/components/site/overlays";
import { Categories, Craft, Hero, Lookbook } from "@/components/site/sections";
import { StoreProvider } from "@/components/site/store";
import { toFilterId } from "@/lib/catalog";

const TITLE = "Aura Cloth Corner — Unstitched Fabrics & Festive Embroidery";
const DESCRIPTION =
  "Curated unstitched fabrics, intricate embroidery and festive South Asian wear. Browse the edit and order by direct message.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: z.object({ filter: z.string().optional() }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { filter } = Route.useSearch();

  return (
    <StoreProvider>
      <Header />
      <main>
        <Hero />
        <Categories />
        <Catalog filter={toFilterId(filter)} />
        <Craft />
        <Lookbook />
      </main>
      <Footer />
      <BagDrawer />
      <QuickView />
      <InquiryDialog />
      <SearchDialog />
    </StoreProvider>
  );
}
