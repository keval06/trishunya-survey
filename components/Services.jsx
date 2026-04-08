'use client';
import React from 'react';
import { motion } from 'motion/react';
import { Map, Ruler, Building2, Mountain, Route, Plane } from 'lucide-react';

const services = [
  {
    title: "Land Survey",
    desc: "Comprehensive boundary and legal land surveys for residential and commercial properties.",
    icon: Map,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Topographic Survey",
    desc: "Detailed mapping of natural and man-made features including contours and elevations.",
    icon: Mountain,
    color: "bg-orange-50 text-orange-600"
  },
  {
    title: "Construction Layout",
    desc: "Precise marking of building foundations, utilities, and infrastructure for contractors.",
    icon: Building2,
    color: "bg-green-50 text-green-600"
  },
  {
    title: "Road & Highway Survey",
    desc: "Alignment and cross-section surveys for transportation infrastructure projects.",
    icon: Route,
    color: "bg-purple-50 text-purple-600"
  },
  {
    title: "Drone Survey (UAV)",
    desc: "High-resolution aerial mapping and 3D modeling using advanced drone technology.",
    icon: Plane,
    color: "bg-red-50 text-red-600"
  },
  {
    title: "GIS Mapping",
    desc: "Digital data collection and spatial analysis for urban planning and resource management.",
    icon: Ruler,
    color: "bg-teal-50 text-teal-600"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-orange-600 uppercase tracking-widest">Our Expertise</h2>
          <p className="mt-2 text-4xl font-extrabold text-blue-900 sm:text-5xl">
            Comprehensive Survey Services
          </p>
          <div className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            We combine traditional precision with modern technology to deliver the most accurate data for your projects.
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-all"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${service.color}`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.desc}
              </p>
              <button className="mt-6 text-blue-900 font-bold flex items-center gap-2 hover:text-orange-600 transition-colors">
                Learn More <Ruler size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
