"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Building2, Calendar, MapPin, ChevronDown } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { experiences } from "@/lib/data";

const typeColors: Record<string, string> = {
  Academic: "bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/60",
  Organization: "bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800/60",
  Mentoring: "bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800/60",
};

function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="relative"
    >
      {/* Timeline line */}
      <div className="absolute left-6 top-14 bottom-0 w-px bg-gradient-to-b from-amber-300 dark:from-amber-600 to-transparent" />

      <div className="flex gap-4">
        {/* Timeline dot */}
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md shadow-amber-200 dark:shadow-amber-900/30 relative z-10 mt-1">
          <Briefcase size={20} className="text-white" />
        </div>

        {/* Card */}
        <div className="flex-1 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full p-5 text-left"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">
                    {exp.role}
                  </h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${typeColors[exp.type]}`}>
                    {exp.type}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <Building2 size={13} />
                    {exp.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={13} />
                    {exp.period}
                  </span>
                  {exp.location && (
                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {exp.location}
                    </span>
                  )}
                </div>
              </div>
              <motion.div
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-gray-400 flex-shrink-0 mt-1"
              >
                <ChevronDown size={18} />
              </motion.div>
            </div>
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <ul className="px-5 pb-5 space-y-2">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0 mt-2" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 bg-gray-50 dark:bg-gray-950/50">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="Pengalaman"
          title="Perjalanan Karir & Organisasi"
          description="Dari laboratorium embedded systems, tim robotika, hingga berbagi ilmu sebagai mentor."
        />

        <div className="space-y-4 max-w-3xl">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
