import Link from "next/link";
import { ArrowRight, Lamp, Utensils, Sparkles, ShoppingBag, Trees } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { CmsImageSlot } from "@/components/ui/cms-image-slot";
import type { CmsCategoriesSection } from "@/sanity/lib/content";

export type CategoryItem = {
  name: string;
  tagline: string;
  count: string;
  slug: string;
  icon: typeof Lamp;
  image?: unknown;
};

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    name: "Home Decor",
    tagline: "Lamps, planters & vases",
    count: "24 Products",
    slug: "Home Decor",
    icon: Lamp,
  },
  {
    name: "Kitchen",
    tagline: "Bowls, boards & utensils",
    count: "18 Products",
    slug: "Kitchen",
    icon: Utensils,
  },
  {
    name: "Lifestyle",
    tagline: "Bento boxes & organizers",
    count: "12 Products",
    slug: "Lifestyle",
    icon: Sparkles,
  },
  {
    name: "Accessories",
    tagline: "Bottles, cutlery & straws",
    count: "10 Products",
    slug: "Accessories",
    icon: ShoppingBag,
  },
  {
    name: "Outdoor",
    tagline: "Lanterns & patio decor",
    count: "8 Products",
    slug: "Outdoor",
    icon: Trees,
  },
];

export function CategoriesSection({
  content,
}: {
  content?: CmsCategoriesSection;
}) {
  const categories: CategoryItem[] = content?.categories?.length
    ? content.categories.map((c, idx) => {
        const fallback = DEFAULT_CATEGORIES[idx % DEFAULT_CATEGORIES.length];
        return {
          name: c.name || fallback.name,
          tagline: c.description || fallback.tagline,
          count: c.productCount || fallback.count,
          slug: c.name || fallback.slug,
          icon: fallback.icon,
          image: c.image,
        };
      })
    : DEFAULT_CATEGORIES;

  return (
    <Section className="bg-cream border-t border-primary/10">
      <Container>
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-leaf px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary shadow-2xs border border-primary/15">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{content?.eyebrow ?? "Curated Collections"}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-text">
              {content?.heading ?? "Shop by Category"}
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base leading-7 text-muted">
              {content?.description ??
                "Explore our consciously crafted bamboo collections designed for every corner of your home."}
            </p>
          </div>

          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-primary/20 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-text shadow-xs transition-colors hover:border-primary hover:bg-leaf/40 sm:self-auto"
          >
            <span>Explore All</span>
            <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 5-Column Responsive Category Cards Grid */}
        <div className="grid gap-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => {
            const IconComponent = category.icon;
            const targetUrl = `/shop?category=${encodeURIComponent(category.slug)}`;

            return (
              <Link
                key={category.name}
                href={targetUrl}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-primary/10 bg-white p-3.5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-primary/30"
              >
                <div>
                  {/* Category Image Area */}
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#f5f1eb]">
                    {/* Item count badge */}
                    <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-primary shadow-xs backdrop-blur-xs">
                      {category.count}
                    </span>

                    {category.image ? (
                      <CmsImageSlot
                        image={category.image}
                        alt={category.name}
                        label={`${category.name} image`}
                        className="h-full w-full rounded-xl border-0"
                        imageClassName="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center bg-[linear-gradient(135deg,#f8efe3,#fffaf1_52%,#e3d4bd)] transition-transform duration-500 group-hover:scale-105">
                        <div className="mb-2 grid h-12 w-12 place-items-center rounded-full bg-white/80 text-primary shadow-xs">
                          <IconComponent className="h-6 w-6 stroke-[1.5]" />
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary/70">
                          {category.name}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Category Info */}
                  <div className="pt-3.5 pb-1">
                    <h3 className="font-serif text-lg font-medium text-text transition-colors group-hover:text-primary">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs text-muted line-clamp-1">
                      {category.tagline}
                    </p>
                  </div>
                </div>

                {/* Bottom link indicator */}
                <div className="mt-3 flex items-center gap-1.5 pt-2 border-t border-primary/5 text-xs font-semibold text-primary">
                  <span>Shop Collection</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
