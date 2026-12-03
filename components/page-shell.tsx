import { ViewTransition } from "react";
import { Footer } from "@/components/footer";
import { MotionScope } from "@/components/motion-scope";

/**
 * Every page's outer wrapper. On navigation the old page settles back and
 * the new one rises through an arch (CSS in globals.css). Lives in each
 * page, not the layout, so header and basket stay put.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="relative bg-ivory">
        <main id="continut" className="relative min-h-dvh overflow-x-clip">
          <MotionScope>
            {children}
            <Footer />
          </MotionScope>
        </main>
      </div>
    </ViewTransition>
  );
}
