import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/catalog/product-detail";
import { PageShell } from "@/components/page-shell";
import { PRICES_FINAL, categoryById, listedProducts, photoSrc, productBySlug, productHref } from "@/lib/catalog";
import { site } from "@/lib/site";

/* One page per product: shareable, indexable, built at deploy time. */
export function generateStaticParams() {
  return listedProducts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = productBySlug((await params).slug);
  if (!product) return {};
  const category = categoryById(product.category);
  return {
    title: `${product.name} · ${category.label}`,
    description: `${product.description} Comandați pe WhatsApp și ridicați din ${site.address.street}, ${site.address.city}.`,
    alternates: { canonical: productHref(product.slug) },
    openGraph: {
      title: `${product.name} · ${site.name}`,
      description: product.description,
      images: product.photos.slice(0, 3).map((p) => ({ url: photoSrc(p), width: 2000, height: 1333, alt: product.name })),
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = productBySlug((await params).slug);
  if (!product) notFound();
  const category = categoryById(product.category);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description,
      image: product.photos.map((p) => `${site.url}${photoSrc(p)}`),
      category: category.label,
      brand: { "@type": "Brand", name: site.name },
      /* Prices go to Google only once they are real (see lib/catalog.ts). */
      ...(PRICES_FINAL
        ? {
            offers: {
              "@type": "Offer",
              price: (product.price / 100).toFixed(2),
              priceCurrency: "RON",
              availability: "https://schema.org/InStoreOnly",
              url: `${site.url}${productHref(product.slug)}`,
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Produse", item: `${site.url}/produse` },
        { "@type": "ListItem", position: 2, name: category.label, item: `${site.url}/produse?categorie=${category.id}` },
        { "@type": "ListItem", position: 3, name: product.name },
      ],
    },
  ];

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-dawn pt-[calc(var(--header-h)+1.75rem)]">
        <div className="mx-auto max-w-[76rem] px-5 md:px-10">
          <nav aria-label="Unde vă aflați" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-cocoa-soft">
            <Link href="/produse" className="inline-flex items-center gap-1 hover:text-cocoa">
              <ChevronLeft className="size-4" aria-hidden="true" />
              Produse
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={`/produse?categorie=${category.id}`} className="hover:text-cocoa">
              {category.label}
            </Link>
          </nav>
          <ProductDetail product={product} />
        </div>
      </div>
    </PageShell>
  );
}
