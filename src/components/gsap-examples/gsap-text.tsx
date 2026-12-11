import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function GsapText() {
  useGSAP(() => {
    gsap.from("#text", {
      opacity: 1,
      y: 0,
      ease: "power1.inOut",
    });

    gsap.fromTo(
      ".para",
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        delay: 1,
        stagger: 1.5,
      },
    );
  });

  return (
    <section className="mx-auto max-w-5xl space-y-24 px-6 py-16 text-slate-700">
      <h1 id="text" className="font-bold text-2xl opacity-0">
        Gsap Text
      </h1>
      <header className="space-y-6 para">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
          Experiencia interactiva
        </p>
        <h2 className="text-4xl font-bold text-slate-950 md:text-5xl">
          Animaciones conectadas al scroll
        </h2>
        <p className="max-w-3xl text-lg leading-8">
          ScrollTrigger convierte el desplazamiento de la página en una línea de
          tiempo interactiva. En lugar de esperar a que termine una animación,
          el usuario puede controlar su progreso simplemente moviendo la rueda
          del ratón, usando el teclado o desplazando la pantalla táctil.
        </p>
      </header>
    </section>
  );
}
