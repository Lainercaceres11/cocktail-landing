import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function GsapFromBox() {
  useGSAP(() => {
    gsap.to("#green-box", {
      x: 250,
      repeat: -1,
      yoyo: true,
      rotate: 360,
      duration: 2,
      ease: "power1.in",
    });
  }, []);

  return (
    <section>
      <h2 className="font-bold text-2xl">Gsap From</h2>
      <div
        id="green-box"
        className="w-40 h-40 bg-green-500 text-white text-center"
      >
        GsapBox
      </div>
    </section>
  );
}
