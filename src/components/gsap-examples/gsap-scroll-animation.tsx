import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import heroImage from "../../assets/hero.png";

gsap.registerPlugin(ScrollTrigger);

export default function GsapScroll() {
  const boxRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const boxes = gsap.utils.toArray<HTMLElement>(
        boxRef.current?.children ?? [],
      );
      boxes.forEach((box) => {
        gsap.to(box, {
          x: 150 * (boxes.indexOf(box) + 5),
          scale: 1.5,
          rotate: 360,
          borderRadius: "100%",
          scrollTrigger: {
            trigger: box,
            start: "bottom bottom",
            end: "top 10%",
            scrub: true,
          },
          ease: "power1.inOut",
        });
      });
    },
    { scope: boxRef },
  );

  return (
    <section className="mx-auto max-w-5xl space-y-24 px-6 py-16 text-slate-700">
      <header className="space-y-6">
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
        <img
          src={heroImage}
          alt="Ilustración de capas digitales conectadas"
          className="h-96 w-full rounded-3xl bg-slate-950 object-contain p-8"
        />
      </header>

      <article className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            01 · Control
          </p>
          <h3 className="text-3xl font-bold text-slate-950">
            El movimiento sigue al usuario
          </h3>
          <p className="leading-8">
            La propiedad <code>scrub</code> sincroniza cada cuadro de la
            animación con la posición del scroll. Si la persona baja rápido, el
            elemento avanza rápido; si se detiene, la transición conserva
            exactamente ese estado.
          </p>
          <p className="leading-8">
            Este comportamiento resulta natural porque elimina la separación
            entre la acción del usuario y la respuesta visual. La interfaz deja
            de sentirse como una presentación automática y pasa a responder de
            forma directa al recorrido de la página.
          </p>
        </div>
        <img
          src={heroImage}
          alt="Representación visual de una interfaz en capas"
          className="h-80 w-full rounded-3xl bg-slate-950 object-contain p-8"
        />
      </article>

      <div ref={boxRef} className="min-h-[70vh] space-y-24 py-12">
        <div className="h-40 w-40 rounded-full bg-blue-500 text-center text-white"></div>
        <div className="h-40 w-40 rounded-full bg-red-500 text-center text-white"></div>
      </div>

      <footer className="space-y-4 border-t border-slate-200 pt-10">
        <h3 className="text-2xl font-bold text-slate-950">Fin del recorrido</h3>
        <p className="max-w-3xl leading-8">
          El resultado demuestra cómo una página puede combinar contenido,
          imágenes y movimiento sin alterar la estructura básica de la
          aplicación. ScrollTrigger mantiene la animación sincronizada y GSAP se
          ocupa de interpolar cada transformación.
        </p>
      </footer>
    </section>
  );
}
