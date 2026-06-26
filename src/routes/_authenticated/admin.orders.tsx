import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listAllOrders, updateOrderStatus } from "@/lib/admin.functions";
import { formatPrice } from "@/lib/format";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/orders")({
  component: AdminOrders,
});

const STATUSES = ["pending", "paid", "shipped", "cancelled"] as const;

function AdminOrders() {
  const qc = useQueryClient();
  const fetchAll = useServerFn(listAllOrders);
  const update = useServerFn(updateOrderStatus);

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["admin", "orders"],
    queryFn: () => fetchAll(),
  });

  const m = useMutation({
    mutationFn: (vars: { id: string; status: typeof STATUSES[number] }) =>
      update({ data: vars }),
    onSuccess: () => {
      toast.success("Updated");
      qc.invalidateQueries({ queryKey: ["admin", "orders"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <h2 className="font-serif text-2xl">Orders</h2>
      {isLoading ? (
        <p className="mt-4 text-sm text-muted-foreground">Loading…</p>
      ) : orders.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No orders yet.</p>
      ) : (
        <ul className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
          {orders.map((o) => (
            <li key={o.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <p className="font-medium">#{o.id.slice(0, 8)}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(o.created_at).toLocaleString()}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {o.order_items?.map((i) => `${i.quantity}× ${i.product_name}`).join(", ")}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <p className="font-medium">{formatPrice(o.total_cents)}</p>
                <select
                  className="rounded-md border border-input bg-background px-2 py-1 text-sm"
                  value={o.status}
                  onChange={(e) =>
                    m.mutate({ id: o.id, status: e.target.value as typeof STATUSES[number] })
                  }
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
