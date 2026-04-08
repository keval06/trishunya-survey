"use client";
import { motion } from "framer-motion";
import { Target, Shield, Zap, Users, Award, Compass, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      title: "Sub-Centimeter Precision",
      desc: "In civil engineering, a millimeter matters. We tolerate zero errors in our data collection and final deliverables.",
      icon: <Target size={32} />
    },
    {
      title: "Tech-Driven Execution",
      desc: "We continuously invest in the latest DGPS, LiDAR, and UAV technologies to work faster and smarter.",
      icon: <Zap size={32} />
    },
    {
      title: "Uncompromising Integrity",
      desc: "Honest reporting, transparent pricing, and strict adherence to legal boundary guidelines.",
      icon: <Shield size={32} />
    },
    {
      title: "Client-Centric Approach",
      desc: "We don't just hand over AutoCAD files; we consult with your engineers to ensure the data is perfectly integrated.",
      icon: <Users size={32} />
    }
  ];

  return (
    <main className="min-h-screen bg-white pt-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="px-6 py-20 max-w-7xl mx-auto text-center border-b border-slate-100">
        <motion.span 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4 block"
        >
          Who We Are
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-[#0f172a] tracking-tight leading-tight"
        >
          Mapping the Future of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
            India's Infrastructure.
          </span>
        </motion.h1>
      </section>

      {/* 2. THE STORY / MISSION */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-[#0f172a] font-bold text-sm">
              <Compass className="text-orange-500" size={18} /> Established 2014
            </div>
            <h2 className="text-4xl font-black text-[#0f172a] leading-tight">
              We bridge the gap between architectural vision and physical reality.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Trishunya Survey was founded with a singular goal: to provide the civil construction and real estate industries with highly reliable, rapidly deployed geomatics data. 
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Before the first excavator digs or the first column is poured, our teams are on the ground ensuring that every coordinate aligns perfectly with your master plan. We are the first ones on the site, and our accuracy dictates the success of everything that follows.
            </p>
            
            <div className="flex gap-8 pt-4">
              <div>
                <h4 className="text-4xl font-black text-orange-500">10+</h4>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mt-1">Years Active</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-orange-500">500+</h4>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mt-1">Projects Done</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-[2rem] overflow-hidden bg-slate-100 border-2 border-slate-200 flex items-center justify-center group"
          >
            {/* Add Team/Field Image Here */}
            <span className="text-slate-400 font-bold uppercase tracking-widest z-10">Image: Survey Team in Field</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0f172a]/80 to-transparent z-0"></div>
            
            {/* Trust Badge overlay */}
            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm p-6 rounded-2xl z-10 shadow-2xl max-w-[250px]">
              <Award className="text-orange-500 mb-3" size={32} />
              <p className="font-bold text-[#0f172a]">ISO 9001:2015</p>
              <p className="text-sm text-slate-600">Certified for Quality Management Systems</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-black text-[#0f172a]">Our Core Values</h2>
            <p className="mt-6 text-lg text-slate-600">The principles that govern our field operations and client relationships.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 mb-8">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0f172a] mb-4">{val.title}</h3>
                <p className="text-slate-600 leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP / TEAM (Optional but highly recommended) */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-black text-[#0f172a] mb-16">Leadership Team</h2>
          
          <div className="flex flex-wrap justify-center gap-12">
            {/* Team Member 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="w-full md:w-80 text-left"
            >
              <div className="w-full h-96 bg-slate-200 rounded-3xl mb-6 border-2 border-slate-100 flex items-center justify-center overflow-hidden">
                <span className="text-slate-400 font-bold text-sm">Portrait Placeholder</span>
              </div>
              <h3 className="text-2xl font-bold text-[#0f172a]">Keval Parmar</h3>
              <p className="text-orange-600 font-bold text-sm uppercase tracking-wider mb-3">Founder & Chief Surveyor</p>
              <p className="text-slate-600">Leading the strategic vision and technological adoption for complex topography.</p>
            </motion.div>

            {/* Add more team members as needed by copying the block above */}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-[#0f172a] rounded-[3rem] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid-pattern.svg')] opacity-10"></div>
          <h2 className="text-4xl font-black text-white relative z-10">Let's discuss your next project.</h2>
          <p className="text-slate-300 mt-4 mb-10 text-lg relative z-10 max-w-2xl mx-auto">
            Partner with a survey team that understands the stakes of modern civil engineering.
          </p>
          <div className="flex justify-center relative z-10">
            <a href="/contact" className="inline-flex items-center gap-3 px-10 py-5 bg-orange-500 text-white rounded-2xl font-bold text-xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30">
              Contact Us <ArrowRight size={24} />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}