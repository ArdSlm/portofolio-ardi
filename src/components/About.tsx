import { MapPin } from "lucide-react";
import Image from "next/image";
import { education, personalInfo } from "@/lib/data";
import {
  CornerMarks,
  PaperLabel,
  SectionHeading,
} from "@/components/SketchPrimitives";

export default function About() {
  return (
    <section
      id="about"
      className="sketch-section about-studio"
      data-motion-section
    >
      <div className="sketch-container">
        <SectionHeading
          number="01"
          eyebrow="Profile wall"
          title="A note from the workbench."
          description="Mengenal orang di balik rangkaian, kode, dan sistem yang sedang dibangun."
        />

        <div className="about-studio__layout">
          <figure className="pinned-photo" data-sketch-reveal>
            <span className="paper-tape paper-tape--left" aria-hidden="true" />
            <span className="paper-tape paper-tape--right" aria-hidden="true" />
            <div className="pinned-photo__image">
              <Image
                src="/profile.jpg"
                alt={`Potret ${personalInfo.name}`}
                fill
                sizes="(max-width: 767px) 78vw, 34vw"
                className="object-cover"
              />
            </div>
            <figcaption>
              <span>{personalInfo.name}</span>
              <span>{personalInfo.location}</span>
            </figcaption>
            <CornerMarks />
          </figure>

          <div className="profile-note">
            <div className="profile-note__pin" aria-hidden="true" />
            <PaperLabel className="profile-note__label">
              Current coordinates
            </PaperLabel>
            <p className="profile-note__statement" data-sketch-reveal>
              {personalInfo.shortBio}
            </p>
            <div className="profile-note__facts" data-sketch-reveal>
              <div>
                <span>Focus</span>
                <strong>Hardware × Software</strong>
              </div>
              <div>
                <span>Study</span>
                <strong>{personalInfo.major}</strong>
              </div>
              <div>
                <span>Semester</span>
                <strong>0{personalInfo.semester}</strong>
              </div>
            </div>
            <p className="profile-note__location" data-sketch-reveal>
              <MapPin size={16} aria-hidden="true" />
              {personalInfo.location}
            </p>
          </div>
        </div>

        <div className="education-board">
          <div className="education-board__title" data-sketch-reveal>
            <PaperLabel>Education log</PaperLabel>
            <span>{education.length} recorded chapters</span>
          </div>
          {education.map((item, index) => (
            <article
              key={item.institution}
              className="education-entry"
              data-sketch-reveal
            >
              <span className="education-entry__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{item.institution}</h3>
                <p>{item.degree}</p>
              </div>
              <div>
                <p>{item.period}</p>
                <p>{item.location}</p>
              </div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
