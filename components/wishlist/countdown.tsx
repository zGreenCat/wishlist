"use client";

import { useEffect, useState } from "react";

const CHRISTMAS_EVE = new Date("2026-12-24T00:00:00-03:00").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(now: number): TimeLeft | null {
  const diff = CHRISTMAS_EVE - now;
  if (diff <= 0) return null;
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

const units: { key: keyof TimeLeft; label: string }[] = [
  { key: "days", label: "días" },
  { key: "hours", label: "horas" },
  { key: "minutes", label: "min" },
  { key: "seconds", label: "seg" },
];

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null | undefined>(undefined);

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(Date.now()));
    tick();
    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  if (timeLeft === null) {
    return (
      <p className="font-serif text-2xl text-cranberry md:text-3xl">
        ¡Feliz Navidad! Ya llegó la Nochebuena.
      </p>
    );
  }

  return (
    <div>
      <p className="mb-3 text-sm text-muted-foreground">Faltan para Nochebuena</p>
      <ol className="flex flex-wrap gap-3" aria-live="off">
        {units.map(({ key, label }, index) => (
          <li
            key={key}
            className="tag-shape flex w-[4.75rem] flex-col items-center bg-tag px-2 pb-2.5 pt-4 shadow-[0_6px_14px_-8px_rgba(42,36,29,0.55)] md:w-24"
            style={{ rotate: `${index % 2 === 0 ? -2 : 1.5}deg` }}
          >
            <span className="font-serif text-3xl tabular-nums text-cranberry md:text-4xl">
              {timeLeft === undefined ? "--" : String(timeLeft[key]).padStart(2, "0")}
            </span>
            <span className="text-xs text-muted-foreground">{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
