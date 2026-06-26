import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { placeOrder } from "@/lib/orders.functions";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — ApnaStore" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove, subtotalCents, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const place = useServerFn(placeOrder);

  const mutation = useMutation({
    mutationFn: async () =>
      place({
        data: {
          items: items.map((i) => ({ product_id: i.id, quantity: i.quantity })),
        },
      }),
    onSuccess: (order) => {
      clear();
      toast.success("Order placed");
      navigate({ to: "/checkout/success", search: { order: order.id } });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-4xl">Your cart is empty</h1>
        <p className="mt-3 text-muted-foreground">Find something you love.</p>
        <Button asChild className="mt-8">
          <Link to="/shop">Browse the shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl">Cart</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 py-5">
              <Link
                to="/product/$slug"
                params={{ slug: item.slug }}
                className="h-24 w-20 flex-shrink-0 overflow-hidden rounded-md bg-muted"
              >
                {item.image_url && (
                  <img src={item.image_url} alt={item.name} className="h-full w-full object-cover" />
                )}
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-3">
                  <div>
                    <Link to="/product/$slug" params={{ slug: item.slug }} className="font-serif text-lg hover:text-primary">
                      {item.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{formatPrice(item.price_cents)}</p>
                  </div>
                  <button
                    onClick={() => remove(item.id)}
                    className="text-muted-foreground hover:text-destructive"
                    aria-label="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-md border border-border">
                    <button onClick={() => setQty(item.id, item.quantity - 1)} className="p-2 hover:bg-muted">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button onClick={() => setQty(item.id, item.quantity + 1)} className="p-2 hover:bg-muted">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="text-sm font-medium">{formatPrice(item.price_cents * item.quantity)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-lg border border-border bg-card p-6">
          <h2 className="font-serif text-xl">Summary</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>{formatPrice(subtotalCents)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd>Calculated at next step</dd>
            </div>
            <div className="border-t border-border pt-3 flex justify-between text-base font-medium">
              <dt>Total</dt>
              <dd>{formatPrice(subtotalCents)}</dd>
            </div>
          </dl>

          {user ? (
            <Button
              className="mt-6 w-full"
              size="lg"
              disabled={mutation.isPending}
              onClick={() => mutation.mutate()}
            >
              {mutation.isPending ? "Placing order…" : "Place order"}
            </Button>
          ) : (
            <Button asChild className="mt-6 w-full" size="lg">
              <Link to="/auth" search={{ redirect: "/cart" }}>Sign in to check out</Link>
            </Button>
          )}
          <p className="mt-3 text-xs text-muted-foreground">
            Demo checkout. Payments can be wired up next.
          </p>
        </aside>
      </div>
    </div>
  );
}
