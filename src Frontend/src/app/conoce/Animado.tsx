"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import s from "./conoce.module.css";

/** Efectos de la página pública «Conoce NexuStock». Sin JavaScript, todo se ve igual pero sin animación. */

const sinMovimiento = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Sección que aparece suavemente al entrar en pantalla. */
export function Revelar({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [estado, setEstado] = useState<"inicial" | "oculto" | "visible">("inicial");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || sinMovimiento()) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // ya está a la vista
    setEstado("oculto");
    const io = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setEstado("visible");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const clase = estado === "oculto" ? s.oculto : estado === "visible" ? s.visible : "";
  return (
    <section ref={ref} className={`${className} ${clase}`}>
      {children}
    </section>
  );
}

/** Cifra que cuenta desde cero hasta su valor (formato chileno: coma decimal y signo menos tipográfico). */
export function Contador({
  valor,
  decimales = 0,
  prefijo = "",
  sufijo = "",
}: {
  valor: number;
  decimales?: number;
  prefijo?: string;
  sufijo?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [actual, setActual] = useState(valor);

  useEffect(() => {
    const el = ref.current;
    if (!el || sinMovimiento()) return;
    let raf = 0;
    const animar = () => {
      const inicio = performance.now();
      const paso = (t: number) => {
        const p = Math.min(1, (t - inicio) / 1400);
        setActual(valor * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(paso);
      };
      raf = requestAnimationFrame(paso);
    };
    const io = new IntersectionObserver((entradas) => {
      if (entradas.some((e) => e.isIntersecting)) {
        io.disconnect();
        animar();
      }
    });
    setActual(0);
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor]);

  const texto = Math.abs(actual).toFixed(decimales).replace(".", ",");
  return (
    <span ref={ref} aria-label={`${valor < 0 ? "−" : ""}${prefijo}${Math.abs(valor).toFixed(decimales).replace(".", ",")}${sufijo}`}>
      {valor < 0 ? "−" : ""}
      {prefijo}
      {texto}
      {sufijo}
    </span>
  );
}

export type Vista = { src: string; titulo: string; texto: string };

/** Capturas de la plataforma: al hacer clic se abren en grande. */
export function Galeria({ vistas }: { vistas: Vista[] }) {
  const [abierta, setAbierta] = useState<number | null>(null);

  useEffect(() => {
    if (abierta === null) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierta(null);
      if (e.key === "ArrowRight") setAbierta((i) => (i === null ? i : (i + 1) % vistas.length));
      if (e.key === "ArrowLeft") setAbierta((i) => (i === null ? i : (i - 1 + vistas.length) % vistas.length));
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [abierta, vistas.length]);

  const v = abierta === null ? null : vistas[abierta];
  return (
    <>
      <div className={s.vistas}>
        {vistas.map((vista, i) => (
          <figure key={vista.src} className={s.vista}>
            <button
              type="button"
              className={s.vistaBtn}
              onClick={() => setAbierta(i)}
              aria-label={`Ampliar la vista ${vista.titulo}`}
            >
              <Image
                src={vista.src}
                alt={`Vista ${vista.titulo} de NexuStock`}
                width={1382}
                height={864}
                sizes="(max-width: 760px) 100vw, 520px"
                className={s.img}
              />
              <span className={s.lupa} aria-hidden="true">
                Ampliar
              </span>
            </button>
            <figcaption>
              <strong>{vista.titulo}</strong>
              <span>{vista.texto}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {v && (
        <div className={s.visor} role="dialog" aria-modal="true" aria-label={v.titulo} onClick={() => setAbierta(null)}>
          <figure className={s.visorFig} onClick={(e) => e.stopPropagation()}>
            <Image src={v.src} alt={`Vista ${v.titulo} de NexuStock`} width={1382} height={864} sizes="92vw" className={s.visorImg} />
            <figcaption>
              <strong>{v.titulo}</strong> · {v.texto}
            </figcaption>
            <button type="button" className={s.visorCerrar} onClick={() => setAbierta(null)} aria-label="Cerrar">
              ×
            </button>
          </figure>
        </div>
      )}
    </>
  );
}
