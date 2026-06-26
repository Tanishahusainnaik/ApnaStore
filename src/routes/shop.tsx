import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard } from "@/components/ProductCard";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  category: z.string().optional(),
  q: z.string().optional(),
});

const categoriesQuery = queryOptions({
  queryKey: ["categories"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("categories")
      .select("id, name, slug")
      .order("name");
    if (error) throw error;
    return data ?? [];
  },
});

const productsQuery = (category?: string, q?: string) =>
  queryOptions({
    queryKey: ["products", { category: category ?? null, q: q ?? null }],
    queryFn: async () => {
      let query = supabase
        .from("products")
        .select("id, slug, name, price_cents, image_url, categories!inner(slug)")
        .eq("active", true)
        .order("created_at", { ascending: false });
      if (category) query = query.eq("categories.slug", category);
      if (q) query = query.ilike("name", `%${q}%`);
      const { data, error } = await query;
      if (error) throw error;
      return data ?? [];
    },
  });

export const Route = createFileRoute("/shop")({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ category: search.category, q: search.q }),
  loader: ({ context, deps }) => {
    context.queryClient.ensureQueryData(categoriesQuery);
    context.queryClient.ensureQueryData(productsQuery(deps.category, deps.q));
  },
  head: () => ({
    meta: [
      { title: "Shop — ApnaStore" },
      { name: "description", content: "Browse ApnaStore's full collection of apparel, accessories, and home goods." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { category, q } = Route.useSearch();
  const { data: categories } = useSuspenseQuery(categoriesQuery);
  const { data: products } = useSuspenseQuery(productsQuery(category, q));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {category ? categories.find((c) => c.slug === category)?.name ?? "Shop" : "Shop"}
        </p>
        <h1 className="mt-2 font-serif text-4xl">All products</h1>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          to="/shop"
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm transition-colors",
            !category ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary",
          )}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            to="/shop"
            search={{ category: c.slug }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              category === c.slug
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:border-primary",
            )}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      )}
    </div>
  );
}
