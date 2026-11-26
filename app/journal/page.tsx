import { SiteShell } from "@/components/layout/site-shell";
import { CmsImageSlot } from "@/components/ui/cms-image-slot";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { posts as fallbackPosts } from "@/lib/site-data";
import { getBlogPosts } from "@/sanity/lib/content";
import Link from "next/link";

export const revalidate = 0;

export default async function JournalPage() {
  const cmsPosts = await getBlogPosts();

  const displayPosts = cmsPosts?.length
    ? cmsPosts.map((cms, idx) => ({
        slug: cms.slug?.current ?? fallbackPosts[idx % fallbackPosts.length].slug,
        title: cms.title ?? fallbackPosts[idx % fallbackPosts.length].title,
        date: cms.publishedAt
          ? new Date(cms.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
          : fallbackPosts[idx % fallbackPosts.length].date,
        category: cms.category?.title ?? fallbackPosts[idx % fallbackPosts.length].category,
        image: cms.mainImage,
      }))
    : fallbackPosts.map((p) => ({ ...p, image: undefined }));

  const featured = displayPosts[0];
  const list = displayPosts.slice(1);

  return (
    <SiteShell transparentNav>
      <section className="relative -mt-[76px] overflow-hidden bg-cream border-b border-primary/10 min-h-[520px] lg:min-h-[600px] flex items-center">
        {/* Full Hero Background Image */}
        <CmsImageSlot
          image={featured?.image}
          alt="Journal"
          label="Journal hero image from CMS"
          className="absolute inset-0 h-full w-full rounded-none border-0 bg-[radial-gradient(circle_at_70%_55%,#d98e2b_0_12%,transparent_13%),linear-gradient(110deg,#fffaf1_0%,#f3eee3_45%,#d7e2c2_100%)] text-primary/45"
          imageClassName="h-full w-full object-cover object-center"
        />

        {/* Top scrim for transparent navbar text clarity */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cream/50 via-cream/15 to-transparent pointer-events-none" />

        {/* Subtle gradient overlay to keep text legible without washing out the hero image */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream/65 via-cream/30 to-transparent max-w-2xl pointer-events-none" />

        {/* Hero Content */}
        <Container className="relative z-10 pt-36 pb-14 sm:pt-42 sm:pb-18 lg:pt-46 lg:pb-20">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-cream/95 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary shadow-xs border border-primary/20 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>Journal & Stories</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-text max-w-2xl">
              Chronicles of mindful living
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-8 text-text/80">
              Care guides, sustainability notes, and thoughtful perspectives on craft, living spaces, and natural materials.
            </p>
          </div>
        </Container>
      </section>

      <Section compact>
        <Container>
          {featured ? (
            <Link href={`/journal/${featured.slug}`} className="grid gap-6 rounded-2xl border border-primary/15 bg-primary p-6 sm:p-8 text-white lg:grid-cols-[1fr_1.2fr] shadow-xs hover:shadow-md transition-shadow">
              <div className="flex flex-col justify-between">
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Featured Story</p>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-tight font-normal">{featured.title}</h2>
                </div>
                <p className="mt-6 text-xs sm:text-sm text-white/80">{featured.date}</p>
              </div>
              <CmsImageSlot image={featured.image} alt={featured.title} label="Featured post image from CMS" className="min-h-64 rounded-xl border-white/20 bg-white/10 text-white/80" />
            </Link>
          ) : null}

          <div className="mt-10 flex flex-wrap gap-2">
            {["All", "Care Guides", "Sustainability", "Behind the Scenes"].map((item, idx) => (
              <button
                key={item}
                className={idx === 0
                  ? "rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white shadow-xs"
                  : "rounded-full border border-primary/20 bg-white px-5 py-2 text-xs font-medium text-text hover:bg-leaf/40 shadow-xs transition-colors"
                }
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((post) => (
              <Link className="group flex flex-col justify-between rounded-2xl border border-primary/10 bg-white p-4 shadow-xs hover:shadow-md transition-all duration-200" href={`/journal/${post.slug}`} key={post.slug}>
                <div>
                  <CmsImageSlot image={post.image} alt={post.title} label="Post image from CMS" className="aspect-[4/3] min-h-0 rounded-xl" />
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-primary">{post.category}</p>
                  <h3 className="mt-2 text-base font-semibold text-text group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                </div>
                <p className="mt-4 text-xs text-muted">{post.date}</p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </SiteShell>
  );
}
