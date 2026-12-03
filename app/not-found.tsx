import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="bg-dawn toile grid min-h-[80svh] place-items-center px-6 pt-[var(--header-h)] text-center">
        <div>
          <p className="t-script text-6xl text-gold">Ups…</p>
          <h1 className="t-h1 mt-4">
            Pagina asta s-a <em className="gild">vândut</em>.
          </h1>
          <p className="t-lead mt-5 text-cocoa-soft">Nu am găsit-o, dar vitrina e plină.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/produse" className="btn btn-primary">
              Vezi vitrina
            </Link>
            <Link href="/" className="btn btn-ghost">
              Acasă
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
