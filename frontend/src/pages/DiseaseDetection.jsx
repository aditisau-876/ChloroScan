
import React from "react";
import Sidebar from "../components/Sidebar";
import DiseaseChecker from "../components/DiseaseChecker";
import { Activity, Leaf } from "lucide-react";

export default function DiseaseDetection() {
  return (
    <div className="flex min-h-screen bg-[#F5F8F5]">

      <Sidebar />

      <main className="flex-1 min-w-0 px-5 py-8 md:px-8 overflow-y-auto">

        <div className="max-w-5xl mx-auto">

          <header className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-emerald-100 text-emerald-700 p-3 rounded-xl">
                <Activity className="w-7 h-7" />
              </div>

              <div>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
                  ChloroScan AI
                </p>

                <h1 className="text-3xl font-extrabold text-[#1b4d3e]">
                  Disease Detection
                </h1>
              </div>
            </div>

            <p className="text-gray-500 max-w-2xl leading-relaxed">
              Identify possible plant diseases using an image of an affected
              leaf, flower, fruit, or bark. Upload a clear image to get
              AI-generated possible matches.
            </p>
          </header>

          <div className="bg-gradient-to-r from-[#164d32] to-[#267c4c] rounded-2xl p-6 md:p-8 mb-7 text-white relative overflow-hidden">

            <div className="relative z-10 max-w-xl">
              <div className="flex items-center gap-2 text-emerald-100 text-sm font-semibold mb-3">
                <Leaf className="w-4 h-4" />
                SMART PLANT HEALTH ANALYSIS
              </div>

              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Keep your plants healthy.
              </h2>

              <p className="text-emerald-50/80 text-sm leading-relaxed">
                Get possible disease matches from Pl@ntNet and learn when
                further inspection may be needed.
              </p>
            </div>

            <Leaf className="absolute -right-5 -bottom-10 w-48 h-48 text-white/10 rotate-[-25deg]" />
          </div>

          <DiseaseChecker />

        </div>

      </main>
    </div>
  );
}
