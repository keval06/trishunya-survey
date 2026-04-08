"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  { id: 1, title: "Highway Topo Survey", category: "Topography", img: "bg-slate-300" },
  { id: 2, title: "Commercial Foundation", category: "Construction", img: "bg-slate-400" },
  { id: 3, title: "Aerial City Mapping", category: "Drone", img: "bg-slate-500" },
  { id: 4, title: "River Boundary Marking", category: "Land", img: "bg-slate-600" },
  { id: 5, title: "Bridge Layout Setup", category: "Construction", img: "bg-slate-700" },
  { id: 6, title: "Volumetric Stockpile", category: "Drone", img: "bg-slate-800" },
];

const categories = ["All", "Topography", "Construction", "Drone", "Land"];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = activeTab === "All" 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <div className="w-full">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-4 justify-center mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
              activeTab === cat 
                ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30" 
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className={`relative h-72 rounded-2xl overflow-hidden group ${project.img}`}
            >
              {/* Note: Replace 'project.img' class with an actual <img src="..." /> tag later */}
              <div className="absolute inset-0 bg-[#0f172a]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-orange-400 text-xs font-bold uppercase tracking-wider mb-1">{project.category}</span>
                <h4 className="text-white text-xl font-bold">{project.title}</h4>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}