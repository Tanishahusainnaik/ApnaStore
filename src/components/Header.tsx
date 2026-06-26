import { Link } from "@tanstack/react-router";
import { ShoppingBag, User as UserIcon, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export function Header() {
  const { count } = useCart();
  const { user, isAdmin } = useAuth();
  const [open, setOpen] = useState(false);

  const navLinks = (
    <>
      <Link
        to="/"
        onClick={() => setOpen(false)}
        className="text-sm tracking-wide hover:text-primary transition-colors"
        activeOptions={{ exact: true }}
        activeProps={{ className: "text-primary" }}
      >
        Home
      </Link>
      <Link
        to="/shop"
        onClick={() => setOpen(false)}
        className="text-sm tracking-wide hover:text-primary transition-colors"
        activeProps={{ className: "text-primary" }}
      >
        Shop
      </Link>
      {isAdmin && (
        <Link
          to="/admin"
          onClick={() => setOpen(false)}
          className="text-sm tracking-wide hover:text-primary transition-colors"
          activeProps={{ className: "text-primary" }}
        >
          Admin
        </Link>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="font-serif text-2xl tracking-tight">
          ApnaStore
        </Link>

        <nav className="hidden items-center gap-8 md:flex">{navLinks}</nav>

        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="icon">
            <Link to={user ? "/account" : "/auth"} aria-label="Account">
              <UserIcon className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="relative">
            <Link to="/cart" aria-label="Cart">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-medium text-primary-foreground">
                  {count}
                </span>
              )}
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-border bg-background px-6 py-6 md:hidden">
          {navLinks}
        </nav>
      )}
    </header>
  );
}
