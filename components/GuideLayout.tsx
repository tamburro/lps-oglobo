import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

type GuideLayoutProps = {
  slug: string;
  titulo: string;
  angulo: string;
  oferta: string;
  stack: string[];
  eventos: string[];
  children: React.ReactNode;
};

export function GuideSection({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">
        {titulo}
      </h2>
      <div className="space-y-3 text-[15px] leading-relaxed text-neutral-700">
        {children}
      </div>
    </section>
  );
}

export default function GuideLayout({
  slug,
  titulo,
  angulo,
  oferta,
  stack,
  eventos,
  children,
}: GuideLayoutProps) {
  return (
    <main className={`${inter.className} min-h-screen bg-white text-neutral-900`}>
      <div className="mx-auto max-w-2xl px-6 py-14 md:py-20">
        <nav className="mb-10 flex items-center justify-between text-sm">
          <Link
            href={`/${slug}`}
            className="font-medium text-neutral-900 underline underline-offset-4 hover:no-underline"
          >
            ← Ver a landing page
          </Link>
          <Link href="/" className="text-neutral-400 hover:text-neutral-700">
            Índice do kit
          </Link>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
          Guia de construção
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">{titulo}</h1>

        <dl className="mt-6 grid gap-4 rounded-lg border border-neutral-200 bg-neutral-50 p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-neutral-500">Ângulo de CRO</dt>
            <dd className="mt-0.5 text-neutral-900">{angulo}</dd>
          </div>
          <div>
            <dt className="font-semibold text-neutral-500">Oferta</dt>
            <dd className="mt-0.5 text-neutral-900">{oferta}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-semibold text-neutral-500">Stack da página</dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-neutral-200/70 px-2.5 py-0.5 text-xs font-medium text-neutral-700"
                >
                  {s}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        {children}

        <GuideSection titulo="Eventos instrumentados">
          <ul className="list-disc space-y-1 pl-5 font-mono text-[13px]">
            {eventos.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <p className="text-sm text-neutral-500">
            Todos via <code>track()</code> → <code>dataLayer.push</code>,
            prontos para GTM. Variações de CTA levam <code>data-variant</code>.
          </p>
        </GuideSection>

        <footer className="mt-14 border-t border-neutral-200 pt-6 text-xs leading-relaxed text-neutral-400">
          Protótipo de conversão / portfólio. Preços e textos legais são
          placeholders a confirmar antes de qualquer uso real.
        </footer>
      </div>
    </main>
  );
}
