"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink, Gift } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { WishlistItem } from "@/data/wishlist";

interface GiftCardProps {
  item: WishlistItem;
}

const clpFormatter = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
});

function formatClp(amount: number): string {
  return clpFormatter.format(amount);
}

export function GiftCard({ item }: GiftCardProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const activeImage = item.images[activeImageIndex] ?? item.images[0];
  const hasImages = activeImage !== undefined;
  const funding = item.funding;
  const isReserved = funding?.kind === "regalo" && funding.reserved;
  const fundingPercent =
    funding?.kind === "abono" && funding.goal > 0
      ? Math.min(100, Math.round((funding.contributed / funding.goal) * 100))
      : 0;

  const goToPreviousImage = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? item.images.length - 1 : prev - 1
    );
  };

  const goToNextImage = () => {
    setActiveImageIndex((prev) =>
      prev === item.images.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (!isModalOpen || item.images.length <= 1) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        goToPreviousImage();
      }
      if (event.key === "ArrowRight") {
        goToNextImage();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen, item.images.length]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    touchStartY.current = event.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const touchEndY = event.changedTouches[0]?.clientY ?? touchStartY.current;
    const deltaX = touchEndX - touchStartX.current;
    const deltaY = touchEndY - touchStartY.current;
    const absDeltaX = Math.abs(deltaX);
    const absDeltaY = Math.abs(deltaY);
    const swipeThreshold = 45;
    const closeThreshold = 80;

    // Vertical dominant swipe-down closes the modal on touch devices.
    if (deltaY > closeThreshold && absDeltaY > absDeltaX) {
      setIsModalOpen(false);
      touchStartX.current = null;
      touchStartY.current = null;
      return;
    }

    if (item.images.length > 1 && deltaX > swipeThreshold) {
      goToPreviousImage();
    } else if (item.images.length > 1 && deltaX < -swipeThreshold) {
      goToNextImage();
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <div data-animate="card" className="gift-tag relative min-w-0 pt-7">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 z-10 h-9 w-8 -translate-x-1/2 overflow-visible"
          viewBox="0 0 32 36"
        >
          <path
            d="M16 0 C 10 10, 22 18, 16 32"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <div className="drop-shadow-[0_10px_14px_rgba(42,36,29,0.22)]">
          <article className="tag-shape flex h-full flex-col bg-card text-card-foreground">
            <div className="flex justify-center bg-card pb-3 pt-4">
              <span
                aria-hidden="true"
                className="block h-3.5 w-3.5 rounded-full bg-kraft-deep shadow-[inset_0_1px_2px_rgba(42,36,29,0.45)]"
              />
            </div>
            <div className="relative">
              {hasImages ? (
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="relative aspect-[4/3] w-full overflow-hidden bg-muted"
                    aria-label={`Abrir imagen completa de ${item.name}`}
                  >
                    <Image
                      src={activeImage}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </button>
                </DialogTrigger>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-secondary/45 via-muted to-accent/35 text-muted-foreground">
                  <Gift className="h-12 w-12" aria-hidden="true" />
                  <span className="text-xs">Sin foto de referencia</span>
                </div>
              )}

              {isReserved && (
                <Badge variant="secondary" className="pointer-events-none absolute left-3 top-3 shadow-sm">
                  Reservado
                </Badge>
              )}

              {item.priority !== undefined && (
                <span
                  className="pointer-events-none absolute -bottom-6 right-4 flex h-12 w-12 rotate-[-8deg] items-center justify-center rounded-full bg-cranberry font-serif text-xl text-tag shadow-[0_4px_10px_-2px_rgba(120,20,40,0.55)]"
                  aria-label={`Prioridad ${item.priority}`}
                  title={`Prioridad ${item.priority}`}
                >
                  <span className="absolute inset-1 rounded-full border border-dashed border-tag/50" />
                  {item.priority}
                </span>
              )}
            </div>

            <CardContent className="flex-1 p-5 pt-8">
              {item.images.length > 1 && (
                <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
                  {item.images.map((imagePath, index) => (
                    <button
                      key={imagePath}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-md border transition ${
                        index === activeImageIndex
                          ? "border-primary ring-2 ring-primary/30"
                          : "border-border"
                      }`}
                      aria-label={`Ver referencia ${index + 1} de ${item.name}`}
                    >
                      <Image
                        src={imagePath}
                        alt={`${item.name} referencia ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </button>
                  ))}
                </div>
              )}

              <h3 className="mb-2 font-serif text-lg font-medium text-foreground line-clamp-2">
                {item.name}
              </h3>

              <p className="mb-4 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                {item.description}
              </p>

              {item.priceMin !== undefined && item.priceMax !== undefined && (
                <p className="mb-4 text-sm font-medium text-foreground">
                  {formatClp(item.priceMin)} – {formatClp(item.priceMax)}
                </p>
              )}

              {funding?.kind === "abono" && (
                <div className="mb-4 space-y-1.5">
                  <div className="flex items-baseline justify-between text-xs text-muted-foreground">
                    <span>Se puede abonar</span>
                    <span>{fundingPercent}%</span>
                  </div>
                  <Progress
                    className="bg-kraft [&>[data-slot=progress-indicator]]:bg-gold"
                    value={fundingPercent}
                    aria-label={`Abonado ${fundingPercent}% de ${item.name}`}
                  />
                  <p className="text-xs text-muted-foreground">
                    Abonado {formatClp(funding.contributed)} de {formatClp(funding.goal)}
                  </p>
                </div>
              )}

              {item.options && item.options.length > 0 && (
                <ul className="mb-4 space-y-2">
                  {item.options.map((option) => (
                    <li
                      key={option.url}
                      className="flex items-center justify-between gap-3 rounded-md border border-dashed border-border p-2.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-xs text-muted-foreground">{option.store}</p>
                          {option.label === "principal" && (
                            <span className="shrink-0 rounded-full bg-accent px-1.5 py-px text-[10px] font-medium text-pine">
                              Principal
                            </span>
                          )}
                        </div>
                        <p className="truncate text-sm text-foreground" title={option.name}>
                          {option.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {option.referencePrice !== null
                            ? `Ref. ${formatClp(option.referencePrice)}`
                            : "Precio a consultar"}
                        </p>
                      </div>
                      <Button variant="outline" size="sm" asChild className="shrink-0">
                        <a
                          href={option.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Ver ${option.name} en ${option.store}`}
                        >
                          Ver
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    </li>
                  ))}
                </ul>
              )}

              {item.link && (
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gap-1.5"
                  >
                    {item.isSteam ? "Ver en Steam" : "Ver referencia"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              )}
            </CardContent>
          </article>
        </div>
      </div>

      <DialogContent className="max-w-[95vw] border border-border/50 bg-background/95 p-3 text-foreground shadow-[0_20px_80px_rgba(31,62,45,0.35)] backdrop-blur-lg sm:max-w-5xl sm:p-6">
        <DialogTitle className="sr-only">Vista completa de {item.name}</DialogTitle>
        <div className="relative">
          {item.images.length > 1 && (
            <div className="absolute left-1/2 top-2 z-20 -translate-x-1/2 rounded-full bg-foreground/10 px-3 py-1 text-xs font-medium text-foreground">
              {activeImageIndex + 1} / {item.images.length}
            </div>
          )}

          {item.images.length > 1 && (
            <>
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="absolute left-2 top-1/2 z-10 h-10 w-10 -translate-y-1/2 bg-background/80 text-foreground hover:bg-background sm:h-9 sm:w-9"
                onClick={goToPreviousImage}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="absolute right-2 top-1/2 z-10 h-10 w-10 -translate-y-1/2 bg-background/80 text-foreground hover:bg-background sm:h-9 sm:w-9"
                onClick={goToNextImage}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </>
          )}

          <div
            className="relative h-[65vh] w-full overflow-hidden rounded-md border border-border/40 bg-gradient-to-br from-secondary/45 via-background to-accent/35"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {hasImages && (
              <Image
                src={activeImage}
                alt={`${item.name} vista completa`}
                fill
                className="object-contain"
                sizes="95vw"
              />
            )}
          </div>
        </div>

        {item.images.length > 1 && (
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Desliza a los lados para cambiar de imagen, hacia abajo para cerrar, o usa las flechas del teclado.
          </p>
        )}

        {item.images.length > 1 && (
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {item.images.map((imagePath, index) => (
              <button
                key={imagePath}
                type="button"
                onClick={() => setActiveImageIndex(index)}
                className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-md border transition ${
                  index === activeImageIndex
                    ? "border-primary ring-2 ring-primary/40"
                    : "border-border"
                }`}
                aria-label={`Seleccionar imagen ${index + 1} de ${item.name}`}
              >
                <Image
                  src={imagePath}
                  alt={`${item.name} miniatura ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </button>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
