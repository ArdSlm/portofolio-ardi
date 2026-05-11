"use client";

import { motion } from "framer-motion";
import { Trophy, Briefcase, Star } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { featuredWork } from "@/lib/data";

const typeIcons: Record<string, typeof Trophy> = {
  Achievement: Trophy,
  Project: Briefcase,
  Leadership: Star,
};

const typeStyles: Record<string, string> = {
  Achievement: "from-amber-400 to-orange-400",
  Project: "from-blue-400 to-indigo-500",
  Leadership: "from-purple-400 to-pink-400",
};

export default function Featured() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-gray-50 dark:bg-gray-950/50">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="Featured"
          title="Yang Paling Saya Banggakan"
          description="Tiga hal yang menurut saya paling menggambarkan siapa saya dan apa yang telah saya capai sejauh ini."
          align="center"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {featuredWork.map((item, i) => {
            const Icon = typeIcons[item.type] || Star;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-6 overflow-hidden"
              >
                {/* Background gradient blob */}
                <div
                  className={`absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br ${typeStyles[item.type]} opacity-10 group-hover:opacity-20 transition-opacity blur-2xl`}
                />

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${typeStyles[item.type]} flex items-center justify-center shadow-lg mb-5 relative`}>
                  <Icon size={22} className="text-white" />
                </div>

                {/* Type badge */}
                <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  {item.type}
                </span>

                {/* Emoji + Title */}
                <h3 className="font-bold text-gray-900 dark:text-white text-lg mt-1 mb-3 leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {item.emoji} {item.title}
                </h3>

                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
