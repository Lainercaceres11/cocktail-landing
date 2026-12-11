import { useGSAP } from "@gsap/react";
import { navLinks } from "../constants";
import gsap from "gsap";

export default function Navbar() {
  useGSAP(() => {
    const navTweens = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
      },
    });

    navTweens.fromTo(
      "nav",
      {
        backgroundColor: "transparent",
      },
      {
        backgroundColor: "#00000050",
        backgroundFilter: "blur(10px)",
        duration: 1,
        ease: "power1.inOut",
      },
    );
  }, []);
  return (
    <nav>
      <div>
        <a href="" className="flex gap-2 items-center">
          <img src="/images/logo.png" alt="logo" />
          <p>Velve Pours</p>
        </a>

        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
