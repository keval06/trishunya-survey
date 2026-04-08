"use client";
import { motion } from "framer-motion";
import { Ruler, Map, Plane, Building2, CheckCircle2 } from "lucide-react";
import Gallery from "../../components/Gallery.jsx"
export default function ServicesPage() {
  const detailedServices = [
    {
      id: "land",
      title: "Land & Boundary Surveying",
      desc: "Establishing legal boundaries, sub-divisions, and cadastral mapping with pinpoint DGPS accuracy.",
      icon: <Ruler size={40} className="text-orange-500" />,
      points: ["Boundary Demarcation", "Plot Subdivision", "Land Area Calculation", "Dispute Resolution Surveys"],
      reversed: false,
    },
    {
      id: "topo",
      title: "Topographic & Contour Mapping",
      desc: "Detailed 3D terrain models to give architects and engineers the exact lay of the land before design begins.",
      icon: <Map size={40} className="text-orange-500" />,
      points: ["Grid Leveling", "Contour Generation", "Existing Utilities Mapping", "As-Built Surveys"],
      reversed: true,
    },
    {
      id: "drone",
      title: "Drone (UAV) Mapping & LiDAR",
      desc: "Rapid data collection for massive land areas. We deliver high-res orthomosaic maps and volumetric data.",
      icon: <Plane size={40} className="text-orange-500" />,
      points: ["Volumetric Analysis (Mining/Stockpile)", "Orthomosaic Mapping", "3D Point Cloud", "Route Corridor Mapping"],
      reversed: false,
    },
    {
      id: "construction",
      title: "Construction Layout & Staking",
      desc: "Translating architectural plans to the physical ground. We ensure your pillars, roads, and foundations are built exactly where designed.",
      icon: <Building2 size={40} className="text-orange-500" />,
      points: ["Column & Footing Marking", "Road Alignment", "Pile Staking", "Verticality Checks"],
      reversed: true,
    }
  ];

  return (
    <main className="min-h-screen bg-white pt-24 pb-20">
      
      {/* HEADER SECTION */}
      <section className="px-6 py-16 max-w-5xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black text-[#0f172a] tracking-tight"
        >
          Comprehensive <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">Geomatics Solutions</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto"
        >
          From untouched terrain to finished skyscrapers, we provide the accurate data required at every stage of the project lifecycle.
        </motion.p>
      </section>

      {/* DETAILED SERVICES LIST (Alternating Layout) */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="space-y-32">
          {detailedServices.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col gap-12 items-center ${service.reversed ? 'md:flex-row-reverse' : 'md:flex-row'}`}
            >
              {/* Text Side */}
              <div className="flex-1 space-y-6">
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center border border-orange-100">
                  {service.icon}
                </div>
                <h2 className="text-4xl font-black text-[#0f172a]">{service.title}</h2>
                <p className="text-lg text-slate-600 leading-relaxed">{service.desc}</p>
                <ul className="space-y-3 pt-4">
                  {service.points.map((point, i) => (
                    <li key={i} className="flex items-center gap-3 text-[#0f172a] font-semibold">
                      <CheckCircle2 className="text-orange-500" size={20} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image Side Placeholder */}
              <div className="flex-1 w-full">
                <div className="w-full h-[400px] bg-slate-100 rounded-3xl border-2 border-slate-200 flex items-center justify-center relative overflow-hidden group">
                   {/* ADD YOUR NEXT/IMAGE HERE LATER */}
                   <span className="text-slate-400 font-bold uppercase tracking-widest z-10">Image / {service.title}</span>
                   <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-50 opacity-50"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-32 px-6 bg-slate-50 border-t border-slate-200 mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#0f172a] mb-12">Proof of Precision</h2>
          <Gallery />
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-[#0f172a] rounded-[3rem] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full blur-[100px] opacity-20"></div>
          <h2 className="text-4xl font-black text-white relative z-10">Need a reliable survey team?</h2>
          <p className="text-slate-300 mt-4 mb-10 text-lg relative z-10">Download our company profile or contact us directly to discuss your project parameters.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <a href="/contact" className="px-8 py-4 bg-orange-500 text-white rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors">
              Schedule Site Visit
            </a>
            <button className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-xl font-bold text-lg hover:bg-white/20 transition-colors">
              Download Brochure
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}