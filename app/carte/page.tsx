import Image from "next/image";
import Link from "next/link";
import { menuCategories } from "@/data/menu";

const categoryGroups = [
  {
    label: "À manger",
    ids: ["tapas", "plats", "desserts", "formule"],
  },
  {
    label: "À boire",
    ids: [
      "cafeterie",
      "eaux",
      "softs",
      "bieres",
      "vins",
      "champagnes",
    ],
  },
  {
    label: "Cocktails",
    ids: [
      "aperitif",
      "mojitos",
      "spritz",
      "cocktails",
      "sours",
      "mules",
      "signature",
      "premium",
      "mocktails",
    ],
  },
  {
    label: "Spiritueux",
    ids: ["whiskies", "rhums", "shooters", "digestifs"],
  },
];

const getCategory = (id: string) =>
  menuCategories.find((category) => category.id === id);

export default function CartePage() {
  return (
    <main className="bg-[#0b0a09] text-[#f0e8da]">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[72vh] overflow-hidden">
        <Image
          src="/images/mypub/visit-interior.jpg"
          alt="MY PUB Rouen"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#0b0a09]/65" />

        <div className="relative z-10 flex min-h-[72vh] items-end px-6 pb-16 sm:px-10 lg:px-16 lg:pb-20">
          <div className="mx-auto w-full max-w-[1400px]">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a56b]">
              MY PUB · ROUEN
            </span>

            <h1 className="mt-6 max-w-5xl font-['Bodoni_Moda'] text-[clamp(4rem,10vw,10rem)] leading-[0.8] tracking-[-0.06em]">
              La
              <br />
              <em>carte.</em>
            </h1>

            <div className="mt-10 max-w-xl border-l border-[#c9a56b]/60 pl-5">
              <p className="text-sm leading-7 text-[#f0e8da]/70 sm:text-base">
                À boire, à partager, à découvrir. Une carte pensée pour
                accompagner chaque moment de la soirée.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CATEGORY NAV
      ========================================================= */}
      <div className="sticky top-0 z-40 border-b border-[#f0e8da]/10 bg-[#0b0a09]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1400px] overflow-x-auto px-6 sm:px-10 lg:px-16">
          <nav className="flex min-w-max items-center gap-7 py-5">
            {categoryGroups.map((group) => (
              <a
  key={group.label}
  href={`#${group.ids[0]}`}
  className="
    text-[9px]
    font-medium
    uppercase
    tracking-[0.2em]
    text-[#f0e8da]/70
    transition-colors duration-300
    hover:text-[#c9a56b]
  "
>
  {group.label}
</a>
            ))}
          </nav>
        </div>
      </div>

      {/* =========================================================
          INTRO
      ========================================================= */}
      <section className="bg-[#741633] px-6 py-20 text-[#ffffff] sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#c4c4c4]">
              À LA CARTE
            </span>

            <h2 className="mt-6 font-['Bodoni_Moda'] text-5xl leading-[0.9] tracking-[-0.04em] sm:text-6xl">
              Prenez le temps
              <br />
              de <em>choisir.</em>
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-[#ffffff] sm:text-lg">
            Des planches à partager aux cocktails signature, des grands
            classiques aux spiritueux soigneusement sélectionnés : la carte
            MY PUB accompagne aussi bien l&apos;apéritif qu&apos;une soirée
            entière.
          </p>
        </div>
      </section>

      {/* =========================================================
          MENU
      ========================================================= */}
      <section className="bg-[#0b0a09] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          {categoryGroups.map((group) => (
            <div key={group.label} className="mb-32 last:mb-0">
              {/* GROUP TITLE */}
              <div className="mb-16 border-b border-[#f0e8da]/15 pb-8">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#c9a56b]">
                  {group.label}
                </span>

                <h2 className="mt-5 font-['Bodoni_Moda'] text-5xl leading-[0.9] tracking-[-0.04em] sm:text-7xl">
                  {group.label === "À manger" && (
                    <>
                      À <em>partager.</em>
                    </>
                  )}

                  {group.label === "À boire" && (
                    <>
                      À <em>siroter.</em>
                    </>
                  )}

                  {group.label === "Cocktails" && (
                    <>
                      À <em>mélanger.</em>
                    </>
                  )}

                  {group.label === "Spiritueux" && (
                    <>
                      À <em>découvrir.</em>
                    </>
                  )}
                </h2>
              </div>

              {/* CATEGORIES */}
              <div className="space-y-28">
                {group.ids.map((id) => {
                  const category = getCategory(id);

                  if (!category) return null;

                  return (
                    <section
                      key={category.id}
                      id={category.id}
                      className="scroll-mt-28"
                    >
                      <div className="mb-8 flex items-end justify-between gap-6">
                        <div>
                          <span className="text-[9px] uppercase tracking-[0.25em] text-[#c9a56b]/70">
                            {String(
                              group.ids.indexOf(category.id) + 1,
                            ).padStart(2, "0")}
                          </span>

                          <h3 className="mt-3 font-['Bodoni_Moda'] text-3xl sm:text-4xl">
                            {category.title}
                          </h3>

                          {category.intro && (
                            <p className="mt-2 text-xs uppercase tracking-[0.12em] text-[#f0e8da]/35">
                              {category.intro}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="border-t border-[#f0e8da]/15">
                        {category.items.map((item) => (
                          <article
                            key={`${category.id}-${item.name}`}
                            className="
                              group
                              grid
                              gap-4
                              border-b
                              border-[#f0e8da]/10
                              py-6
                              sm:grid-cols-[1fr_auto]
                              sm:gap-10
                            "
                          >
                            <div>
                              <h4
                                className="
                                  font-['Bodoni_Moda']
                                  text-xl
                                  leading-tight
                                  text-[#f0e8da]
                                  transition-colors
                                  duration-300
                                  group-hover:text-[#c9a56b]
                                  sm:text-2xl
                                "
                              >
                                {item.name}
                              </h4>

                              {item.description && (
                                <p className="mt-2 max-w-2xl text-xs leading-6 text-[#f0e8da]/45 sm:text-sm">
                                  {item.description}
                                </p>
                              )}
                            </div>

                            <div className="flex items-start sm:justify-end">
                              <span className="font-['Bodoni_Moda'] text-xl text-[#c9a56b] sm:text-2xl">
                                {item.price}
                              </span>
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          IMAGE BREAK
      ========================================================= */}
      <section className="relative min-h-[560px] overflow-hidden">
        <Image
          src="/images/152.jpg"
          alt="Bar MY PUB Rouen"
          fill
          className="object-cover object-[center_40%]"
        />

        <div className="absolute inset-0 bg-[#0b0a09]/55" />

        <div className="relative z-10 flex min-h-[560px] items-center px-6 py-20 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-[1400px]">
            <div className="max-w-2xl">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#c9a56b]">
                L&apos;HEURE DE L&apos;APÉRITIF
              </span>

              <h2 className="mt-6 font-['Bodoni_Moda'] text-5xl leading-[0.9] tracking-[-0.04em] sm:text-7xl">
                Un verre,
                <br />
                <em>et puis un autre.</em>
              </h2>

              <p className="mt-8 max-w-xl text-sm leading-7 text-[#f0e8da]/70 sm:text-base">
                Cocktails classiques, créations signature, spiritueux,
                bières ou vins : laissez-vous guider par vos envies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================= */}
      <section className="bg-[#741633] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-12 lg:flex-row lg:items-end">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#c9a56b]">
              MY PUB · ROUEN
            </span>

            <h2 className="mt-6 font-['Bodoni_Moda'] text-5xl leading-[0.9] tracking-[-0.04em] sm:text-7xl">
              Une table.
              <br />
              <em>Une soirée.</em>
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/reservations"
              className="
                inline-flex items-center justify-center gap-4
                bg-[#c9a56b]
                px-7 py-4
                text-[10px]
                font-medium
                uppercase
                tracking-[0.2em]
                text-[#151411]
                transition-transform duration-300
                hover:-translate-y-1
              "
            >
              RÉSERVER <span>↗</span>
            </Link>

            <Link
              href="/"
              className="
                inline-flex items-center justify-center gap-4
                border border-[#f0e8da]/40
                px-7 py-4
                text-[10px]
                font-medium
                uppercase
                tracking-[0.2em]
                text-[#f0e8da]
                transition-colors duration-300
                hover:border-[#f0e8da]
                hover:bg-[#f0e8da]
                hover:text-[#151411]
              "
            >
              RETOUR À L&apos;ACCUEIL
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}