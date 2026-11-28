import Link from "next/link";

export default function GroupReservationPage() {
  return (
    <main className="min-h-screen bg-[#0b0a09] text-[#f0e8da]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#741633] px-5 pb-16 pt-32 sm:px-8 lg:px-12 lg:pb-20">
        <div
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
              group mb-14 inline-flex items-center gap-3
              text-[8px] font-medium uppercase
              tracking-[0.22em] text-[#f0e8da]/60
              transition-colors duration-300
              hover:text-[#f0e8da]
            "
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Retour aux réservations
          </Link>

          <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-[#c9a56b]">
            MY PUB · GROUPES & ÉVÉNEMENTS
          </p>

          <h1 className="mt-6 max-w-5xl font-['Bodoni_Moda'] text-[clamp(3.5rem,9vw,7.5rem)] font-medium leading-[0.82] tracking-[-0.055em]">
            Votre événement.
            <br />
            Notre terrain.
          </h1>

          <div className="mt-10 flex max-w-2xl items-start gap-5">
            <span className="mt-2 h-px w-12 shrink-0 bg-[#c17a3d]" />

            <p className="text-sm leading-7 text-[#f0e8da]/70">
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
            <div className="bg-[#0b0a09] p-8 sm:p-10">
              <span className="font-['Bodoni_Moda'] text-4xl text-[#c17a3d]">
                01
              </span>

              <h2 className="mt-12 font-['Bodoni_Moda'] text-3xl">
                Anniversaire
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#f0e8da]/45">
                Réunissez vos proches et profitez d&apos;un cadre pensé pour
                partager un vrai moment.
              </p>
            </div>

            <div className="bg-[#0b0a09] p-8 sm:p-10">
              <span className="font-['Bodoni_Moda'] text-4xl text-[#c17a3d]">
                02
              </span>

              <h2 className="mt-12 font-['Bodoni_Moda'] text-3xl">
                Entreprise
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#f0e8da]/45">
                Afterwork, soirée d&apos;équipe ou événement professionnel :
                construisez votre soirée avec MY PUB.
              </p>
            </div>

            <div className="bg-[#0b0a09] p-8 sm:p-10">
              <span className="font-['Bodoni_Moda'] text-4xl text-[#c17a3d]">
                03
              </span>

              <h2 className="mt-12 font-['Bodoni_Moda'] text-3xl">
                Autre événement
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#f0e8da]/45">
                Vous avez une autre idée ? Décrivez-nous votre projet et nous
                étudierons votre demande.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FORMULAIRE */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            {/* INTRO */}
            <div>
              <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#c17a3d]">
                Parlons de votre projet
              </p>

              <h2 className="mt-5 max-w-sm font-['Bodoni_Moda'] text-4xl leading-[0.95] tracking-[-0.035em] sm:text-5xl">
                Imaginez votre événement avec nous.
              </h2>

              <p className="mt-7 max-w-sm text-sm leading-7 text-[#f0e8da]/45">
                Plus nous en savons sur votre projet, plus nous pourrons vous
                proposer une expérience adaptée.
              </p>

              <div className="mt-12 border-t border-[#f0e8da]/10 pt-6">
                <p className="text-[8px] uppercase tracking-[0.22em] text-[#f0e8da]/35">
                  Contact direct
                </p>

                <a
                  href="tel:0259229876"
                  className="mt-3 block font-['Bodoni_Moda'] text-xl transition-colors hover:text-[#c17a3d]"
                >
                  02 59 22 98 76
                </a>
              </div>
            </div>

            {/* FORM */}
            <form className="border-t border-[#f0e8da]/15 pt-8">
              {/* TYPE */}
              <div>
                <label
                  htmlFor="eventType"
                  className="text-[8px] font-medium uppercase tracking-[0.22em] text-[#f0e8da]/45"
                >
                  Type d&apos;événement *
                </label>

                <select
                  id="eventType"
                  name="eventType"
                  required
                  defaultValue=""
                  className="
                    mt-3 w-full appearance-none
                    border-b border-[#f0e8da]/20
                    bg-transparent px-0 py-4
                    text-sm text-[#f0e8da]
                    outline-none
                    transition-colors duration-300
                    focus:border-[#c17a3d]
                  "
                >
                  <option value="" disabled className="bg-[#0b0a09]">
                    Sélectionner
                  </option>

                  <option value="anniversaire" className="bg-[#0b0a09]">
                    Anniversaire
                  </option>

                  <option value="entreprise" className="bg-[#0b0a09]">
                    Entreprise
                  </option>

                  <option value="autre" className="bg-[#0b0a09]">
                    Autre événement
                  </option>
                </select>
              </div>

              {/* DATE / HEURE */}
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="date"
                    className="text-[8px] font-medium uppercase tracking-[0.22em] text-[#f0e8da]/45"
                  >
                    Date souhaitée *
                  </label>

                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    className="
                      mt-3 w-full border-b border-[#f0e8da]/20
                      bg-transparent px-0 py-4
                      text-sm text-[#f0e8da]
                      outline-none
                      transition-colors duration-300
                      focus:border-[#c17a3d]
                    "
                  />
                </div>

                <div>
                  <label
                    htmlFor="time"
                    className="text-[8px] font-medium uppercase tracking-[0.22em] text-[#f0e8da]/45"
                  >
                    Heure souhaitée *
                  </label>

                  <input
                    id="time"
                    name="time"
                    type="time"
                    required
                    className="
                      mt-3 w-full border-b border-[#f0e8da]/20
                      bg-transparent px-0 py-4
                      text-sm text-[#f0e8da]
                      outline-none
                      transition-colors duration-300
                      focus:border-[#c17a3d]
                    "
                  />
                </div>
              </div>

              {/* PERSONNES */}
              <div className="mt-10">
                <label
                  htmlFor="guests"
                  className="text-[8px] font-medium uppercase tracking-[0.22em] text-[#f0e8da]/45"
                >
                  Nombre de personnes *
                </label>

                <input
                  id="guests"
                  name="guests"
                  type="number"
                  min="1"
                  required
                  placeholder="Ex. 25"
                  className="
                    mt-3 w-full border-b border-[#f0e8da]/20
                    bg-transparent px-0 py-4
                    text-sm text-[#f0e8da]
                    placeholder:text-[#f0e8da]/20
                    outline-none
                    transition-colors duration-300
                    focus:border-[#c17a3d]
                  "
                />
              </div>

              {/* COORDONNÉES */}
              <div className="mt-14 border-t border-[#f0e8da]/10 pt-8">
                <p className="text-[8px] uppercase tracking-[0.22em] text-[#c17a3d]">
                  Vos coordonnées
                </p>

                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="text-[8px] font-medium uppercase tracking-[0.22em] text-[#f0e8da]/45"
                    >
                      Nom et prénom *
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Votre nom"
                      className="
                        mt-3 w-full border-b border-[#f0e8da]/20
                        bg-transparent px-0 py-4
                        text-sm text-[#f0e8da]
                        placeholder:text-[#f0e8da]/20
                        outline-none
                        transition-colors duration-300
                        focus:border-[#c17a3d]
                      "
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="text-[8px] font-medium uppercase tracking-[0.22em] text-[#f0e8da]/45"
                    >
                      Entreprise
                    </label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Nom de l'entreprise"
                      className="
                        mt-3 w-full border-b border-[#f0e8da]/20
                        bg-transparent px-0 py-4
                        text-sm text-[#f0e8da]
                        placeholder:text-[#f0e8da]/20
                        outline-none
                        transition-colors duration-300
                        focus:border-[#c17a3d]
                      "
                    />
                  </div>
                </div>

                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="text-[8px] font-medium uppercase tracking-[0.22em] text-[#f0e8da]/45"
                    >
                      Téléphone *
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="06 00 00 00 00"
                      className="
                        mt-3 w-full border-b border-[#f0e8da]/20
                        bg-transparent px-0 py-4
                        text-sm text-[#f0e8da]
                        placeholder:text-[#f0e8da]/20
                        outline-none
                        transition-colors duration-300
                        focus:border-[#c17a3d]
                      "
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="text-[8px] font-medium uppercase tracking-[0.22em] text-[#f0e8da]/45"
                    >
                      E-mail *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="vous@exemple.fr"
                      className="
                        mt-3 w-full border-b border-[#f0e8da]/20
                        bg-transparent px-0 py-4
                        text-sm text-[#f0e8da]
                        placeholder:text-[#f0e8da]/20
                        outline-none
                        transition-colors duration-300
                        focus:border-[#c17a3d]
                      "
                    />
                  </div>
                </div>
              </div>

              {/* MESSAGE */}
              <div className="mt-14 border-t border-[#f0e8da]/10 pt-8">
                <label
                  htmlFor="message"
                  className="text-[8px] font-medium uppercase tracking-[0.22em] text-[#f0e8da]/45"
                >
                  Parlez-nous de votre événement *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  required
                  placeholder="Décrivez votre projet, vos envies, vos besoins particuliers..."
                  className="
                    mt-4 w-full resize-none
                    border-b border-[#f0e8da]/20
                    bg-transparent px-0 py-4
                    text-sm leading-7 text-[#f0e8da]
                    placeholder:text-[#f0e8da]/20
                    outline-none
                    transition-colors duration-300
                    focus:border-[#c17a3d]
                  "
                />
              </div>

              {/* BOUTON */}
              <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-[8px] leading-5 text-[#f0e8da]/30">
                  Votre demande sera envoyée à l&apos;équipe MY PUB. Nous
                  reviendrons vers vous pour échanger sur votre événement.
                </p>

                <button
                  type="submit"
                  className="
                    group inline-flex w-fit items-center gap-4
                    border border-[#c17a3d]
                    px-7 py-4
                    text-[8px] font-medium uppercase
                    tracking-[0.2em]
                    text-[#f0e8da]
                    transition-all duration-300
                    hover:bg-[#c17a3d]
                    hover:text-[#151411]
                  "
                >
                  <span>Envoyer ma demande</span>

                  <span className="text-sm text-[#c17a3d] transition-colors duration-300 group-hover:text-[#151411]">
                    ↗
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* BAS DE PAGE */}
      <section className="border-t border-[#f0e8da]/10 px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[8px] uppercase tracking-[0.25em] text-[#f0e8da]/30">
            MY PUB · ROUEN · FRANCE
          </span>

          <Link
            href="/reservations/table"
            className="
              group inline-flex items-center gap-3
              text-[8px] uppercase tracking-[0.22em]
              text-[#f0e8da]/45
              transition-colors duration-300
              hover:text-[#c17a3d]
            "
          >
            <span>Réserver une table</span>
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}