import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

const productQuery = (slug: string) =>
  queryOptions({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("id, slug, name, description, price_cents, image_url, stock, categories(name, slug)")
        .eq("slug", slug)
        .eq("active", true)
        .maybeSingle();
      if (error) throw error;
      if (!data) throw notFound();
      return data;
    },
  });

export const Route = createFileRoute("/product/$slug")({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(productQuery(params.slug)),
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug} — ApnaStore` },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-serif text-3xl">Product not found</h1>
      <Link to="/shop" className="mt-4 inline-block text-sm text-primary underline">
        Back to shop
      </Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(slug));
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-6 text-sm text-muted-foreground">
        <Link to="/shop" className="hover:text-primary">Shop</Link>
        {product.categories && (
          <>
            {" / "}
            <Link to="/shop" search={{ category: product.categories.slug }} className="hover:text-primary">
              {product.categories.name}
            </Link>
          </>
        )}
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="aspect-[4/5] overflow-hidden rounded-lg bg-muted">
          {product.image_url && (
            <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
          )}
        </div>

        <div className="md:pt-6">
          <h1 className="font-serif text-4xl">{product.name}</h1>
          <p className="mt-3 text-xl text-muted-foreground">{formatPrice(product.price_cents)}</p>

          {product.description && (
            <p className="mt-8 leading-relaxed text-foreground/80">{product.description}</p>
          )}

          <div className="mt-10 flex items-center gap-4">
            <div className="flex items-center rounded-md border border-border">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-3 hover:bg-muted"
                aria-label="Decrease"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                className="p-3 hover:bg-muted"
                aria-label="Increase"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button
              size="lg"
              className="flex-1"
              disabled={product.stock <= 0}
              onClick={() => {
                add(
                  {
                    id: product.id,
                    slug: product.slug,
                    name: product.name,
                    price_cents: product.price_cents,
                    image_url: product.image_url,
                  },
                  qty,
                );
                toast.success(`${product.name} added to cart`);
              }}
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              {product.stock <= 0 ? "Sold out" : "Add to cart"}
            </Button>
          </div>

          <p className="mt-6 text-xs text-muted-foreground">
            {product.stock > 0 ? `${product.stock} in stock` : "Currently unavailable"}
          </p>
        </div>
      </div>
    </div>
  );
}
