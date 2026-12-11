import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function GsapTimeline() {
  const timeline = gsap.timeline({
    repeat: -1,
    repeatDelay: 1,
    yoyo: true,
  });

  useGSAP(() => {
    timeline.to("#yellow-box", {
      x: 250,
      rotate: 360,
      duration: 2,
      borderRadius: "100%",
      ease: "back.inOut",
    });

    timeline.to("#yellow-box", {
      y: 250,
      rotate: 360,
      duration: 2,
      borderRadius: "100%",
      ease: "back.inOut",
    });

    timeline.to("#yellow-box", {
      x: 500,
      scale: 1,
      duration: 2,
      borderRadius: "8px",
      ease: "back.inOut",
    });
  }), [];

  return (
    <section>
      <h2 className="font-bold text-2xl">Gsap Timeline</h2>
      <button
      className="bg-yellow-400 p-2 m-2 rounded-md"
        onClick={() => {
          if (timeline.paused()) {
            timeline.play();
          } else {
            timeline.pause();
          }
        }}
      >
        Play/Pause
      </button>
      <div
        id="yellow-box"
        className="w-40 h-40 bg-yellow-500 text-white text-center"
      ></div>
    </section>
  );
}
