import { Button } from "@/components/Button";
import { Check, X, Shield, ArrowRight, Target } from "lucide-react";

export function PrivateLesson() {
  return (
    <div className="pt-24 pb-12 bg-neutral-50 min-h-screen">
      {/* Hero */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-16 lg:py-24 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 lg:pr-12">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm mb-6">
              <Target className="w-4 h-4" />
              1-op-1 Coaching
           </div>
           <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-slate-900 leading-tight">
             Maximale progressie in minimale tijd.
           </h1>
           <p className="text-lg text-slate-600 mb-8 max-w-2xl">
             Bij een privéles krijg je 100% aandacht en een custom lesplan. Of je nu je eerste meters op het board wilt maken, of een perfecte backroll wilt landen.
           </p>
           <div className="flex flex-col sm:flex-row gap-4 mb-8">
             <Button size="lg" className="text-lg">Boek Privéles — €140,-</Button>
             <Button size="lg" variant="outline">Of stuur een WhatsApp</Button>
           </div>
           <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
             <div className="flex items-center gap-1"><Check className="w-4 h-4 text-accent-500"/> Inclusief gear</div>
             <div className="flex items-center gap-1"><Check className="w-4 h-4 text-accent-500"/> IKO Instructeur</div>
             <div className="flex items-center gap-1"><Check className="w-4 h-4 text-accent-500"/> Radiocoaching</div>
           </div>
        </div>
        
        <div className="flex-1 w-full max-w-md">
           <div className="bg-white rounded-3xl p-8 shadow-2xl relative overflow-hidden border border-slate-100">
             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-500 to-accent-500"></div>
             <h3 className="font-heading font-bold text-2xl mb-6">Groep vs. Privéles</h3>
             
             <div className="space-y-4">
               <div className="grid grid-cols-[1fr,auto,auto] gap-4 items-center pb-2 border-b border-slate-100 font-medium text-slate-500 text-sm">
                 <div>Onderdeel</div>
                 <div className="w-16 text-center">Groep</div>
                 <div className="w-16 text-center text-primary-600">Privé</div>
               </div>

               {[
                 ["Tempo", "Groep", "Eigen"],
                 ["Aandacht", "Gedeeld", "Focus"],
                 ["Oefentijd met kite", "50%", "100%"],
                 ["Maatwerk niveau", <X className="w-4 h-4 mx-auto text-slate-400" key="0" />, <Check className="w-5 h-5 mx-auto text-primary-500" key="1" />],
               ].map((row, i) => (
                 <div key={i} className="grid grid-cols-[1fr,auto,auto] gap-4 items-center">
                   <div className="font-medium text-slate-700">{row[0]}</div>
                   <div className="w-16 text-center text-sm text-slate-500">{row[1]}</div>
                   <div className="w-16 text-center text-sm font-bold text-primary-600 bg-primary-50 py-1 rounded-lg">{row[2]}</div>
                 </div>
               ))}
             </div>
             
             <div className="mt-8 pt-6 border-t border-slate-100">
                <Button className="w-full">Selecteer datum</Button>
             </div>
           </div>
        </div>
      </section>

      {/* Specific Target Audience */}
      <section className="bg-white py-24 border-y border-slate-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-heading mb-4">Waarom kiezen voor privéles?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Niemand leert op dezelfde manier. Met privécoaching passen we de les exact aan op jouw behoeften.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 text-primary-500">
                 <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Zenuwachtig?</h3>
              <p className="text-slate-600 text-sm">Vind je de kite intimiderend? In een privésetting kunnen we 100% de tijd nemen om jou op je gemak te stellen zonder druk van een groep.</p>
            </div>
            
            <div className="bg-slate-50 p-8 rounded-3xl">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 text-primary-500">
                 <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Vastgelopen?</h3>
              <p className="text-slate-600 text-sm">Lukt die waterstart maar niet, of val je telkens stil na het varen weg? Een instructeur ziet het probleem vaak in 5 minuten.</p>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 text-primary-500">
                 <ArrowRight className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">Snel leren</h3>
              <p className="text-slate-600 text-sm">Heb je weinig tijd of ben je maar kort in de buurt? Omdat je de kite niet hoeft te delen, leer je effectief 2x zo snel.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary-600 text-white py-24 text-center px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">Klaar voor de volgende stap?</h2>
          <p className="text-slate-300 mb-10 text-lg">
            Soms is een klein uurtje 1-op-1 het enige wat nodig is om een enorme doorbraak te maken in je techniek.
          </p>
          <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-md border border-white/20 mb-8 inline-block text-left w-full sm:w-auto">
             <div className="text-sm text-slate-300 mb-1">Prijs per bloc (2 uur)</div>
             <div className="text-4xl font-bold mb-4 font-heading">€ 140,-</div>
             <ul className="space-y-2 mb-6">
               <li className="flex gap-2 items-center text-sm"><Check className="w-4 h-4 text-accent-500" /> Inclusief complete uitrusting</li>
               <li className="flex gap-2 items-center text-sm"><Check className="w-4 h-4 text-accent-500" /> Video-analyse mogelijk</li>
               <li className="flex gap-2 items-center text-sm"><Check className="w-4 h-4 text-accent-500" /> Directe feedback via Bb-talking</li>
             </ul>
             <Button className="w-full">Boek direct</Button>
          </div>
        </div>
      </section>

    </div>
  );
}
