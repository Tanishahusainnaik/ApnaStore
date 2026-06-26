import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-2xl">ApnaStore</p>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            India's everything store. Quality products, trusted brands, delivered to your doorstep.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/shop" className="hover:text-primary">All products</Link></li>
            <li><Link to="/shop" search={{ category: "mobiles" }} className="hover:text-primary">Mobiles</Link></li>
            <li><Link to="/shop" search={{ category: "electronics" }} className="hover:text-primary">Electronics</Link></li>
            <li><Link to="/shop" search={{ category: "fashion" }} className="hover:text-primary">Fashion</Link></li>
            <li><Link to="/shop" search={{ category: "home-kitchen" }} className="hover:text-primary">Home & Kitchen</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Account</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/auth" className="hover:text-primary">Sign in</Link></li>
            <li><Link to="/account" className="hover:text-primary">Orders</Link></li>
            <li><Link to="/cart" className="hover:text-primary">Cart</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} ApnaStore All rights reserved.
        </div>
      </div>
    </footer>
  );
}
