"use client";

import { Countdown } from "@/components/wishlist/countdown";
import { Snowfall } from "@/components/wishlist/snowfall";

interface HeroProps {
  name: string;
}

export function Hero({ name }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-pine text-tag">
      <Snowfall />

      <div className="container relative mx-auto px-4 pb-20 pt-16 md:pb-28 md:pt-24">
        <h1
          data-animate="hero"
          className="mb-5 font-serif text-6xl leading-[0.95] tracking-tight text-balance md:text-8xl lg:text-9xl"
        >
          Navidad 2026
        </h1>

        <p
          data-animate="hero"
          className="mb-10 max-w-xl text-lg leading-relaxed text-tag/80 text-pretty md:text-xl"
        >
          Hola, soy {name}. Esto es lo que me gustaría encontrar bajo el árbol.
        </p>

        <div data-animate="hero" className="[&_p]:text-tag/70">
          <Countdown />
        </div>
      </div>

      <div aria-hidden="true" className="relative h-5 bg-cranberry">
        <div className="absolute inset-x-0 top-1 h-px bg-gold/80" />
        <div className="absolute inset-x-0 bottom-1 h-px bg-gold/80" />
      </div>
    </section>
  );
}
