import { Link } from "react-router-dom";
import { Waves, Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary-600 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-white">
              <div className="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
                <Waves className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold font-heading tracking-tight">One2Kite</span>
            </Link>
            <p className="text-sm pt-2">
              Premium kitesurfschool in Nederland. Leer veilig en snel met gecertificeerde instructeurs.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5"/></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5"/></a>
              <a href="#" className="hover:text-white transition-colors"><Youtube className="w-5 h-5"/></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold font-heading mb-6">Lessen & Verhuur</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/lessen" className="hover:text-white transition-colors">Kitesurflessen</Link></li>
              <li><Link to="/prive-les" className="hover:text-white transition-colors">Privélessen</Link></li>
              <li><Link to="/kitesurfkamp" className="hover:text-white transition-colors">Kitesurfkampen</Link></li>
              <li><Link to="/verhuur" className="hover:text-white transition-colors">Materiaal Verhuur</Link></li>
              <li><Link to="/locaties" className="hover:text-white transition-colors">Onze Locaties</Link></li>
            </ul>
          </div>

          {/* Over */}
          <div>
            <h4 className="text-white font-semibold font-heading mb-6">Overige</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/over" className="hover:text-white transition-colors">Over One2Kite</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Kitesurf Blog</Link></li>
              <li><Link to="/reviews" className="hover:text-white transition-colors">Reviews</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Veelgestelde Vragen</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Nieuwsbrief */}
          <div>
            <h4 className="text-white font-semibold font-heading mb-6">Nieuwsbrief</h4>
            <p className="text-sm mb-4">Blijf op de hoogte van de beste wind en nieuwe lessen.</p>
            <form className="flex shadow-sm rounded-xl overflow-hidden" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Je e-mailadres" 
                className="bg-slate-800 border-none text-white px-4 py-3 text-sm w-full focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              <button type="submit" className="bg-primary-500 hover:bg-primary-600 text-white px-4 font-medium transition-colors">
                Meld aan
              </button>
            </form>
          </div>

        </div>
        
        <div className="border-t border-slate-700 mt-16 pt-8 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} One2Kite. Alle rechten voorbehouden.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Algemene Voorwaarden</a>
            <a href="#" className="hover:text-white">Privacybeleid</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
