import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { PaperLabel } from "@/components/SketchPrimitives";

export default function Hero() {
  return (
    <section id="home" className="sketch-hero paper-opening">
      <div className="sketch-container sketch-hero__inner">
        <div className="sketch-hero__top hero-stagger">
          <PaperLabel>Portfolio / 2026</PaperLabel>
          <p>Automation • Embedded Systems • IoT</p>
        </div>

        <div className="sketch-hero__stage">
          <svg
            viewBox="0 0 660 430"
            className="hero-machine-sketch"
            aria-hidden="true"
          >
            <g className="hero-sketch-lines">
              <path d="M98 350H566M144 350V190H520V350M210 190V112H454V190" />
              <path d="M332 112V276M260 276H404L369 331H295Z" />
              <circle cx="182" cy="350" r="27" />
              <circle cx="482" cy="350" r="27" />
              <path d="M62 82C160 62 224 72 292 88M459 66C518 59 567 68 615 93" />
              <path d="M40 382C170 397 316 390 430 402C513 410 570 404 629 388" />
            </g>
            <text x="44" y="52">SYSTEM / SKETCH 001</text>
            <text x="472" y="418">ARDI STUDIO</text>
          </svg>

          <div className="sketch-hero__title">
            <span className="hero-mask">
              <span>ARDI</span>
            </span>
            <span className="hero-mask">
              <span className="accent-word">SALIM</span>
            </span>
          </div>

          <div className="sketch-hero__role hero-stagger">
            <p>Automation Engineering Student</p>
            <span>06 / SEMESTER</span>
          </div>
        </div>

        <div className="sketch-hero__footer hero-stagger">
          <div>
            <p>{personalInfo.tagline}</p>
            <p className="sketch-hero__school">
              {personalInfo.major} · {personalInfo.university}
            </p>
          </div>
          <div className="sketch-hero__buttons">
            <a href="#projects" className="sketch-button sketch-button--ink">
              Lihat Project
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="sketch-button">
              Hubungi Saya
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <a href="#about" className="sketch-scroll-cue hero-stagger">
          Scroll untuk masuk studio
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
