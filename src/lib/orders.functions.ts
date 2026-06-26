import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const placeOrderInput = z.object({
  items: z
    .array(
      z.object({
        product_id: z.string().uuid(),
        quantity: z.number().int().min(1).max(99),
      }),
    )
    .min(1),
});

export const placeOrder = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => placeOrderInput.parse(data))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;

    const ids = data.items.map((i) => i.product_id);
    const { data: products, error: prodErr } = await supabase
      .from("products")
      .select("id, name, price_cents, stock, active")
      .in("id", ids);
    if (prodErr) throw new Error(prodErr.message);
    if (!products || products.length !== ids.length) {
      throw new Error("Some products are no longer available");
    }

    let total = 0;
    const lines = data.items.map((line) => {
      const p = products.find((x) => x.id === line.product_id)!;
      if (!p.active) throw new Error(`${p.name} is no longer available`);
      if (p.stock < line.quantity) throw new Error(`${p.name} only has ${p.stock} in stock`);
      total += p.price_cents * line.quantity;
      return {
        product_id: p.id,
        product_name: p.name,
        unit_price_cents: p.price_cents,
        quantity: line.quantity,
      };
    });

    const { data: order, error: orderErr } = await supabase
      .from("orders")
      .insert({ user_id: userId, total_cents: total, status: "pending" })
      .select("id")
      .single();
    if (orderErr || !order) throw new Error(orderErr?.message ?? "Could not create order");

    const { error: itemsErr } = await supabase
      .from("order_items")
      .insert(lines.map((l) => ({ ...l, order_id: order.id })));
    if (itemsErr) throw new Error(itemsErr.message);

    return { id: order.id, total_cents: total };
  });

export const listMyOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data, error } = await supabase
      .from("orders")
      .select("id, status, total_cents, created_at, order_items(product_name, quantity, unit_price_cents)")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });
