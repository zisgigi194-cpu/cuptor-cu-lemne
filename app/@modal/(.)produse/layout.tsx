import { ProductSheet } from "@/components/catalog/product-sheet";

/* The product card frame. Kept here, above [slug], so swiping to the next product swaps only the content. */
export default function ProductModalLayout({ children }: { children: React.ReactNode }) {
  return <ProductSheet>{children}</ProductSheet>;
}
