import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/catalog/product-detail";
import { ProductSheet } from "@/components/catalog/product-sheet";
import { PRODUCTS, productBySlug, productHref } from "@/lib/catalog";

/*
 * A product opened from inside the site: shown as a card over the current
 * page, with the product's own URL. Reload or a shared link shows the full
 * page (app/produse/[slug]).
 */
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export { generateMetadata } from "@/app/produse/[slug]/page";

export default async function ProductModal({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  return (
    <ProductSheet href={productHref(product.slug)}>
      <ProductDetail product={product} inSheet />
    </ProductSheet>
  );
}
