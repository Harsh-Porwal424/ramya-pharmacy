"use client";

import { useEffect } from "react";
import { RotateCcw, TriangleAlert } from "lucide-react";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { CallButton } from "@/components/ui/CallButton";

export default function RouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Local logging only — no error reporting service is configured.
    console.error(error);
  }, [error]);

  return (
    <section role="alert" className="container-page flex flex-col items-center py-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-700">
        <TriangleAlert className="h-8 w-8" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-3xl font-bold">Something went wrong</h1>
      <p className="mt-3 max-w-md text-body">
        This section could not be displayed. Please try again — if the problem continues, call us and we&apos;ll
        help directly.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className={buttonClasses("primary")}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again
        </button>
        <ButtonLink href="/" variant="outline">
          Go to home
        </ButtonLink>
        <CallButton variant="leaf" />
      </div>
    </section>
  );
}
