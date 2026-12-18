"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/primitives";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-axon-blue">
          Something Went Wrong
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold text-navy-900">
          We encountered an unexpected error.
        </h1>
        <p className="mt-4 text-[15px] text-body">
          Please try reloading this page. If the issue persists, contact our team.
        </p>
        <div className="mt-8 flex justify-center gap-3.5">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-[4px] bg-axon-blue px-5 py-2.5 font-display text-sm font-semibold text-white hover:bg-axon-blue-dark"
          >
            Try Again
          </button>
        </div>
      </Container>
    </section>
  );
}
