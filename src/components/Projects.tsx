"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Link2, Wrench } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { projects } from "@/lib/data";

type Project = typeof projects[0];

const categories = ["Semua", "Embedded", "IoT", "Hardware"];

const categoryColors: Record<string, string> = {
  Embedded: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/60",
  IoT: "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/60",
  Hardware: "bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800/60",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col"
    >
      {/* Card Header */}
      <div className="relative p-6 pb-4">
        {project.featured && (
          <span className="absolute top-4 right-4 text-xs px-2 py-0.5 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 rounded-full border border-amber-200 dark:border-amber-800/60 font-medium">
            ⭐ Featured
          </span>
        )}
        <div className="mb-3">
          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${categoryColors[project.category] || ""}`}>
            {project.category}
          </span>
        </div>
        <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
          {project.name}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Role */}
      <div className="px-6 pb-3">
        <p className="text-xs text-gray-400 dark:text-gray-500">
          <span className="font-medium text-gray-600 dark:text-gray-300">Peran: </span>
          {project.role}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
          <span className="font-medium text-gray-600 dark:text-gray-300">Periode: </span>
          {project.period}
        </p>
      </div>

      {/* Tech Stack */}
      <div className="px-6 pb-4 flex-1">
        <div className="flex items-center gap-1.5 mb-2">
          <Wrench size={12} className="text-gray-400" />
          <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">Tech Stack</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      {(project.demoUrl || project.githubUrl) && (
        <div className="px-6 pb-6 flex gap-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400 hover:underline font-medium"
            >
              <ExternalLink size={12} /> Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400 hover:underline font-medium"
            >
              <Link2 size={12} /> GitHub
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filtered =
    activeCategory === "Semua"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="Projects"
          title="Yang Sudah Saya Bangun"
          description="Kumpulan project dari embedded systems, IoT, hingga desain hardware—masing-masing dengan ceritanya sendiri."
        />

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                activeCategory === cat
                  ? "bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-200 dark:shadow-amber-900/30"
                  : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-amber-300 dark:hover:border-amber-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
