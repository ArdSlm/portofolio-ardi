"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Tag, ArrowRight } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { notes } from "@/lib/data";

const allCategories = ["Semua", ...Array.from(new Set(notes.map((n) => n.category)))];

export default function Notes() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [query, setQuery] = useState("");

  const filtered = notes.filter((note) => {
    const matchCat = activeCategory === "Semua" || note.category === activeCategory;
    const matchQuery =
      query === "" ||
      note.title.toLowerCase().includes(query.toLowerCase()) ||
      note.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <section id="notes" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="Catatan & Artikel"
          title="Coretan dari Lab & Kelas"
          description="Refleksi, studi kasus, dan catatan belajar dari perjalanan saya sebagai engineer."
        />

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <input
            type="text"
            placeholder="Cari catatan..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
          />
          <div className="flex gap-2 flex-wrap">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all border whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-200 dark:shadow-amber-900/30"
                    : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-amber-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Notes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.length > 0 ? (
            filtered.map((note, i) => (
              <motion.article
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
              >
                {/* Emoji Header */}
                <div className="p-6 pb-0">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                    {note.emoji}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                      <Tag size={11} />
                      {note.category}
                    </span>
                    <span className="text-gray-300 dark:text-gray-700">•</span>
                    <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                      <Clock size={11} />
                      {note.readTime}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {note.title}
                  </h3>
                </div>
                <div className="p-6 pt-3 flex-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {note.excerpt}
                  </p>
                </div>
                <div className="px-6 pb-5">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-600 dark:text-amber-400 group-hover:gap-2.5 transition-all">
                    Baca selengkapnya <ArrowRight size={14} />
                  </span>
                </div>
              </motion.article>
            ))
          ) : (
            <div className="col-span-3 text-center py-16 text-gray-400 dark:text-gray-600">
              <p className="text-4xl mb-3">🔍</p>
              <p>Tidak ada catatan yang cocok.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
