"use client";

import {
  ArrowDownToLine,
  ArrowUpRight,
  Code2,
  Mail,
  MessageCircle,
  Network,
} from "lucide-react";
import type { PointerEvent } from "react";
import { personalInfo } from "@/lib/data";
import {
  PaperLabel,
  ScribbleArrow,
} from "@/components/SketchPrimitives";

const whatsAppUrl = `https://wa.me/62${personalInfo.phone.slice(1)}`;

function moveMagnet(event: PointerEvent<HTMLAnchorElement>) {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - (rect.left + rect.width / 2);
  const y = event.clientY - (rect.top + rect.height / 2);
  event.currentTarget.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
}

function resetMagnet(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.transform = "";
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="sketch-section contact-page"
      data-motion-section
    >
      <div className="sketch-container">
        <div className="contact-page__meta" data-sketch-reveal>
          <PaperLabel>05 / Last page</PaperLabel>
          <span>Open to opportunities</span>
        </div>

        <h2 className="contact-page__title" data-sketch-reveal>
          LET&apos;S BUILD
          <span>SOMETHING</span>
          THAT MOVES.
        </h2>

        <div className="contact-page__grid">
          <div className="contact-page__intro" data-sketch-reveal>
            <p>
              Terbuka untuk diskusi, kolaborasi, magang, dan kesempatan di
              bidang automation engineering, embedded systems, IoT, robotika,
              serta hardware.
            </p>
            <ScribbleArrow />
          </div>

          <div className="contact-page__actions" data-sketch-reveal>
            <a
              href={`mailto:${personalInfo.email}`}
              className="contact-main-link"
              onPointerMove={moveMagnet}
              onPointerLeave={resetMagnet}
            >
              <span>
                <Mail size={20} aria-hidden="true" />
                Email me
              </span>
              <strong>{personalInfo.email}</strong>
              <ArrowUpRight size={30} aria-hidden="true" />
            </a>

            <div className="contact-link-grid">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noreferrer"
                onPointerMove={moveMagnet}
                onPointerLeave={resetMagnet}
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                onPointerMove={moveMagnet}
                onPointerLeave={resetMagnet}
              >
                <Network size={18} aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                onPointerMove={moveMagnet}
                onPointerLeave={resetMagnet}
              >
                <Code2 size={18} aria-hidden="true" />
                GitHub
              </a>
              <a
                href={personalInfo.cvUrl}
                download
                onPointerMove={moveMagnet}
                onPointerLeave={resetMagnet}
              >
                <ArrowDownToLine size={18} aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 1200 50"
          className="contact-page__line"
          aria-hidden="true"
        >
          <path
            data-sketch-draw
            d="M4 29C169 11 308 37 472 24C656 9 803 38 986 21C1064 14 1129 17 1196 10"
          />
        </svg>
      </div>
    </section>
  );
}
