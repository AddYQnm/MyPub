import Link from "next/link";
import ReservationForm from "./ReservationForm";

export const metadata = {
  title: "Réserver une table · MY PUB",
  description:
    "Réservez votre table chez MY PUB à Rouen. Indiquez la date, l'heure et le nombre de personnes, notre équipe confirme votre demande.",
};

export default function TableReservationPage() {
  return (
    <main className="min-h-screen bg-[#0b0a09] text-[#f0e8da]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#741633] px-5 pb-16 pt-32 sm:px-8 lg:px-12 lg:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative mx-auto max-w-[1500px]">
          <Link
            href="/reservations"
            className="
              group mb-12 inline-flex items-center gap-3
              text-[11px] font-medium uppercase
              tracking-[0.2em] text-[#f0e8da]/70
              transition-colors duration-300
              hover:text-[#f0e8da]
            "
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Retour aux réservations
          </Link>

          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#c9a56b]">
            MY PUB · TABLE
          </p>

          <h1 className="mt-6 max-w-4xl font-['Bodoni_Moda'] text-[clamp(3.25rem,9vw,7.5rem)] font-medium leading-[0.85] tracking-[-0.05em]">
            Réserver
            <br />
            une table.
          </h1>

          <div className="mt-10 flex max-w-xl items-start gap-5">
            <span className="mt-3 h-px w-12 shrink-0 bg-[#c17a3d]" />

            <p className="text-sm leading-7 text-[#f0e8da]/75 sm:text-base">
              Indiquez-nous les détails de votre soirée. Votre demande sera
              transmise à notre équipe par e-mail.
            </p>
          </div>
        </div>
      </section>

      {/* FORMULAIRE */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            {/* INTRO */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#c17a3d]">
                Votre demande
              </p>

              <h2 className="mt-5 max-w-sm font-['Bodoni_Moda'] text-4xl leading-[0.95] tracking-[-0.035em] sm:text-5xl">
                Quelques informations suffisent.
              </h2>

              <p className="mt-7 max-w-sm text-sm leading-7 text-[#f0e8da]/60">
                Remplissez le formulaire et notre équipe vous répondra pour
                confirmer votre réservation.
              </p>

              <div className="mt-10 border-t border-[#f0e8da]/10 pt-6 lg:mt-12">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#f0e8da]/50">
                  Besoin d&apos;aide ?
                </p>

                <a
                  href="tel:0259229876"
                  className="mt-3 block font-['Bodoni_Moda'] text-2xl transition-colors hover:text-[#c17a3d]"
                >
                  02 59 22 98 76
                </a>
              </div>
            </div>

            {/* FORM */}
            <ReservationForm />
          </div>
        </div>
      </section>

      {/* BAS DE PAGE */}
      <section className="border-t border-[#f0e8da]/10 px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#f0e8da]/50">
            MY PUB · ROUEN · FRANCE
          </span>

          <Link
            href="/reservations/groupe"
            className="
              group inline-flex items-center gap-3
              text-[11px] uppercase tracking-[0.2em]
              text-[#f0e8da]/60
              transition-colors duration-300
              hover:text-[#c17a3d]
            "
          >
            <span>Organiser un événement</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}