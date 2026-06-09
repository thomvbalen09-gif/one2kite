import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/Button";

const FAQ_CATEGORIES = [
  {
    category: "Boekingen & Voorwaarden",
    qs: [
      { q: "Hoe kan ik een les inboeken?", a: "Je kunt direct via onze website een datum selecteren of contact met ons opnemen via WhatsApp. De bestelling is direct definitief na betaling." },
      { q: "Wat gebeurt er als er geen wind staat?", a: "Kitesurfen is 100% afhankelijk van het weer. Als we inschatten dat het onveilig is of er te weinig wind staat, annuleren we de les en mag je gratis een nieuw moment inplannen. Je bent je geld dus nooit kwijt!" },
      { q: "Zijn er annuleringskosten?", a: "Annuleren kan kosteloos tot 48 uur voor aanvang. Binnen 48 uur brengen we 50% in rekening i.v.m. de gereserveerde instructeur." }
    ]
  },
  {
    category: "Veiligheid & Materiaal",
    qs: [
      { q: "Gebruiken jullie veilig materiaal?", a: "We gebruiken uitsluitend de nieuwste kites en barensystemen van Duotone (vervangen we elk kalenderjaar). Alle veiligheidssystemen worden elke week geïnspecteerd." },
      { q: "Krijg ik een helm en zwemvest?", a: "Ja! Bij elke les is het verplicht om een helm en zwemvest/-impactvest van ons te dragen. Dit is standaard in de prijs inbegrepen." },
      { q: "Hoe diep is het water?", a: "We geven les op de plekken die kniediep tot heupdiep zijn. Je kunt dus bijna de hele tijd staan. Dit maakt leren extra veilig en comfortabel." }
    ]
  },
  {
    category: "Over de lessen",
    qs: [
      { q: "Hoe groot zijn de groepen?", a: "We hanteren een strikt maximum van 2 cursisten per instructeur (2:1). Hierdoor krijg je altijd genoeg aandacht." },
      { q: "Krijg ik een IKO certificaat?", a: "Ja, aan het einde van je cursus registreert je IKO gecertificeerde instructeur je niveau online, waarmee je wereldwijd materiaal kunt huren." },
      { q: "Moet ik goed kunnen zwemmen?", a: "Ja. Je hebt minimaal zwemdiploma A nodig en je moet comfortabel in het water en met golven kunnen omgaan." }
    ]
  }
];

export function FAQ() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="pt-24 pb-24 bg-neutral-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-slate-900">
            Veelgestelde Vragen
          </h1>
          <p className="text-lg text-slate-600">
            Kitesurfen roept soms vragen op. Hier vind je alle antwoorden over veiligheid, weer en uitrusting.
          </p>
        </div>

        <div className="space-y-12">
          {FAQ_CATEGORIES.map((cat, catIdx) => (
            <div key={cat.category}>
              <h2 className="text-2xl font-bold font-heading mb-6 text-primary-600 border-b border-slate-200 pb-2">
                {cat.category}
              </h2>
              <div className="space-y-4">
                {cat.qs.map((item, itemIdx) => {
                  const id = `${catIdx}-${itemIdx}`;
                  const isOpen = openIds[id];
                  return (
                    <div key={id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                      <button 
                        className="w-full px-6 py-5 text-left flex justify-between items-center bg-white hover:bg-slate-50 focus:outline-none"
                        onClick={() => toggle(id)}
                      >
                        <span className="font-bold text-lg text-slate-900 font-heading pr-4">{item.q}</span>
                        <ChevronDown className={cn("w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0", isOpen && "rotate-180")} />
                      </button>
                      <div className={cn(
                        "overflow-hidden transition-all duration-300",
                        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      )}>
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed text-sm">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-secondary-600 rounded-3xl p-10 text-center text-white shadow-xl relative overflow-hidden">
           <div className="relative z-10">
              <MessageCircle className="w-12 h-12 text-accent-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold font-heading mb-4">Staat je vraag er niet tussen?</h3>
              <p className="text-slate-300 mb-8 max-w-lg mx-auto">
                 We helpen je graag verder! Stuur ons een bericht en we reageren meestal binnen het uur.
              </p>
              <Button variant="accent">Contact opnemen</Button>
           </div>
        </div>

      </div>
    </div>
  );
}
