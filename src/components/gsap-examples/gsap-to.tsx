import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function GsapBox() {
  useGSAP(() => {
    gsap.to("#blue-box", {
      x: 250,
      repeat: -1,
      yoyo: true,
      rotate: 360,
      duration: 2,
      ease: "elastic",
    });
  }, []);

  return (
    <section>
      <h2 className="font-bold text-2xl">Gsap To</h2>
      <div
        id="blue-box"
        className="w-40 h-40 bg-blue-500 text-white text-center"
      >
        GsapBox
      </div>
    </section>
  );
}
