"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import { skills } from "@/lib/data";

const categoryColors: Record<string, { badge: string; label: string }> = {
  "Embedded Systems": {
    badge: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/50",
    label: "text-amber-600 dark:text-amber-500",
  },
  "Hardware & PCB": {
    badge: "bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800/50",
    label: "text-purple-600 dark:text-purple-500",
  },
  "Industrial Automation": {
    badge: "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/50",
    label: "text-blue-600 dark:text-blue-500",
  },
  "Software & Tools": {
    badge: "bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800/50",
    label: "text-green-600 dark:text-green-500",
  },
  "Web & Programming": {
    badge: "bg-cyan-50 dark:bg-cyan-950/40 text-cyan-700 dark:text-cyan-400 border-cyan-200 dark:border-cyan-800/50",
    label: "text-cyan-600 dark:text-cyan-500",
  },
  "Soft Skills": {
    badge: "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800/50",
    label: "text-rose-600 dark:text-rose-500",
  },
};

function SkillBadge({ skill, badge }: { skill: string; badge: string }) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium border transition-all cursor-default ${badge}`}
    >
      {skill}
    </motion.span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 bg-gray-50 dark:bg-gray-950/50">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="Skills"
          title="Yang Saya Kuasai"
          description="Dari hardware hingga software—saya suka membangun sistem yang lengkap dari ujung ke ujung."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(skills).map(([category, skillList], catIndex) => {
            const colors = categoryColors[category] || {
              badge: "bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700",
              label: "text-gray-600 dark:text-gray-400",
            };

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: catIndex * 0.08 }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className={`text-sm font-bold uppercase tracking-wide mb-4 ${colors.label}`}>
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <SkillBadge key={skill} skill={skill} badge={colors.badge} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
