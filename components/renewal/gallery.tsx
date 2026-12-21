"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";

/** Photo index with wrap-around, plus swipe (touch) and drag (mouse) to turn. */
export function useGallery(count: number) {
  const [state, setState] = useState({ index: 0, previous: -1, turn: 0 });
  const origin = useRef<{ id: number; x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const show = (target: number) =>
    setState((current) => {
      const index = ((target % count) + count) % count;
      return index === current.index
        ? current
        : { index, previous: current.index, turn: current.turn + 1 };
    });
  const go = (step: number) =>
    setState((current) =>
      count > 1
        ? {
            index: (current.index + step + count) % count,
            previous: current.index,
            turn: current.turn + 1,
          }
        : current,
    );
  const swipe = {
    onPointerDown(event: PointerEvent) {
      swiped.current = false;
      origin.current =
        event.isPrimary && (event.pointerType !== "mouse" || event.button === 0)
          ? { id: event.pointerId, x: event.clientX, y: event.clientY }
          : null;
    },
    onPointerUp(event: PointerEvent) {
      const from = origin.current;
      origin.current = null;
      if (!from || from.id !== event.pointerId) return;
      const dx = event.clientX - from.x;
      const dy = event.clientY - from.y;
      // A drag must not also follow the link or open the photo on the click after it.
      swiped.current = Math.max(Math.abs(dx), Math.abs(dy)) > 10;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25)
        go(dx < 0 ? 1 : -1);
    },
    onPointerCancel() {
      origin.current = null;
    },
    // A mouse released outside never reports here; drop the drag when it leaves.
    onPointerLeave() {
      origin.current = null;
    },
    onClickCapture(event: MouseEvent) {
      if (swiped.current && event.detail !== 0) {
        event.preventDefault();
        event.stopPropagation();
      }
      swiped.current = false;
    },
    // Stop the browser's own image/link drag, which would cancel the swipe.
    onDragStart(event: { preventDefault(): void }) {
      event.preventDefault();
    },
  };
  return { ...state, go, show, swipe };
}

/**
 * The current photo, faded in over the one before it once it has loaded.
 * The first photo is server-rendered and shows without any fade.
 */
export function GalleryPhoto({
  images,
  index,
  previous,
  turn,
  alt,
  sizes,
  priority = false,
  contain = false,
}: {
  images: string[];
  index: number;
  previous: number;
  turn: number;
  alt: string;
  sizes: string;
  priority?: boolean;
  contain?: boolean;
}) {
  // The two photos that loaded last: the newer one fades in over the older one.
  // Turning faster than photos load therefore never uncovers the background.
  const [layers, setLayers] = useState<{ turn: number; src: string }[]>(() => [
    { turn: 0, src: images[0] },
  ]);
  const src = images[index];
  const settle = () =>
    setLayers((current) =>
      current[0].turn === turn ? current : [{ turn, src }, current[0]],
    );
  const fit = contain ? "object-contain" : "object-cover";
  return (
    <>
      {contain
        ? null
        : layers
            .filter((layer) => layer.turn !== turn)
            .reverse()
            .map((layer) => (
              <Image
                // Same key the photo had while it was current, so it stays mounted.
                key={layer.turn}
                src={layer.src}
                alt=""
                aria-hidden
                fill
                sizes={sizes}
                draggable={false}
                className={`gallery-photo ${fit}`}
              />
            ))}
      <Image
        key={turn}
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        draggable={false}
        onLoad={settle}
        onError={settle}
        data-fade={
          previous < 0 ? undefined : layers[0].turn === turn ? "in" : "pending"
        }
        className={`gallery-photo ${fit}`}
      />
    </>
  );
}
