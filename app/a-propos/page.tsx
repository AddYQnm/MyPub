import Image from "next/image";
import Link from "next/link";

const experiences = [
  {
    number: "01",
    title: "Se retrouver",
    text: "Un verre après le travail, une soirée entre amis ou simplement l'envie de profiter du moment. MY PUB est avant tout un lieu où l'on vient se retrouver.",
  },
  {
    number: "02",
    title: "Partager",
    text: "Des cocktails, des spiritueux, des planches à partager et une atmosphère pensée pour rester autour de la table un peu plus longtemps.",
  },
  {
    number: "03",
    title: "Faire durer la soirée",
    text: "Un match, une partie de billard, une soirée à thème ou simplement l'ambiance du lieu. Ici, la soirée ne se résume jamais à un simple verre.",
  },
];

const experiencesMyPub = [
  {
    number: "01",
    title: "Cocktails",
    text: "Des classiques aux créations maison, une carte pensée pour les curieux comme pour les habitués.",
  },
  {
    number: "02",
    title: "Rhums & whiskys",
    text: "Une sélection de plus de 40 références pour découvrir, déguster ou simplement trouver son verre.",
  },
  {
    number: "03",
    title: "À partager",
    text: "Des planches chaudes et froides imaginées pour accompagner les verres et prolonger l'apéritif.",
  },
  {
    number: "04",
    title: "Billard & sport",
    text: "Des moments de jeu, les grands rendez-vous sportifs et une ambiance qui évolue au fil de la soirée.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#0b0a09] text-[#f0e8da]">
      {/* HERO */}
      <section className="relative flex min-h-[78vh] items-end overflow-hidden">
        <Image
          src="/images/mypub/visit-interior.jpg"
          alt="Intérieur de MY PUB à Rouen"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#0b0a09]/55" />

        <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 pb-16 sm:px-10 lg:px-16 lg:pb-20">
          <div className="max-w-5xl">
            <span className="mb-6 block text-[10px] uppercase tracking-[0.3em] text-[#c9a56b]">
              À PROPOS DE MY PUB
            </span>

            <h1 className="font-['Bodoni_Moda'] text-[clamp(4rem,10vw,10rem)] leading-[0.82] tracking-[-0.055em]">
              Plus qu&apos;un
              <br />
              <em>bar.</em>
            </h1>

            <div className="mt-10 max-w-xl border-l border-[#c9a56b]/60 pl-5">
              <p className="text-sm leading-7 text-[#f0e8da]/75 sm:text-base">
                Un lieu vivant au cœur de Rouen, pensé pour les verres qui
                s&apos;éternisent, les conversations qui durent et les soirées
                dont on se souvient.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-[#f0e8da] px-6 py-24 text-[#151411] sm:px-10 lg:px-16 lg:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#741633]">
              01 — L&apos;HISTOIRE
            </span>

            <p className="mt-8 font-['Bodoni_Moda'] text-4xl leading-none sm:text-5xl">
              Une adresse
              <br />
              <em>qui compte.</em>
            </p>
          </div>

          <div className="max-w-3xl">
            <p className="text-xl leading-9 sm:text-2xl sm:leading-10">
              Fondé en 2010, MY PUB s&apos;est installé au cœur du Vieux-Marché
              de Rouen avec une idée simple : créer un endroit où l&apos;on
              vient autant pour boire un verre que pour passer un bon moment.
            </p>

            <p className="mt-8 text-base leading-8 text-[#151411]/65">
              Au fil des années, le lieu a construit son identité autour de
              l&apos;hospitalité, de la diversité et du plaisir d&apos;être
              ensemble. Cocktails, spiritueux, planches à partager, billard,
              grands rendez-vous sportifs ou soirées à thème : MY PUB évolue
              avec ses visiteurs tout en gardant la même envie de faire de
              chaque passage un vrai moment.
            </p>
          </div>
        </div>
      </section>

      {/* IMAGE + TEXT */}
      <section className="grid min-h-[700px] lg:grid-cols-2">
        <div className="relative min-h-[500px] overflow-hidden">
          <Image
            src="/images/152.jpg"
            alt="L'équipe derrière le bar de MY PUB"
            fill
            className="object-cover object-[center_45%]"
          />
        </div>

        <div className="flex items-center bg-[#741633] px-8 py-20 sm:px-12 lg:px-20">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#c9a56b]">
              L&apos;ESPRIT MY PUB
            </span>

            <h2 className="mt-8 font-['Bodoni_Moda'] text-5xl leading-[0.95] tracking-[-0.04em] sm:text-6xl">
              Un endroit où
              <br />
              <em>la soirée commence.</em>
            </h2>

            <p className="mt-8 text-base leading-8 text-[#f0e8da]/75">
              MY PUB n&apos;est pas seulement une adresse où l&apos;on
              commande un verre. C&apos;est un endroit où l&apos;on arrive
              parfois pour une heure et où l&apos;on reste finalement toute la
              soirée.
            </p>

            <p className="mt-5 text-base leading-8 text-[#f0e8da]/75">
              L&apos;ambiance, la lumière, la musique, le comptoir et les
              rencontres participent tous à cette sensation. Celle d&apos;un
              lieu vivant, chaleureux et suffisamment libre pour que chacun
              puisse y passer sa propre soirée.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#0b0a09] px-6 py-24 sm:px-10 lg:px-16 lg:py-36">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#c9a56b]">
                02 — NOTRE MANIÈRE DE RECEVOIR
              </span>

              <h2 className="mt-8 font-['Bodoni_Moda'] text-5xl leading-[0.95] tracking-[-0.04em] sm:text-6xl">
                Trois mots.
                <br />
                <em>Une ambiance.</em>
              </h2>
            </div>

            <div className="divide-y divide-[#f0e8da]/15 border-t border-[#f0e8da]/15">
              {experiences.map((item) => (
                <div
                  key={item.number}
                  className="grid gap-5 py-8 sm:grid-cols-[80px_220px_1fr] sm:items-start"
                >
                  <span className="text-[10px] tracking-[0.2em] text-[#c9a56b]">
                    {item.number}
                  </span>

                  <h3 className="font-['Bodoni_Moda'] text-3xl">
                    {item.title}
                  </h3>

                  <p className="max-w-xl text-sm leading-7 text-[#f0e8da]/60">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="bg-[#f0e8da] px-6 py-24 text-[#151411] sm:px-10 lg:px-16 lg:py-36">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-10 border-b border-[#151411]/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#741633]">
                03 — L&apos;EXPÉRIENCE
              </span>

              <h2 className="mt-6 max-w-3xl font-['Bodoni_Moda'] text-5xl leading-[0.9] tracking-[-0.04em] sm:text-7xl">
                Chacun vient pour
                <br />
                <em>sa raison.</em>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#151411]/60">
              Un verre, un repas, une partie, un match ou simplement l&apos;envie
              de sortir. MY PUB rassemble plusieurs façons de profiter d&apos;une
              même adresse.
            </p>
          </div>

          <div className="mt-16 grid border-t border-[#151411]/15 sm:grid-cols-2 lg:grid-cols-4">
            {experiencesMyPub.map((item) => (
              <article
                key={item.number}
                className="border-b border-[#151411]/15 px-0 py-10 sm:border-r sm:px-8 lg:min-h-[300px] lg:px-8"
              >
                <span className="text-[10px] tracking-[0.2em] text-[#741633]">
                  {item.number}
                </span>

                <h3 className="mt-16 font-['Bodoni_Moda'] text-3xl">
                  {item.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#151411]/60">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TERRACE / PLACE */}
      <section className="relative min-h-[650px] overflow-hidden">
        <Image
          src="/images/mypub/terrasse.png"
          alt="Ambiance de MY PUB à Rouen"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#0b0a09]/50" />

        <div className="relative z-10 flex min-h-[650px] items-end px-6 py-16 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-[1400px]">
            <div className="max-w-2xl">
           

              <h2 className="mt-6 font-['Bodoni_Moda'] text-5xl leading-[0.9] tracking-[-0.04em] sm:text-7xl">
                Au cœur du
                <br />
                <em>Vieux-Marché.</em>
              </h2>

              <p className="mt-8 max-w-xl text-base leading-8 text-[#f0e8da]/75">
                À quelques pas du centre historique de Rouen, MY PUB prend
                place au 12 Place du Vieux-Marché. Une adresse centrale pour
                commencer la soirée, la poursuivre et parfois la terminer.
              </p>

              <Link
                href="/reservations"
                className="mt-10 inline-flex items-center gap-4 border border-[#c9a56b] px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-[#f0e8da] transition-colors duration-300 hover:bg-[#c9a56b] hover:text-[#151411]"
              >
                RÉSERVER <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#741633] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-12 lg:flex-row lg:items-end">
          <div>
           

            <h2 className="mt-6 max-w-4xl font-['Bodoni_Moda'] text-5xl leading-[0.9] tracking-[-0.04em] sm:text-7xl">
              Votre soirée
              <br />
              <em>commence ici.</em>
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/reservations"
              className="inline-flex items-center justify-center gap-4 bg-[#c9a56b] px-7 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#151411] transition-transform duration-300 hover:-translate-y-1"
            >
              RÉSERVER <span>↗</span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-4 border border-[#f0e8da]/40 px-7 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#f0e8da] transition-colors duration-300 hover:border-[#f0e8da] hover:bg-[#f0e8da] hover:text-[#151411]"
            >
              RETOUR À L&apos;ACCUEIL
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}