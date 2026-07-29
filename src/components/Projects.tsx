"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Code2, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { notes, projects } from "@/lib/data";
import ProjectPreview from "@/components/ProjectPreview";
import {
  PaperLabel,
  SectionHeading,
} from "@/components/SketchPrimitives";

const categories = ["Semua", "Embedded", "IoT", "Hardware"] as const;
type Category = (typeof categories)[number];
type Project = (typeof projects)[number];

function ProjectMeta({ project }: { project: Project }) {
  return (
    <>
      <div className="project-tech">
        {project.techStack.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
      {project.demoUrl || project.githubUrl ? (
        <div className="project-links">
          {project.demoUrl ? (
            <a href={project.demoUrl} target="_blank" rel="noreferrer">
              Live project <ExternalLink size={15} aria-hidden="true" />
            </a>
          ) : null}
          {project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              Source <Code2 size={15} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : (
        <p className="project-documentation-note">
          Dokumentasi publik belum tersedia.
        </p>
      )}
    </>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCategory, setActiveCategory] =
    useState<Category>("Semua");
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<Array<HTMLElement | null>>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const filteredProjects =
    activeCategory === "Semua"
      ? projects
      : projects.filter((project) => project.category === activeCategory);
  const activeProject = projects[activeIndex];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const stage = stageRef.current;
    const frames = frameRefs.current.filter(
      (frame): frame is HTMLElement => frame !== null,
    );
    if (!stage || !frames.length) return;

    const media = gsap.matchMedia();
    media.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const applyProgress = (progress: number) => {
          const position = progress * (frames.length - 1);

          frames.forEach((frame, index) => {
            const distance = index - position;
            const absoluteDistance = Math.abs(distance);
            gsap.set(frame, {
              xPercent: distance * 108,
              y: absoluteDistance * 34,
              scale: Math.max(0.68, 1 - absoluteDistance * 0.14),
              rotate: distance * 1.8,
              opacity:
                absoluteDistance > 1.45
                  ? 0
                  : Math.max(0.35, 1 - absoluteDistance * 0.42),
              zIndex: 100 - Math.round(absoluteDistance * 10),
            });
          });
        };

        applyProgress(0);
        const trigger = ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: `+=${Math.max(2800, projects.length * 520)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            applyProgress(self.progress);
            const nextIndex = Math.round(
              self.progress * (projects.length - 1),
            );
            setActiveIndex((current) =>
              current === nextIndex ? current : nextIndex,
            );
          },
        });
        triggerRef.current = trigger;

        return () => {
          triggerRef.current = null;
          trigger.kill();
          gsap.set(frames, { clearProps: "all" });
        };
      },
    );

    return () => media.revert();
  }, []);

  const goToProject = (index: number) => {
    setActiveIndex(index);
    const trigger = triggerRef.current;
    if (!trigger || projects.length < 2) return;

    const progress = index / (projects.length - 1);
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * progress,
    });
  };

  return (
    <section
      id="projects"
      className="sketch-section projects-section"
      data-motion-section
    >
      <div className="sketch-container">
        <SectionHeading
          number="04"
          eyebrow="Selected projects"
          title="A walk through the prototype gallery."
          description="Enam project yang merekam proses dari desain rangkaian, kontrol, hingga sistem IoT yang terhubung."
        />
      </div>

      <div ref={stageRef} className="project-story">
        <div className="project-story__grid" aria-hidden="true" />
        <div className="project-story__label">
          <PaperLabel>Scroll / Gallery corridor</PaperLabel>
          <span>
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <div className="project-gallery">
          {projects.map((project, index) => (
            <article
              key={project.id}
              ref={(element) => {
                frameRefs.current[index] = element;
              }}
              className={`gallery-frame ${
                activeIndex === index ? "is-active" : ""
              }`}
              aria-hidden={activeIndex !== index}
            >
              <ProjectPreview
                image={project.image}
                imageAlt={project.imageAlt}
                isPlaceholder={project.isPlaceholder}
                category={project.category}
                period={project.period}
                sizes="58vw"
              />
            </article>
          ))}
        </div>

        <div className="project-story__info" aria-live="polite">
          <span>
            {String(activeProject.id).padStart(2, "0")} /{" "}
            {activeProject.role}
          </span>
          <h3>{activeProject.name}</h3>
          <p>{activeProject.description}</p>
          <ProjectMeta project={activeProject} />
        </div>

        <div className="project-story__nav" aria-label="Pilih project">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className={activeIndex === index ? "is-active" : ""}
              onClick={() => goToProject(index)}
              aria-label={`Tampilkan ${project.name}`}
              aria-pressed={activeIndex === index}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>

      <div className="project-mobile-list sketch-container">
        {projects.map((project, index) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            className="project-mobile-card"
            data-sketch-reveal
          >
            <div className="project-mobile-card__number">
              {String(index + 1).padStart(2, "0")}
            </div>
            <ProjectPreview
              image={project.image}
              imageAlt={project.imageAlt}
              isPlaceholder={project.isPlaceholder}
              category={project.category}
              period={project.period}
            />
            <div className="project-mobile-card__body">
              <span>{project.role}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ProjectMeta project={project} />
            </div>
          </article>
        ))}
      </div>

      <div className="project-archive sketch-container">
        <header data-sketch-reveal>
          <div>
            <PaperLabel>Project index</PaperLabel>
            <h3>Browse by discipline.</h3>
          </div>
          <div
            className="project-filters"
            role="group"
            aria-label="Filter kategori project"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={activeCategory === category ? "is-active" : ""}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </header>

        <div className="project-archive__grid">
          {filteredProjects.map((project) => (
            <details key={project.id} className="archive-project">
              <summary>
                <span>{String(project.id).padStart(2, "0")}</span>
                <strong>{project.name}</strong>
                <small>{project.category}</small>
                <ArrowDownRight size={18} aria-hidden="true" />
              </summary>
              <div>
                <p>{project.description}</p>
                <p>
                  {project.period} / {project.role}
                </p>
                <ProjectMeta project={project} />
              </div>
            </details>
          ))}
        </div>
      </div>

      <div className="field-notes sketch-container">
        <header data-sketch-reveal>
          <PaperLabel>Field notes / Coming soon</PaperLabel>
          <h3>Ideas waiting in the margins.</h3>
        </header>
        <div className="field-notes__list">
          {notes.map((note, index) => (
            <article key={note.id} data-sketch-reveal>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <small>
                  {note.category} / {note.readTime}
                </small>
                <h4>{note.title}</h4>
                <p>{note.excerpt}</p>
              </div>
              <PaperLabel>Coming soon</PaperLabel>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
