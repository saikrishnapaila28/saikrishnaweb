import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-dvh bg-paper text-ink flex items-center justify-center p-6">
      <div className="surface-well p-8 sm:p-12 max-w-md w-full space-y-6">
        <p className="text-sm font-medium text-accent">Error 404</p>

        <h1 className="font-display text-4xl font-semibold text-ink">
          Page not found
        </h1>

        <p className="text-base text-ink-soft leading-relaxed">
          The page you are looking for does not exist or has moved.
        </p>

        <div className="pt-2">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Return to portfolio</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
