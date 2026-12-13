import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Paulo te amo" },
  description: "Paulo te amo",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Paulo te amo",
    description: "Paulo te amo",
  },
  twitter: {
    title: "Paulo te amo",
    description: "Paulo te amo",
  },
};

export default function PauloTeAmoPage() {
  return (
    <section className="min-h-[65vh] flex flex-col items-center justify-center text-center px-4 py-16 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="h-80 w-80 opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(244, 63, 94, 0.55) 0%, rgba(244, 63, 94, 0) 70%)",
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-14 w-14 motion-safe:animate-pulse"
          fill="#f43f5e"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
          Paulo te amo
        </h1>
      </div>
    </section>
  );
}
