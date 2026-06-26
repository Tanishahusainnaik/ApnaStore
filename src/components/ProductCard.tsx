import { Link } from "@tanstack/react-router";
import { formatPrice } from "@/lib/format";

type Props = {
  slug: string;
  name: string;
  price_cents: number;
  image_url: string | null;
};

export function ProductCard({ slug, name, price_cents, image_url }: Props) {
  return (
    <Link
      to="/product/$slug"
      params={{ slug }}
      className="group block"
    >
      <div className="aspect-[4/5] overflow-hidden rounded-md bg-muted">
        {image_url ? (
          <img
            src={image_url}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            No image
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-2">
        <h3 className="font-serif text-base">{name}</h3>
        <span className="text-sm text-muted-foreground">{formatPrice(price_cents)}</span>
      </div>
    </Link>
  );
}
