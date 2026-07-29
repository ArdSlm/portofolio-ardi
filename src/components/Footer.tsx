import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="sketch-footer">
      <div className="sketch-container sketch-footer__inner">
        <div>
          <strong>AS.</strong>
          <p>Automation Engineering Portfolio</p>
        </div>
        <div className="sketch-footer__links">
          <a href={`mailto:${personalInfo.email}`}>Email</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={personalInfo.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <div className="sketch-footer__end">
          <span>© {new Date().getFullYear()} {personalInfo.name}</span>
          <a href="#home">
            Back to top <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
