import { skills } from "@/lib/data";
import {
  PaperLabel,
  SectionHeading,
} from "@/components/SketchPrimitives";

function ToolSketch({ index }: { index: number }) {
  const drawings = [
    <path key="chip" d="M22 22H78V78H22ZM10 34H22M10 50H22M10 66H22M78 34H90M78 50H90M78 66H90M34 10V22M50 10V22M66 10V22M34 78V90M50 78V90M66 78V90M38 39H62V61H38Z" />,
    <path key="board" d="M14 20H86V80H14ZM27 33H45V48H27ZM55 33H73M55 44H78M27 62H73M33 20V10M67 20V10M25 80V90M75 80V90" />,
    <path key="factory" d="M12 82V42L35 56V39L58 54V24H86V82ZM22 67H31M44 67H53M67 67H77M66 24V13H78V24" />,
    <path key="tools" d="M19 74L55 38M48 25L62 11L74 23L60 37M25 56L13 68L32 87L44 75M59 60L87 88M69 50L91 72" />,
    <path key="code" d="M38 28L16 50L38 72M62 28L84 50L62 72M57 14L43 86" />,
    <path key="people" d="M50 46C61 46 69 37 69 26C69 15 61 8 50 8C39 8 31 15 31 26C31 37 39 46 50 46ZM17 91C19 67 30 55 50 55C70 55 81 67 83 91M20 30C10 31 5 38 5 48C5 57 11 64 20 65M80 30C90 31 95 38 95 48C95 57 89 64 80 65" />,
  ];

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {drawings[index % drawings.length]}
    </svg>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="sketch-section tools-section"
      data-motion-section
    >
      <div className="sketch-container">
        <SectionHeading
          number="03"
          eyebrow="Tools table"
          title="Built with practical tools."
          description="Kemampuan yang dipakai untuk membawa ide dari sketsa rangkaian menuju sistem yang bisa diuji."
        />

        <div className="tool-board">
          {Object.entries(skills).map(([category, skillList], index) => (
            <article
              key={category}
              className="tool-card"
              data-sketch-reveal
            >
              <div className="tool-card__top">
                <ToolSketch index={index} />
                <span>0{index + 1}</span>
              </div>
              <PaperLabel>{category}</PaperLabel>
              <ul>
                {skillList.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <svg
                viewBox="0 0 320 20"
                className="tool-card__underline"
                aria-hidden="true"
              >
                <path d="M3 11C76 3 156 17 317 8" />
              </svg>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
