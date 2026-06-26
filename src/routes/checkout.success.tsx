import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/checkout/success")({
  validateSearch: z.object({ order: z.string().optional() }),
  head: () => ({ meta: [{ title: "Order confirmed — ApnaStore" }] }),
  component: Success,
});

function Success() {
  const { order } = Route.useSearch();
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
      <h1 className="mt-6 font-serif text-4xl">Thank you for your order</h1>
      <p className="mt-3 text-muted-foreground">
        We've received your order{order ? ` (${order.slice(0, 8)})` : ""} and will email you when it ships.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button asChild>
          <Link to="/account">View orders</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/shop">Keep shopping</Link>
        </Button>
      </div>
    </div>
  );
}
