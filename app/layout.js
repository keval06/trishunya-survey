import Navbar from '../components/Navbar';
import './globals.css';

export const metadata = {
  title: "Trishunya Survey | Professional Civil Survey Services",
  description: "Precision survey solutions for modern infrastructure. Land survey, topographic survey, and construction layout work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-gray-800 antialiased">
        <Navbar />
        {children}
        <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="text-2xl font-bold tracking-tighter">
                TRISHUNYA <span className="text-orange-600">SURVEY</span>
              </span>
            </div>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Leading the way in precision surveying and civil engineering solutions across India.
            </p>
            <div className="flex justify-center space-x-6 mb-8">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
            </div>
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Trishunya Survey Site. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
