import { Button } from "@/components/Button";
import { MapPin, Wind, ParkingCircle, Info, Navigation2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const SPOTS = [
  {
    id: "workum",
    name: "Workum",
    region: "Friesland",
    wind: "ZW, W, NW",
    water: "Vlak en ondiep",
    parking: "Ruim en gratis aan het strand",
    facilities: ["Strandpaviljoen", "Toiletten", "Kiteshop", "Douches (seizoen)"],
    status: "Toegestaan",
    desc: "De ultieme beginnersspot van Nederland. Kilometers lang ondiep water en heel constant vlak water. Perfect om veilig te leren kitesurfen."
  },
  {
    id: "mirns",
    name: "Mirns",
    region: "Friesland",
    wind: "Z, ZW, W",
    water: "Vlak en zeer ondiep",
    parking: "Betaald parkeren direct aan de spot",
    facilities: ["Paviljoen Mirnser Klif", "Toiletten"],
    status: "Toegestaan in aangewezen zone",
    desc: "Een prachtige spot aan het IJsselmeer. Het water is kniediep ver de plas op, wat vertrouwen geeft bij je eerste board starts."
  },
  {
    id: "brouwersdam",
    name: "Brouwersdam",
    region: "Zeeland/Zuid-Holland",
    wind: "ZW, W, NW, N",
    water: "Chop / Golven",
    parking: "Gratis op de dam (kan druk zijn)",
    facilities: ["Diverse beachclubs", "Toiletten"],
    status: "Toegestaan buiten zwemzones",
    desc: "Dé hotspot van Nederland. Perfect voor intermediate en advanced kiters. Open zee met chop en golven. Een uitstekende plek voor privélessen in de golven."
  },
  {
    id: "oostvoorne",
    name: "Oostvoorne (Autostrand)",
    region: "Zuid-Holland",
    wind: "ZW, W, NW",
    water: "Vlak water (getij afhankelijk)",
    parking: "Rijden op strand in aangewezen zone",
    facilities: ["Gelegen aan natuurgebied", "Geen vaste faciliteiten direct op spot"],
    status: "Toegestaan (binnen de borden)",
    desc: "Een enorme zandvlakte met ondiep water bij vloed. Ideaal leswater omdat je overal kunt staan. Let wel op de getijtijden."
  }
];

export function Locations() {
  const [activeSpot, setActiveSpot] = useState(SPOTS[0]);

  return (
    <div className="pt-24 pb-12 bg-white min-h-screen">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12">
        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-slate-900 leading-tight">
          Onze Leslocaties
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl">
          Nederland is een van de beste plekken ter wereld om te leren kitesurfen. Wij focussen ons op vlak water spots voor de optimale en veiligste leercurve.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Map/Image Placeholder */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-slate-100 flex items-center justify-center min-h-[400px] lg:min-h-[600px] relative border border-slate-200">
            {/* Visual representation of a map */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-500/20 via-transparent to-transparent"></div>
            
            <img 
               src="https://images.unsplash.com/photo-1549449836-1e6ac68ceec5?q=80&w=2670&auto=format&fit=crop" 
               alt="Aan het strand"
               className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/40" />

            {/* Simulated Map Markers */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white inline-block text-sm font-medium self-end">
                 Klik op een spot voor <br/>meer informatie 👉
              </div>
              
              <div className="flex gap-2">
                 <div className="bg-white px-4 py-2 rounded-full font-bold flex items-center gap-2 shadow-lg">
                    <MapPin className="text-primary-500 w-5 h-5"/>
                    Geselecteerd: {activeSpot.name}
                 </div>
              </div>
            </div>
          </div>

          {/* Spot Selection & Details */}
          <div className="lg:col-span-5 flex flex-col h-full">
            
            {/* Spot Selector Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {SPOTS.map(spot => (
                <button
                  key={spot.id}
                  onClick={() => setActiveSpot(spot)}
                  className={cn(
                    "text-left p-4 rounded-xl transition-all duration-200 border",
                    activeSpot.id === spot.id 
                      ? "bg-primary-50 border-primary-500 shadow-md shadow-primary-500/10" 
                      : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  )}
                >
                  <div className={cn("font-bold font-heading text-sm mb-1 line-clamp-1", activeSpot.id === spot.id ? "text-primary-700" : "text-slate-900")}>
                    {spot.name}
                  </div>
                  <div className="text-xs text-slate-500">{spot.region}</div>
                </button>
              ))}
            </div>

            {/* Active Spot Details */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8 flex-1 shadow-sm flex flex-col">
              <div className="mb-6">
                <h2 className="text-3xl font-bold font-heading mb-2">{activeSpot.name}</h2>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold uppercase tracking-wider">
                  <CheckIcon className="w-3.5 h-3.5" />
                  {activeSpot.status}
                </span>
              </div>
              
              <p className="text-slate-600 mb-8 leading-relaxed">
                {activeSpot.desc}
              </p>

              <div className="space-y-6 mb-8 flex-1">
                 <DetailRow icon={Wind} label="Windrichtingen" value={activeSpot.wind} />
                 <DetailRow icon={Navigation2} label="Watercondities" value={activeSpot.water} />
                 <DetailRow icon={ParkingCircle} label="Parkeren" value={activeSpot.parking} />
                 
                 <div>
                    <div className="flex items-center gap-3 text-sm font-semibold text-slate-900 mb-3">
                       <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                         <Info className="w-4 h-4" />
                       </div>
                       Faciliteiten
                    </div>
                    <ul className="grid grid-cols-2 gap-2 ml-11">
                       {activeSpot.facilities.map((f, i) => (
                         <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                           {f}
                         </li>
                       ))}
                    </ul>
                 </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <Button className="w-full">Boek les op deze locatie</Button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 flex-shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <div className="text-sm font-semibold text-slate-900">{label}</div>
        <div className="text-sm text-slate-600 font-medium">{value}</div>
      </div>
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={className}>
       <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
