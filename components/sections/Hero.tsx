
"use client";

import { motion, useReducedMotion } from "motion/react";
import Button from "@/components/ui/Button";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="accueil"
      className="
        hero-screen
        relative
        isolate
        flex
        min-h-[100svh]
        flex-col
        items-center
        justify-between
        overflow-hidden
        bg-[#080706]
        px-6
        py-12
        text-[#f0e8da]
        sm:px-10
      "
    >
      {/* IMAGE / LUMIÈRE D'AMBIANCE */}
      <motion.div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          -z-10
          bg-[radial-gradient(ellipse_at_50%_45%,rgba(150,76,32,0.12),transparent_65%)]
        "
        initial={
          reduceMotion
            ? false
            : {
                opacity: 0,
                scale: 1.08,
              }
        }
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.5,
          ease: "easeOut",
        }}
      />

      {/* VOILE GLOBAL TRÈS LÉGER */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          -z-10
          bg-[#080706]/20
        "
      />

      {/* ASSOMBRISSEMENT CENTRAL DERRIÈRE LE TITRE */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          -z-10
          h-[45%]
          w-[85%]
          -translate-x-1/2
          -translate-y-1/2
          bg-[#080706]/25
          blur-3xl
        "
      />

      {/* TITRE */}
      <div
        className="
          relative
          z-10
          flex
          flex-1
          flex-col
          items-center
          justify-center
          text-center
        "
      >
        {/* LÉGER FOND SOUS LE TITRE */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-x-[-15%]
            inset-y-[10%]
            -z-10
            bg-[#080706]/25
            blur-2xl
          "
        />

        <h1
          className="
            font-['Bodoni_Moda']
            text-[clamp(4rem,12.5vw,11rem)]
            font-normal
            uppercase
            leading-[0.8]
            tracking-[-0.065em]
            drop-shadow-[0_3px_18px_rgba(0,0,0,0.45)]
          "
        >
          <motion.span
            className="block"
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 35,
                    filter: "blur(6px)",
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 0.9,
              delay: 0.2,
            }}
          >
            Moments
          </motion.span>

          <motion.span
            className="
              mt-4
              block
              text-[#c9a56b]
              drop-shadow-[0_3px_18px_rgba(0,0,0,0.55)]
            "
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 35,
                    filter: "blur(6px)",
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 0.9,
              delay: 0.45,
            }}
          >
            That Stay
          </motion.span>
        </h1>

        {/* TRAIT */}
        <motion.div
          aria-hidden="true"
          className="mt-8 h-px bg-[#c9a56b]"
          initial={
            reduceMotion
              ? false
              : {
                  width: 0,
                  opacity: 0,
                }
          }
          animate={{
            width: 48,
            opacity: 1,
          }}
          transition={{
            duration: 0.8,
            delay: 0.9,
          }}
        />
      </div>

      {/* TEXTE + CTA */}
      <motion.div
        className="
          relative
          z-10
          flex
          flex-col
          items-center
          gap-7
          pb-8
          text-center
        "
        initial={
          reduceMotion
            ? false
            : {
                opacity: 0,
                y: 15,
              }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
          delay: 0.8,
        }}
      >
        {/* FOND LOCAL POUR LE TEXTE */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-x-[-12%]
            inset-y-[-20%]
            -z-10
            bg-[#080706]/40
            blur-xl
          "
        />

        <p
          className="
            max-w-md
            text-xs
            font-medium
            leading-7
            text-[#f0e8da]
            drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]
            sm:text-sm
          "
        >
          Un verre entre amis, une table à partager,
          <br className="hidden sm:block" />
          et l’envie de faire durer la soirée.
        </p>

        <Button href="/carte" variant="outline">
          DÉCOUVRIR MY PUB <span>↗</span>
        </Button>
      </motion.div>

      {/* LIGNE DE DÉFILEMENT */}
      <div
        className="
          absolute
          bottom-0
          left-1/2
          flex
          -translate-x-1/2
          flex-col
          items-center
        "
        aria-hidden="true"
      >
        <div className="relative h-9 w-px overflow-hidden bg-white/25">
          <motion.div
            className="absolute top-0 h-4 w-px bg-[#c9a56b]"
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, 36, 0],
                  }
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>
    </section>
  );
}
