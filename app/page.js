import Hero from '../components/Hero';
import Services from '../components/Services';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      
      {/* Trust Bar */}
      <div className="bg-blue-900 py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h4 className="text-4xl font-black text-orange-400">500+</h4>
              <p className="text-blue-200 text-xs uppercase tracking-widest mt-2 font-bold">Projects Completed</p>
            </div>
            <div>
              <h4 className="text-4xl font-black text-orange-400">10+</h4>
              <p className="text-blue-200 text-xs uppercase tracking-widest mt-2 font-bold">Years Experience</p>
            </div>
            <div>
              <h4 className="text-4xl font-black text-orange-400">100%</h4>
              <p className="text-blue-200 text-xs uppercase tracking-widest mt-2 font-bold">Accuracy Rate</p>
            </div>
            <div>
              <h4 className="text-4xl font-black text-orange-400">24/7</h4>
              <p className="text-blue-200 text-xs uppercase tracking-widest mt-2 font-bold">Support Available</p>
            </div>
          </div>
        </div>
      </div>

      <Services />

      {/* Featured Project Section (Brief) */}
      <section id="projects" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-sm font-bold text-orange-600 uppercase tracking-widest">Portfolio</h2>
              <p className="mt-2 text-4xl font-extrabold text-blue-900">Recent Projects</p>
            </div>
            <button className="text-blue-900 font-bold border-b-2 border-blue-900 pb-1 hover:text-orange-600 hover:border-orange-600 transition-all">
              View All Projects
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-3xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800" 
                alt="Highway Project" 
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 to-transparent flex flex-col justify-end p-8">
                <span className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">Road Survey</span>
                <h3 className="text-2xl font-bold text-white">National Highway Expansion</h3>
                <p className="text-blue-100 mt-2">Precise alignment and contour mapping for 50km stretch.</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" 
                alt="Commercial Project" 
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 to-transparent flex flex-col justify-end p-8">
                <span className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">Construction Layout</span>
                <h3 className="text-2xl font-bold text-white">Metro City Business Hub</h3>
                <p className="text-blue-100 mt-2">Foundation layout and verticality checks for 40-story tower.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
