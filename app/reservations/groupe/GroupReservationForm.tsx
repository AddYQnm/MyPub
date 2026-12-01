"use client";

import { FormEvent, useEffect, useState } from "react";
import { Field, inputClass, labelClass } from "../_components/form-ui";

const EVENT_TYPES = [
  { value: "anniversaire", label: "Anniversaire" },
  { value: "entreprise", label: "Entreprise" },
  { value: "autre", label: "Autre événement" },
];

type Status = "idle" | "loading" | "success" | "error";

export default function GroupReservationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [eventType, setEventType] = useState("");
  const [typeError, setTypeError] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!eventType) {
      setTypeError(true);
      return;
    }

    setStatus("loading");
    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch("/api/reservation/groupe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, eventType }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border-t border-[#f0e8da]/15 pt-10">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#c9a56b]">
          Demande envoyée
        </p>
        <h3 className="mt-5 font-['Bodoni_Moda'] text-4xl leading-[0.95] tracking-[-0.035em]">
          Merci, parlons-en vite.
        </h3>
        <p className="mt-6 max-w-md text-sm leading-7 text-[#f0e8da]/60">
          Notre équipe revient vers vous rapidement pour échanger sur votre
          événement. Pour une demande urgente, appelez-nous au{" "}
          <a
            href="tel:0259229876"
            className="text-[#c9a56b] underline-offset-4 hover:underline"
          >
            02 59 22 98 76
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border-t border-[#f0e8da]/15 pt-8">
      {/* Honeypot anti-spam */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {/* TYPE */}
      <fieldset>
        <legend className={labelClass}>Type d&apos;événement *</legend>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {EVENT_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              aria-pressed={eventType === t.value}
              onClick={() => {
                setEventType(t.value);
                setTypeError(false);
              }}
              className={`
                h-12 border text-[11px] uppercase tracking-[0.15em]
                transition-colors duration-200
                ${
                  eventType === t.value
                    ? "border-[#c17a3d] bg-[#c17a3d] text-[#151411]"
                    : "border-[#f0e8da]/20 text-[#f0e8da] hover:border-[#c17a3d]"
                }
              `}
            >
              {t.label}
            </button>
          ))}
        </div>

        {typeError && (
          <p role="alert" className="mt-3 text-xs text-[#e08a8a]">
            Merci de choisir un type d&apos;événement.
          </p>
        )}
      </fieldset>

      {/* DATE / HEURE */}
      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <Field id="date" label="Date souhaitée" type="date" min={today} required />
        <Field id="time" label="Heure souhaitée" type="time" required />
      </div>

      {/* PERSONNES */}
      <div className="mt-10">
        <Field
          id="guests"
          label="Nombre de personnes"
          type="number"
          inputMode="numeric"
          min={1}
          placeholder="Ex. 25"
          required
        />
      </div>

      {/* COORDONNÉES */}
      <div className="mt-14 border-t border-[#f0e8da]/10 pt-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#c17a3d]">
          Vos coordonnées
        </p>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <Field
            id="name"
            label="Nom et prénom"
            autoComplete="name"
            placeholder="Votre nom"
            required
          />

          {eventType === "entreprise" ? (
            <Field
              id="company"
              label="Entreprise"
              autoComplete="organization"
              placeholder="Nom de l'entreprise"
              required
            />
          ) : (
            <Field
              id="phone"
              label="Téléphone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="06 00 00 00 00"
              required
            />
          )}
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {eventType === "entreprise" && (
            <Field
              id="phone"
              label="Téléphone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="06 00 00 00 00"
              required
            />
          )}
          <Field
            id="email"
            label="E-mail"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="vous@exemple.fr"
            required
          />
        </div>
      </div>

      {/* MESSAGE */}
      <div className="mt-14 border-t border-[#f0e8da]/10 pt-8">
        <label htmlFor="message" className={labelClass}>
          Parlez-nous de votre événement *
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Décrivez votre projet, vos envies, vos besoins particuliers…"
          className={`${inputClass} resize-none leading-7`}
        />
      </div>

      {/* ERREUR */}
      {status === "error" && (
        <p
          role="alert"
          className="mt-8 border border-[#e08a8a]/40 px-4 py-3 text-sm text-[#e08a8a]"
        >
          Une erreur est survenue. Réessayez ou appelez-nous au 02 59 22 98 76.
        </p>
      )}

      {/* BOUTON */}
      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-5 text-[#f0e8da]/45">
          Votre demande sera envoyée à l&apos;équipe MY PUB. Nous reviendrons
          vers vous pour échanger sur votre événement.
        </p>

        <button
          type="submit"
          disabled={status === "loading"}
          className="
            group inline-flex h-14 w-full items-center justify-center gap-4
            border border-[#c17a3d] px-7
            text-[11px] font-medium uppercase tracking-[0.2em] text-[#f0e8da]
            transition-all duration-300
            hover:bg-[#c17a3d] hover:text-[#151411]
            disabled:cursor-wait disabled:opacity-60
            sm:w-auto
          "
        >
          <span>{status === "loading" ? "Envoi…" : "Envoyer ma demande"}</span>
          <span
            aria-hidden
            className="text-sm text-[#c17a3d] transition-colors duration-300 group-hover:text-[#151411]"
          >
            ↗
          </span>
        </button>
      </div>
    </form>
  );
}