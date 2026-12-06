
import React from "react";
import { motion } from "framer-motion";
import { Activity, Leaf } from "lucide-react";

import Sidebar from "../components/Sidebar";
import DiseaseChecker from "../components/DiseaseChecker";

export default function DiseaseDetection() {
  return (
    <div className="flex h-screen w-screen bg-[#F8F9FA] font-sans antialiased gap-6 overflow-hidden">

      <Sidebar />

      <main className="flex-1 min-w-0 px-5 md:px-8 py-8 overflow-y-auto max-w-[1250px] mx-auto w-full">

        {/* PAGE HEADER */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="bg-emerald-50 p-3 rounded-xl text-emerald-700">
              <Activity className="w-6 h-6" />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                Disease Detection
                <Leaf className="w-6 h-6 text-emerald-600" />
              </h2>

              <p className="text-gray-500 mt-1">
                Check your plants for possible diseases with AI-powered analysis.
              </p>
            </div>
          </div>
        </motion.header>

        {/* UPLOAD SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <DiseaseChecker />
        </motion.section>

        {/* INFORMATION CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">

          <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
            <div className="text-2xl mb-2">💡</div>
            <h3 className="font-bold text-gray-800 text-sm">
              Use clear images
            </h3>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Good lighting and a focused image can help the analysis.
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
            <div className="text-2xl mb-2">🍃</div>
            <h3 className="font-bold text-gray-800 text-sm">
              Capture affected areas
            </h3>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Include visible spots, discolouration or damaged plant parts.
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
            <div className="text-2xl mb-2">🛡️</div>
            <h3 className="font-bold text-gray-800 text-sm">
              Review results carefully
            </h3>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              AI results are possible matches, not confirmed diagnoses.
            </p>
          </div>

        </section>

      </main>
    </div>
  );
}
