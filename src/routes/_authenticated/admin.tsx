import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { useServerFn } from "@tanstack/react-start";
import { grantSelfAdmin } from "@/lib/admin.functions";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin — ApnaStore" }] }),
  component: AdminLayout,
});

function AdminLayout() {
  const { isAdmin, user } = useAuth();
  const location = useLocation();
  const claim = useServerFn(grantSelfAdmin);
  const m = useMutation({
    mutationFn: () => claim(),
    onSuccess: () => {
      toast.success("You're now an admin. Reload to continue.");
      setTimeout(() => window.location.reload(), 800);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-3xl">Admin access required</h1>
        <p className="mt-3 text-muted-foreground">
          {user?.email} doesn't have admin privileges yet.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          If no admin exists for this store, you can claim it now.
        </p>
        <Button className="mt-6" onClick={() => m.mutate()} disabled={m.isPending}>
          {m.isPending ? "Claiming…" : "Claim admin"}
        </Button>
      </div>
    );
  }

  const tabs = [
    { to: "/admin/products", label: "Products" },
    { to: "/admin/orders", label: "Orders" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-serif text-4xl">Admin</h1>
      <nav className="mt-6 flex gap-1 border-b border-border">
        {tabs.map((t) => {
          const active = location.pathname.startsWith(t.to);
          return (
            <Link
              key={t.to}
              to={t.to}
              className={cn(
                "rounded-t-md px-4 py-2 text-sm transition-colors",
                active ? "bg-card text-foreground border border-border border-b-card -mb-px" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-6">
        <Outlet />
      </div>
    </div>
  );
}
