import Link from "next/link";
import GroupReservationForm from "./GroupReservationForm";

export const metadata = {
  title: "Groupes & événements · MY PUB",
  description:
    "Anniversaire, événement d'entreprise ou soirée de groupe à Rouen : partagez-nous votre projet, l'équipe MY PUB revient vers vous.",
};

const EVENTS = [
  {
    n: "01",
    title: "Anniversaire",
    text: "Réunissez vos proches et profitez d'un cadre pensé pour partager un vrai moment.",
  },
  {
    n: "02",
    title: "Entreprise",
    text: "Afterwork, soirée d'équipe ou événement professionnel : construisez votre soirée avec MY PUB.",
  },
  {
    n: "03",
    title: "Autre événement",
    text: "Vous avez une autre idée ? Décrivez-nous votre projet et nous étudierons votre demande.",
  },
];

export default function GroupReservationPage() {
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
            MY PUB · GROUPES &amp; ÉVÉNEMENTS
          </p>

          <h1 className="mt-6 max-w-5xl font-['Bodoni_Moda'] text-[clamp(3rem,9vw,7.5rem)] font-medium leading-[0.85] tracking-[-0.05em]">
            Votre événement.
            <br />
            Notre terrain.
          </h1>

          <div className="mt-10 flex max-w-2xl items-start gap-5">
            <span className="mt-3 h-px w-12 shrink-0 bg-[#c17a3d]" />

            <p className="text-sm leading-7 text-[#f0e8da]/75 sm:text-base">
              Anniversaire, événement d&apos;entreprise ou soirée de groupe :
              partagez-nous votre projet et notre équipe reviendra vers vous.
            </p>
          </div>
        </div>
      </section>

      {/* TYPES D'ÉVÉNEMENTS */}
      <section className="border-b border-[#f0e8da]/10 px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-px bg-[#f0e8da]/10 md:grid-cols-3">
            {EVENTS.map((e) => (
              <div key={e.n} className="bg-[#0b0a09] p-8 sm:p-10">
                <span className="font-['Bodoni_Moda'] text-4xl text-[#c17a3d]">
                  {e.n}
                </span>

                <h2 className="mt-10 font-['Bodoni_Moda'] text-3xl md:mt-12">
                  {e.title}
                </h2>

                <p className="mt-5 text-sm leading-7 text-[#f0e8da]/60">
                  {e.text}
                </p>
              </div>
            ))}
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
                Parlons de votre projet
              </p>

              <h2 className="mt-5 max-w-sm font-['Bodoni_Moda'] text-4xl leading-[0.95] tracking-[-0.035em] sm:text-5xl">
                Imaginez votre événement avec nous.
              </h2>

              <p className="mt-7 max-w-sm text-sm leading-7 text-[#f0e8da]/60">
                Plus nous en savons sur votre projet, plus nous pourrons vous
                proposer une expérience adaptée.
              </p>

              <div className="mt-10 border-t border-[#f0e8da]/10 pt-6 lg:mt-12">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#f0e8da]/50">
                  Contact direct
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
            <GroupReservationForm />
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
            href="/reservations/table"
            className="
              group inline-flex items-center gap-3
              text-[11px] uppercase tracking-[0.2em]
              text-[#f0e8da]/60
              transition-colors duration-300
              hover:text-[#c17a3d]
            "
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            <span>Réserver une table</span>
          </Link>
        </div>
      </section>
    </main>
  );
}