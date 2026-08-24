import Link from "next/link";
import { JetBrains_Mono } from "next/font/google";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

export default function Home() {
  return (
    <div
      className={`${mono.variable} relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6 py-16 font-[family-name:var(--font-mono)]`}
    >
      {/* líneas sutiles de fondo */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, #0B7A3B 0px, #0B7A3B 1px, transparent 1px, transparent 3px)",
        }}
      />

      <main className="relative w-full max-w-xl">
        <div className="rounded-md border border-[#D6E6DC] bg-white shadow-[0_1px_20px_-4px_rgba(11,122,59,0.15)]">
          {/* barra superior tipo ventana de terminal */}
          <div className="flex items-center gap-2 border-b border-[#D6E6DC] bg-[#F5FAF6] px-4 py-3 rounded-t-md">
            <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
            <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
            <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
            <span className="ml-3 text-xs text-[#6B8F79]">
              root@beneficiarios: ~
            </span>
          </div>

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            <p className="text-sm text-[#6B8F79]">
              <span className="text-[#0B7A3B] font-medium">root@sistema</span>
              <span className="text-[#6B8F79]">:~$</span> whoami
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B7A3B]">
              Beneficiarios<span className="animate-pulse">_</span>
            </h1>

            <p className="mt-8 text-sm text-[#6B8F79]">
              <span className="text-[#0B7A3B] font-medium">root@sistema</span>
              <span className="text-[#6B8F79]">:~$</span> cat bienvenida.txt
            </p>
            <p className="mt-2 max-w-md text-sm leading-6 text-[#2B3B33]">
              Bienvenido al sistema oficial de administración de
              beneficiarios. Registre, actualice, consulte y elimine
              información de forma segura y ordenada.
            </p>

            <p className="mt-8 text-sm text-[#6B8F79]">
              <span className="text-[#0B7A3B] font-medium">root@sistema</span>
              <span className="text-[#6B8F79]">:~$</span> ./acceder.sh
            </p>

            <Link
              href="/beneficiarios"
              className="group mt-4 inline-flex items-center gap-2 rounded border border-[#0B7A3B] px-6 py-3 text-sm font-semibold text-[#0B7A3B] transition-all hover:bg-[#0B7A3B] hover:text-white hover:shadow-[0_0_16px_0_rgba(11,122,59,0.35)]"
            >
              [ Acceder al sistema ]
            </Link>
          </div>

          {/* pie */}
          <div className="border-t border-[#D6E6DC] px-6 py-3 sm:px-10">
            <span className="text-[11px] tracking-wide text-[#8FAF9C]">
              # registro · consulta · actualización · eliminación
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}