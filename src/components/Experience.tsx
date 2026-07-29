import Image from "next/image";
import { Award, BriefcaseBusiness, Users } from "lucide-react";
import { experiences, featuredWork } from "@/lib/data";
import {
  PaperLabel,
  SectionHeading,
} from "@/components/SketchPrimitives";

const featureIcons = {
  Achievement: Award,
  Project: BriefcaseBusiness,
  Leadership: Users,
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="sketch-section journey-section"
      data-motion-section
    >
      <div className="sketch-container">
        <SectionHeading
          number="02"
          eyebrow="Journey map"
          title="Every build leaves a trail."
          description="Perjalanan akademik, organisasi, robotika, dan mentoring yang membentuk cara saya bekerja."
        />

        <div className="journey-map">
          <svg
            viewBox="0 0 80 1200"
            preserveAspectRatio="none"
            className="journey-map__line"
            aria-hidden="true"
          >
            <path
              data-sketch-draw
              d="M42 2C20 98 65 185 39 280C15 371 61 468 38 564C18 651 63 753 37 846C16 930 58 1031 41 1198"
            />
          </svg>

          <div className="journey-map__entries">
            {experiences.map((experience, index) => (
              <article
                key={experience.id}
                className="journey-card"
                data-sketch-reveal
              >
                <span className="journey-card__marker">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="journey-card__meta">
                  <PaperLabel>{experience.period}</PaperLabel>
                  <span>{experience.type}</span>
                </div>
                <h3>{experience.role}</h3>
                <p className="journey-card__company">{experience.company}</p>
                <p className="journey-card__location">{experience.location}</p>
                <ul>
                  {experience.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="studio-highlights">
          <header data-sketch-reveal>
            <PaperLabel>Pinned milestones</PaperLabel>
            <p>Selected notes worth keeping above the desk.</p>
          </header>
          <div className="studio-highlights__grid">
            {featuredWork.map((item, index) => {
              const Icon =
                featureIcons[item.type as keyof typeof featureIcons] ?? Award;
              return (
                <article
                  key={item.id}
                  className="highlight-note"
                  data-sketch-reveal
                >
                  {index === 0 ? (
                    <div className="highlight-note__visual" aria-hidden="true">
                      <Image
                        src="/projects/asv-funrace.svg"
                        alt=""
                        fill
                        sizes="(max-width: 767px) 86vw, 25vw"
                      />
                    </div>
                  ) : null}
                  <div>
                    <span>0{index + 1}</span>
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <small>{item.type}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
