import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { CmsImageSlot } from "@/components/ui/cms-image-slot";
import { Container } from "@/components/ui/container";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { Section } from "@/components/ui/section";
import { ReelsSection } from "@/components/home/reels-section";
import { HomeProductCard } from "@/components/home/home-product-card";
import type { Product } from "@/lib/site-data";
import { products } from "@/lib/site-data";
import { getHomePageContent } from "@/sanity/lib/content";
import { Leaf, ShieldCheck, House, Truck, ArrowRight } from "lucide-react";

export const revalidate = 0;

const featureIcons = [Leaf, ShieldCheck, House, Truck];

const features = [
  { title: "Sustainable", text: "& Eco-Friendly" },
  { title: "Durable", text: "& Long Lasting" },
  { title: "Modern Aesthetics", text: "for Your Home" },
  { title: "Fast & Reliable", text: "Shipping" },
];

const testimonials = [
  {
    quote:
      "Beautiful quality and so well made! The bamboo mug is now my everyday favorite. It feels natural, looks stunning and is super durable.",
    name: "Priya S.",
    place: "Mumbai, India",
  },
  {
    quote:
      "I love how minimal and elegant everything looks. The storage canisters are perfect for my kitchen. Great quality and fast shipping too!",
    name: "Arjun M.",
    place: "Bangalore, India",
  },
  {
    quote:
      "Finally, home essentials that are both stylish and sustainable. The cutting board is my absolute favorite. Highly recommend VANA!",
    name: "Neha T.",
    place: "Delhi, India",
  },
];

export default async function Home() {
  const content = await getHomePageContent();
  const hero = content?.hero;
  const featureItems = content?.featureStrip?.length
    ? content.featureStrip.map((item) => ({ title: item.title ?? "", text: item.description ?? "" }))
    : features;
  const story = content?.storyTeaser;
  const testimonialItems = content?.testimonials?.length
    ? content.testimonials.map((item) => ({ quote: item.quote ?? "", name: item.name ?? "Customer", place: "VANA Customer" }))
    : testimonials;
  const newsletter = content?.newsletterCta;

  return (
    <SiteShell transparentNav>
      <section className="relative -mt-[76px] overflow-hidden bg-cream border-b border-primary/10 min-h-[520px] lg:min-h-[600px] flex items-center">
        {/* Full Hero Section Background Image */}
        <CmsImageSlot
          image={hero?.image}
          alt={hero?.heading ?? "VANA bamboo homeware"}
          label="Hero image from CMS"
          className="absolute inset-0 h-full w-full rounded-none border-0"
          imageClassName="h-full w-full object-cover object-right lg:object-center"
        />

        {/* Top scrim for transparent navbar text clarity */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cream/50 via-cream/15 to-transparent pointer-events-none" />

        {/* Subtle gradient overlay to keep text legible without washing out the hero image */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream/65 via-cream/30 to-transparent max-w-2xl pointer-events-none" />

        {/* Hero Text Content */}
        <Container className="relative z-10 pt-36 pb-14 sm:pt-42 sm:pb-18 lg:pt-46 lg:pb-20">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-cream/95 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary shadow-xs border border-primary/20 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{hero?.eyebrow ?? "Bamboo Homeware"}</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-text max-w-2xl">
              {hero?.heading ?? "Bamboo, shaped for everyday life"}
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-8 text-text/80">
              {hero?.description ??
                "Thoughtfully designed bamboo home essentials that bring natural beauty, durability and calm to your everyday spaces."}
            </p>
            <Button
              className="mt-8 h-12 rounded-full px-8 text-sm font-semibold bg-primary hover:bg-primary/90 text-white shadow-xs inline-flex items-center gap-2"
              href={hero?.primaryCta?.href ?? "/shop"}
            >
              <span>{hero?.primaryCta?.label ?? "Shop Home Essentials"}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-y border-primary/10 bg-leaf/70">
        <Container className="grid gap-0 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {featureItems.map((item, index) => {
            const IconComponent = featureIcons[index % featureIcons.length];
            return (
              <div
                className="flex items-center gap-4 px-6 py-3 lg:border-r lg:border-primary/20 last:lg:border-r-0"
                key={item.title}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-primary">
                  <IconComponent className="h-14 w-14 stroke-[1.3]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text">{item.title}</p>
                  <p className="text-sm text-text/80">{item.text}</p>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      <Section className="bg-cream">
        <Container>
          {/* Two-column intro header */}
          <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                Our Products
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-text">
                The soothing feeling of bamboo
              </h2>
            </div>
            <div>
              <p className="text-sm sm:text-base leading-7 text-muted">
                Each piece is thoughtfully crafted from sustainably sourced bamboo — bringing warmth, texture and natural elegance into your everyday spaces. Designed to last, made to be loved.
              </p>
              <Button
                href="/shop"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-white shadow-xs hover:bg-primary/90"
              >
                <span>All Products</span>
              </Button>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((product, idx) => (
              <HomeProductCard key={product.slug} product={product} index={idx} />
            ))}
          </div>
        </Container>
      </Section>

      <Section compact className="bg-cream">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            {/* Left: Image */}
            <div className="overflow-hidden rounded-2xl">
              <CmsImageSlot
                image={story?.image}
                alt={story?.heading ?? "VANA bamboo story"}
                label="Story image from CMS"
                className="min-h-[320px] max-h-[400px] w-full rounded-2xl border-0 bg-[linear-gradient(135deg,#234729,#4b7b41_45%,#afc879)] text-white/75"
                imageClassName="h-full w-full object-cover object-center"
              />
            </div>

            {/* Right: Text */}
            <div className="flex flex-col justify-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                Our Story
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-text">
                {story?.heading ?? "Pure by design, Kind to the planet."}
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-7 text-muted">
                {story?.description ??
                  "At VANA, we believe in a simpler, greener tomorrow. Our bamboo homeware is crafted with care — combining natural materials, timeless design and a commitment to a more sustainable lifestyle."}
              </p>
              <div className="mt-8">
                <Button
                  href={story?.primaryCta?.href ?? "/about"}
                  variant="secondary"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-primary/30 bg-transparent px-7 text-sm font-medium text-text hover:bg-primary/5"
                >
                  <span>{story?.primaryCta?.label ?? "Learn More"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-cream">
        <Container>
          {/* Section header */}
          <div className="mb-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Testimonials
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-text">
              What our customers say
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-7 text-muted">
              Real homes. Real stories. Loved by many.
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid gap-5 md:grid-cols-3">
            {testimonialItems.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-primary/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                {/* Quote */}
                <p className="text-sm leading-7 text-muted/90 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-6 flex items-center gap-3">
                  {/* Avatar */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-leaf text-sm font-bold text-primary">
                    {item.name.slice(0, 1)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-none text-text">{item.name}</p>
                    <p className="mt-1 text-xs text-muted">{item.place}</p>
                    {/* Stars */}
                    <div className="mt-1.5 flex items-center gap-0.5">
                      {"★★★★★".split("").map((star, i) => (
                        <span key={i} className={i < 4 ? "text-amber-400 text-xs" : "text-amber-200 text-xs"}>
                          {star}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section compact className="bg-cream">
          <div className="relative min-h-[440px] lg:min-h-[480px] overflow-hidden rounded-none bg-primary/20 px-8 py-20 sm:py-24 lg:py-28 text-center text-white flex items-center justify-center">
            <CmsImageSlot
              image={newsletter?.image}
              alt={newsletter?.heading ?? "VANA bamboo promise"}
              label="CTA background image from CMS"
              className="absolute inset-0 h-full w-full rounded-none border-0"
              imageClassName="object-cover"
            />
            <div className="absolute inset-0 bg-black/35" />
            <div className="relative z-10 mx-auto max-w-5xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-white/90">Our Promise</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-white">
                {newsletter?.heading ?? "A greener home, a brighter future."}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-8 text-white/90">
                {newsletter?.description ?? "Sustainable bamboo. Thoughtfully designed. Made for everyday life."}
              </p>
              <Button className="mt-9 h-12 px-9 text-sm font-semibold bg-accent hover:bg-text text-white inline-flex items-center gap-2 rounded-full shadow-xs" href={newsletter?.primaryCta?.href ?? "/shop"}>
                <span>{newsletter?.primaryCta?.label ?? "Shop Now"}</span>
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
      </Section>

      {/* Reels Section - Below CTA and above Footer */}
      <ReelsSection content={content?.reelsSection} />
    </SiteShell>
  );
}
