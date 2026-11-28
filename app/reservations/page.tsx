import Link from "next/link";

const reservationTypes = [
  {
    number: "01",
    eyebrow: "TABLE",
    title: "Réserver une table",
    description:
      "Pour une soirée entre amis, un verre après le travail ou simplement profiter de MY PUB.",
    href: "/reservations/table",
    cta: "Réserver une table",
  },
  {
    number: "02",
    eyebrow: "GROUPES & ÉVÉNEMENTS",
    title: "Organiser un événement",
    description:
      "Anniversaire, événement d'entreprise ou soirée de groupe : construisons ensemble votre moment chez MY PUB.",
    href: "/reservations/groupe",
    cta: "Parler de mon événement",
  },
];

export default function ReservationsPage() {
  return (
    <main className="min-h-screen bg-[#0b0a09] text-[#f0e8da]">
      {/* HERO */}
      <section className="relative flex min-h-[72vh] items-end overflow-hidden bg-[#741633] px-5 pb-16 pt-32 sm:px-8 lg:px-12 lg:pb-20">
        {/* Texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Ligne décorative */}
        <div className="absolute left-5 top-24 h-px w-24 bg-[#c17a3d] sm:left-8 lg:left-12" />

        <div className="relative z-10 max-w-6xl">
          <p className="mb-6 text-[9px] font-medium uppercase tracking-[0.28em] text-[#c9a56b]">
            MY PUB · ROUEN
          </p>

          <h1 className="max-w-5xl font-['Bodoni_Moda'] text-[clamp(3.5rem,10vw,8.5rem)] font-medium leading-[0.82] tracking-[-0.055em]">
            Réservations
          </h1>

          <div className="mt-10 flex max-w-2xl items-start gap-5">
            <span className="mt-2 h-px w-12 shrink-0 bg-[#c17a3d]" />

            <p className="max-w-xl text-sm leading-7 text-[#f0e8da]/75 sm:text-base">
              Votre soirée commence ici. Réservez une table ou imaginez un
              événement sur mesure chez MY PUB.
            </p>
          </div>
        </div>

        <div className="absolute bottom-8 right-5 hidden text-[8px] uppercase tracking-[0.25em] text-[#f0e8da]/50 sm:block lg:right-12">
          01 — 02
        </div>
      </section>

      {/* CHOIX */}
      <section className="border-b border-[#f0e8da]/10 bg-[#0b0a09]">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2">
            {reservationTypes.map((item, index) => (
              <article
                key={item.number}
                className={`
                  group relative flex min-h-[520px] flex-col justify-between py-14
                  sm:py-18 lg:min-h-[620px] lg:py-20
                  ${index === 0 ? "lg:border-r lg:border-[#f0e8da]/10 lg:pr-16" : "lg:pl-16"}
                  ${index === 0 ? "border-b border-[#f0e8da]/10 lg:border-b-0" : ""}
                `}
              >
                <div className="flex items-start justify-between">
                  <span className="font-['Bodoni_Moda'] text-5xl font-medium leading-none text-[#c17a3d]/60">
                    {item.number}
                  </span>

                  <span className="text-[8px] uppercase tracking-[0.25em] text-[#f0e8da]/45">
                    {item.eyebrow}
                  </span>
                </div>

                <div>
                  <div className="mb-7 h-px w-16 bg-[#c17a3d] transition-all duration-500 group-hover:w-28" />

                  <h2 className="max-w-xl font-['Bodoni_Moda'] text-4xl font-medium leading-[0.95] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
                    {item.title}
                  </h2>

                  <p className="mt-7 max-w-md text-sm leading-7 text-[#f0e8da]/55">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="
                    mt-12 inline-flex w-fit items-center gap-4
                    border-b border-[#c17a3d]/60 pb-3
                    text-[9px] font-medium uppercase tracking-[0.2em]
                    text-[#f0e8da]
                    transition-colors duration-300
                    hover:border-[#f0e8da]
                    hover:text-[#c17a3d]
                  "
                >
                  <span>{item.cta}</span>

                  <span className="text-base text-[#c17a3d] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INFORMATIONS */}
      <section className="bg-[#f0e8da] px-5 py-20 text-[#151411] sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#741633]">
              Besoin d&apos;une information ?
            </p>

            <h2 className="mt-6 max-w-lg font-['Bodoni_Moda'] text-4xl leading-[0.95] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              Parlons de votre soirée.
            </h2>
          </div>

          <div className="border-t border-[#151411]/15 pt-7">
            <p className="max-w-2xl text-sm leading-7 text-[#151411]/65 sm:text-base">
              Pour une réservation classique ou un événement particulier,
              notre équipe est disponible pour vous accompagner et répondre à
              vos demandes.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-[8px] uppercase tracking-[0.22em] text-[#151411]/45">
                  Adresse
                </p>
                <p className="mt-3 font-['Bodoni_Moda'] text-xl">
                  Place du Vieux-Marché
                  <br />
                  76000 Rouen
                </p>
              </div>

              <div>
                <p className="text-[8px] uppercase tracking-[0.22em] text-[#151411]/45">
                  Téléphone
                </p>
                <a
                  href="tel:0259229876"
                  className="mt-3 block font-['Bodoni_Moda'] text-xl transition-colors hover:text-[#741633]"
                >
                  02 59 22 98 76
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="bg-[#0b0a09] px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-8 border-t border-[#f0e8da]/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-[8px] uppercase tracking-[0.25em] text-[#f0e8da]/40">
            MY PUB · ROUEN · FRANCE
          </p>

          <Link
            href="/"
            className="
              group flex items-center gap-3
              text-[9px] font-medium uppercase tracking-[0.2em]
              text-[#f0e8da]
              transition-colors duration-300
              hover:text-[#c17a3d]
            "
          >
            <span>Retour à l&apos;accueil</span>
            <span className="text-[#c17a3d] transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}