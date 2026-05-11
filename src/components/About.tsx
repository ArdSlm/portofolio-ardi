"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Cpu, Heart } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { personalInfo, education } from "@/lib/data";

const highlights = [
  {
    icon: Cpu,
    label: "Bidang Utama",
    value: "Automation Engineering",
    color: "text-amber-500",
    bg: "bg-amber-50 dark:bg-amber-950/40",
  },
  {
    icon: GraduationCap,
    label: "Universitas",
    value: "Universitas Diponegoro",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-950/40",
  },
  {
    icon: MapPin,
    label: "Lokasi",
    value: "Semarang, Jawa Tengah",
    color: "text-green-500",
    bg: "bg-green-50 dark:bg-green-950/40",
  },
  {
    icon: Heart,
    label: "Passion",
    value: "Embedded Systems & Robotika",
    color: "text-rose-500",
    bg: "bg-rose-50 dark:bg-rose-950/40",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="Tentang Saya"
          title="Siapa Ardi Salim?"
          description="Engineer muda yang gemar merancang sistem dari nol."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-gray-600 dark:text-gray-400 leading-relaxed text-[1.05rem]"
          >
            <p>
              Saya <strong className="text-gray-900 dark:text-white">Ardi Salim</strong>, mahasiswa
              Teknologi Rekayasa Otomasi di Universitas Diponegoro. Sejak masih di bangku sekolah,
              saya sudah jatuh cinta dengan dunia robotika—dan ketertarikan itu membawa saya ke sini,
              mendalami sistem otomasi, embedded systems, dan elektronika secara lebih serius.
            </p>
            <p>
              Saat ini, saya aktif di{" "}
              <strong className="text-gray-900 dark:text-white">
                Undip Robotic Development Center (URDC)
              </strong>{" "}
              sebagai electrical staff untuk tim ASV dan AUV. Saya juga menjadi asisten praktikum
              embedded systems, yang mengajarkan saya cara menjelaskan konsep teknis dengan cara yang
              mudah dipahami.
            </p>
            <p>
              Kekuatan saya ada di <strong className="text-gray-900 dark:text-white">hardware-software integration</strong>—dari
              mendesain PCB, memprogram mikrokontroler ESP32 dengan FreeRTOS, hingga membangun sistem
              IoT yang bisa dipantau melalui web. Saya tertarik pada project yang menggabungkan
              kreativitas teknis dengan dampak nyata.
            </p>
            <p>
              Di luar lab, saya suka berbagi ilmu—baik sebagai mentor ekskul robotika di beberapa
              sekolah, maupun sebagai kepala divisi akademik di himpunan mahasiswa. Bagi saya,
              belajar paling efektif ketika kita mengajarkannya pada orang lain.
            </p>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Highlight Cards */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className={`w-9 h-9 ${item.bg} rounded-lg flex items-center justify-center mb-3`}>
                    <item.icon size={18} className={item.color} />
                  </div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">{item.label}</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Education */}
            <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <GraduationCap size={18} className="text-amber-500" />
                Pendidikan
              </h3>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div
                    key={i}
                    className="flex gap-3 pb-4 last:pb-0 border-b last:border-0 border-gray-100 dark:border-gray-800"
                  >
                    <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white text-sm">
                        {edu.institution}
                      </p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">{edu.degree}</p>
                      <p className="text-amber-600 dark:text-amber-500 text-xs mt-0.5">{edu.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
