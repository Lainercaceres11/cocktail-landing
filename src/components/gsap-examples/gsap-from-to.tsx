import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function GsapFromTo() {
  useGSAP(() => {
    gsap.fromTo(
      "#red-box",
      {
        x: 0,
        borderRadius: 0,
        rotate: 0,
      },
      {
        x: 250,
        repeat: -1,
        yoyo: true,
        borderRadius: "100%",
        rotate: 360,
        duration: 2,
        ease: "bounce.out",
      },
    );
  }, []);

  return (
    <section>
      <h2 className="font-bold text-2xl">Gsap From To</h2>
      <div id="red-box" className="w-40 h-40 bg-red-500 text-white text-center">
        GsapBox
      </div>
    </section>
  );
}
