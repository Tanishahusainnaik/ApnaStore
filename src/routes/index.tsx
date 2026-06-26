import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const featuredQuery = queryOptions({
  queryKey: ["products", "featured"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("products")
      .select("id, slug, name, price_cents, image_url")
      .eq("active", true)
      .eq("featured", true)
      .limit(4);
    if (error) throw error;
    return data ?? [];
  },
});

const CATEGORY_TILES = [
  { slug: "mobiles", label: "Mobiles", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80" },
  { slug: "electronics", label: "Electronics", img: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=80" },
  { slug: "fashion", label: "Fashion", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80" },
  { slug: "home-kitchen", label: "Home & Kitchen", img: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80" },
  { slug: "beauty", label: "Beauty", img: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=600&q=80" },
  { slug: "appliances", label: "Appliances", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80" },
  { slug: "grocery", label: "Grocery", img: "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=600&q=80" },
  { slug: "books", label: "Books", img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ApnaStore — India's everything store" },
      {
        name: "description",
        content:
          "Shop mobiles, electronics, fashion, home, beauty, appliances, grocery and books at unbeatable prices.",
      },
      { property: "og:title", content: "ApnaStore" },
      {
        property: "og:description",
        content: "India's everything store — mobiles, fashion, home and more.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(featuredQuery),
  component: Index,
});

function Index() {
  const { data: featured } = useSuspenseQuery(featuredQuery);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Big savings · Free delivery across India
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-6xl">
              Everything you love, delivered to your door.
            </h1>
            <p className="mt-5 max-w-md text-muted-foreground">
              From the latest smartphones to daily groceries — explore lakhs of products at the best
              prices in India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/shop">
                  Shop now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/shop" search={{ category: "mobiles" }}>Browse mobiles</Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted md:aspect-[5/6]">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80"
              alt="Shop everything online"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Shop by category
        </p>
        <h2 className="mt-2 font-serif text-3xl">Explore the store</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {CATEGORY_TILES.map((c) => (
            <Link
              key={c.slug}
              to="/shop"
              search={{ category: c.slug }}
              className="group relative block aspect-square overflow-hidden rounded-lg"
            >
              <img
                src={c.img}
                alt={c.label}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-3 left-3 font-serif text-lg text-white">
                {c.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Trending
            </p>
            <h2 className="mt-2 font-serif text-3xl">Top picks this week</h2>
          </div>
          <Link to="/shop" className="text-sm text-muted-foreground hover:text-primary">
            View all →
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </section>
    </div>
  );
}
