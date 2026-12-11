import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function GsapStagger() {
  useGSAP(() => {
    gsap.to(".stagger-box", {
      y: 250,
      repeat: -1,
      yoyo: true,
      rotate: 360,
      borderRadius: "100%",
      stagger: {
        amount: 1.5,
        axis: "y",
        grid: [2, 1],
        from: "center",
      },
    });
  }, []);

  return (
    <section>
      <h2 className="font-bold text-2xl">Gsap Stagger</h2>
      <article className="flex gap-4">
        <div className="w-20 h-40 bg-blue-500 text-white text-center stagger-box"></div>
        <div className="w-20 h-40 bg-red-500 text-white text-center stagger-box"></div>
        <div className="w-20 h-40 bg-yellow-500 text-white text-center stagger-box"></div>
        <div className="w-20 h-40 bg-orange-500 text-white text-center stagger-box"></div>
        <div className="w-20 h-40 bg-red-800 text-white text-center stagger-box "></div>

        <div className="w-20 h-40 bg-yellow-600 text-white text-center stagger-box"></div>
        <div className="w-20 h-40 bg-orange-600 text-white text-center stagger-box"></div>
        <div className="w-20 h-40 bg-red-900 text-white text-center stagger-box "></div>
      </article>
    </section>
  );
}
