"use client";
import { motion } from "framer-motion";
import { MapPin, Calendar, HardHat, Drone, ArrowRight, Target, Ruler } from "lucide-react";

// Dummy Data for Premium Civil Projects
const featuredProjects = [
  {
    id: 1,
    title: "High-Speed Rail Topography",
    client: "National Infrastructure Board",
    location: "Ahmedabad - Mumbai Corridor",
    timeline: "8 Months",
    area: "350+ km",
    tech: ["DGPS", "LiDAR", "Total Station"],
    desc: "A massive topographic and contour mapping project requiring sub-centimeter accuracy for the alignment of the new high-speed rail network. We navigated dense urban areas and difficult terrains to deliver 3D point clouds ahead of schedule.",
    imagePlaceholder: "bg-slate-800"
  },
  {
    id: 2,
    title: "GIFT City Commercial Twin Towers",
    client: "Apex Developers",
    location: "GIFT City, Gandhinagar",
    timeline: "14 Months",
    area: "5 Acres",
    tech: ["Robotic Total Station", "Auto Level"],
    desc: "Complete construction layout and verticality checking for a 45-story commercial twin tower. Our continuous on-site presence ensured that core walls, columns, and elevator shafts maintained perfect alignment from foundation to peak.",
    imagePlaceholder: "bg-blue-900"
  }
];

const gridProjects = [
  { title: "Riverfront Phase II Mapping", category: "Drone Survey", area: "12 km stretch" },
  { title: "Solar Park Boundary Staking", category: "Land Survey", area: "500 Acres" },
  { title: "Expressway Earthwork Volumetrics", category: "Quantity Survey", area: "45 km" },
  { title: "Heritage Site Photogrammetry", category: "Drone Survey", area: "12 Acres" },
  { title: "Industrial Estate Contour", category: "Topography", area: "150 Acres" },
  { title: "Metro Rail Pillar Layout", category: "Construction", area: "8 Stations" },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white pt-24 pb-20">
      
      {/* 1. PAGE HERO */}
      <section className="px-6 py-20 max-w-7xl mx-auto text-center border-b border-slate-100">
        <motion.span 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4 block"
        >
          Our Portfolio
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-[#0f172a] tracking-tight leading-tight"
        >
          Engineering Data <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
            Delivered Flawlessly.
          </span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
        >
          Explore our track record of providing high-accuracy surveying solutions for highways, high-rises, and massive infrastructure developments.
        </motion.p>
      </section>

      {/* 2. FEATURED CASE STUDIES */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <Target className="text-orange-500" size={32} />
          <h2 className="text-3xl md:text-4xl font-black text-[#0f172a]">Featured Case Studies</h2>
        </div>

        <div className="space-y-24">
          {featuredProjects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group"
            >
              <div className={`w-full h-[60vh] min-h-[400px] ${project.imagePlaceholder} rounded-[2rem] overflow-hidden relative shadow-2xl shadow-slate-200/50 mb-10`}>
                 {/* Replace this div with <Image src={...} fill className="object-cover" /> later */}
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent"></div>
                 <div className="absolute bottom-10 left-10 text-white z-10">
                    <span className="bg-orange-500 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">
                      {project.client}
                    </span>
                    <h3 className="text-4xl md:text-6xl font-black">{project.title}</h3>
                 </div>
              </div>

              <div className="grid md:grid-cols-12 gap-10 pl-4 md:pl-10">
                <div className="md:col-span-8">
                  <h4 className="text-2xl font-bold text-[#0f172a] mb-4">Project Overview</h4>
                  <p className="text-lg text-slate-600 leading-relaxed">{project.desc}</p>
                </div>
                
                <div className="md:col-span-4 bg-slate-50 p-8 rounded-3xl border border-slate-100">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <MapPin className="text-orange-500" />
                      <div>
                        <p className="text-sm font-bold text-slate-400">Location</p>
                        <p className="font-semibold text-[#0f172a]">{project.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Calendar className="text-orange-500" />
                      <div>
                        <p className="text-sm font-bold text-slate-400">Duration</p>
                        <p className="font-semibold text-[#0f172a]">{project.timeline}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Ruler className="text-orange-500" />
                      <div>
                        <p className="text-sm font-bold text-slate-400">Scale</p>
                        <p className="font-semibold text-[#0f172a]">{project.area}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-slate-200">
                    <p className="text-sm font-bold text-slate-400 mb-3">Tech Deployed</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-700">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. EXTENDED PROJECT GRID */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-[#0f172a]">Recent Executions</h2>
            <button className="hidden md:flex items-center gap-2 font-bold text-orange-600 hover:text-[#0f172a] transition-colors">
              View Complete Archive <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridProjects.map((proj, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-orange-200 hover:shadow-xl transition-all group"
              >
                <span className="text-orange-500 text-xs font-bold uppercase tracking-wider mb-2 block">
                  {proj.category}
                </span>
                <h3 className="text-xl font-bold text-[#0f172a] mb-6 group-hover:text-orange-600 transition-colors">
                  {proj.title}
                </h3>
                <div className="flex items-center gap-2 text-slate-500 font-medium">
                  <Ruler size={16} /> {proj.area}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION */}
      <section className="py-32 px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-gradient-to-br from-[#0f172a] to-blue-950 rounded-[3rem] p-12 md:p-24 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10" 
               style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2V0h2v20h2V0h2v20h2V0h2v20h2V0h2v20h2v2H20v-1.5zM0 20h2v20H0V20zm4 0h2v20H4V20zm4 0h2v20H8V20zm4 0h2v20h-2V20zm4 0h2v20h-2V20zm4 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2z' fill='%23ffffff' fill-rule='evenodd'/%3E%3C/svg%3E")` }} />
          
          <h2 className="text-4xl md:text-6xl font-black text-white relative z-10 leading-tight">
            Ready to add your project <br/>to our portfolio?
          </h2>
          <p className="mt-6 text-xl text-blue-200 relative z-10 max-w-2xl mx-auto">
            Contact our engineering team today. We provide precise estimates and fast mobilization anywhere in India.
          </p>
          <div className="mt-12 relative z-10">
            <a href="/contact" className="inline-flex items-center gap-3 px-10 py-5 bg-orange-500 text-white rounded-2xl font-bold text-xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30 hover:scale-105 transform">
              Start a Conversation <ArrowRight size={24} />
            </a>
          </div>
        </motion.div>
      </section>

    </main>
  );
}