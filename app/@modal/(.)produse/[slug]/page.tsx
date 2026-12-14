import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/catalog/product-detail";
import { listedProducts, productBySlug } from "@/lib/catalog";

/*
 * A product opened from inside the site: shown as a card over the current
 * page, with the product's own URL. Reload or a shared link shows the full
 * page (app/produse/[slug]). The card frame is in ../layout.tsx, so it
 * stays open while the guest swipes from one product to the next.
 */
export function generateStaticParams() {
  return listedProducts.map((p) => ({ slug: p.slug }));
}

export { generateMetadata } from "@/app/produse/[slug]/page";

export default async function ProductModal({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  return <ProductDetail product={product} inSheet />;
}
