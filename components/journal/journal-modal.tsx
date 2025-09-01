"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Keyboard } from "swiper/modules";
import { useEffect, useRef, useState } from "react";
import type { JournalEntry } from "@/types";
import { format } from "date-fns";
import JournalCard from "./journal-card";

type Props = {
  entries: JournalEntry[];
  index: number | null;
  onChangeIndex: (i: number | null) => void;
  onClose: () => void;
};

export default function JournalModal({
  entries,
  index,
  onChangeIndex,
  onClose,
}: Props) {
  const open = index !== null && index >= 0 && index < entries.length;
  const swiperRef = useRef<any | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [viewportW, setViewportW] = useState(0);

  const GAP = 12;
  const CARD_WIDTH_RATIO = 0.86;
  const cardW = Math.max(260, Math.floor(viewportW * CARD_WIDTH_RATIO));

  // disable body scroll
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onChangeIndex(null); // ✅ reset index
        onClose(); // ✅ close modal
        console.log("Escape key pressed - modal closed");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose, onChangeIndex]);

  // Resize observer
  useEffect(() => {
    if (!open) return;
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => setViewportW(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
      role="dialog"
      aria-modal="true"
      onClick={() => {
        onChangeIndex(null);
        onClose();
      }}
    >
      <div
        className="relative w-full max-w-2xl max-h-screen overflow-hidden rounded-2xl bg-transparent"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          ref={viewportRef}
          className="w-full px-2 pb-6 pt-12 sm:px-6 sm:pt-10"
        >
          <Swiper
            modules={[EffectCoverflow, Keyboard]}
            effect="coverflow"
            centeredSlides
            loop
            grabCursor
            slidesPerView="auto"
            spaceBetween={GAP}
            initialSlide={index ?? 0}
            onSwiper={(s) => (swiperRef.current = s)}
            onSlideChange={(s) => onChangeIndex(s.realIndex)}
            keyboard={{ enabled: true }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 160,
              modifier: 1,
              slideShadows: false,
            }}
            className="!overflow-visible"
          >
            {entries.map((entry, i) => (
              <SwiperSlide
                key={i}
                style={{
                  width: `${cardW}px`,
                  backfaceVisibility: "hidden",
                  transformStyle: "preserve-3d",
                }}
              >
                <JournalCard
                  entry={entry}
                  width={cardW}
                  dim={false}
                  dateLabel={format(new Date(entry.date), "dd LLLL")}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
