import { Button } from "@/components/Button";
import { Check, Clock, Calendar, Shield } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const LESSON_DATA = [
  {
    id: "proef",
    title: "Proefles Kitesurfen",
    level: "Beginner",
    duration: "3 uur",
    price: 95,
    tagline: "Ervaar de kracht van de kite",
    description: "Een veilige eerste kennismaking met de sport. Je leert de theorie, kite control op het strand en we gaan samen het water in voor bodydraggen.",
    learnings: [
      "Veiligheidssystemen & board recovery",
      "Kite opbouwen en besturen",
      "Bodydraggen in het water"
    ],
    included: ["Wetsuit", "Harnas", "Kite & Board", "Helm & Zwemvest"],
    req: "Zwemdiploma A, redelijke conditie"
  },
  {
    id: "cursus",
    title: "Complete Beginnerscursus",
    level: "Beginner",
    duration: "3x 3.5 uur",
    price: 349,
    tagline: "Van nulpunt naar waterstart",
    description: "Het meest gekozen pakket. In drie dagen tijd leiden we je op tot een zelfstandig beginnend kitesurfer klaar voor je IKO certificaat.",
    learnings: [
       "Volledige kite controle",
       "Waterstarten (varen!)",
       "Zelfstandig upwind bodydraggen",
       "Voorrangsregels op het water"
    ],
    included: ["Al het materiaal", "IKO Certificaat", "Radiocoaching"],
    req: "Zwemdiploma A"
  },
  {
    id: "refresh",
    title: "Opfrisles",
    level: "Intermediate",
    duration: "2.5 uur",
    price: 120,
    tagline: "Ververs je skills",
    description: "Heb je al eens gelest maar is het een tijdje geleden? We frissen je geheugen op zodat je direct weer veilig verder kunt leren.",
    learnings: [
      "Opfrissen veiligheidssystemen",
      "Kite controle check",
      "Focus op jouw knelpunten"
    ],
    included: ["Materiaal (optioneel met eigen gear)"],
    req: "Eerdere leservaring (IKO Level 1/2)"
  },
  {
    id: "advanced",
    title: "Advanced Jump Clinic",
    level: "Advanced",
    duration: "2 uur",
    price: 150,
    tagline: "Ga hoger, land zachter",
    description: "Klaar voor je eerste sprong, een perfecte backroll of varen op een strapless surfboard? Deze clinic draait volledig op perfectie.",
    learnings: [
      "Perfecte pop-timing",
      "Kite steering tijdens de sprong",
      "Zachte landingen"
    ],
    included: ["Video analyse", "Radiocoaching"],
    req: "Zelfstandig upwind varen"
  }
];

const FILTERS = ["Alle", "Beginner", "Intermediate", "Advanced"];

export function Lessons() {
  const [activeFilter, setActiveFilter] = useState("Alle");

  const filteredLessons = LESSON_DATA.filter(l => 
    activeFilter === "Alle" ? true : l.level === activeFilter
  );

  return (
    <div className="pt-24 pb-12 bg-neutral-50 min-h-screen">
      {/* Header */}
      <div className="bg-secondary-600 text-white py-16 px-4 mb-16 shadow-inner">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-4">Kitesurflessen</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">Vind het traject dat bij jou past en ga met vertrouwen het water op.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation/Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTERS.map(f => (
            <button 
              key={f}
              onClick={() => setActiveFilter(f)}
              className={cn(
                "px-6 py-2 rounded-full font-medium transition-all",
                activeFilter === f 
                  ? "bg-primary-500 text-white shadow-md shadow-primary-500/20" 
                  : "bg-white text-slate-600 border border-slate-200 hover:border-primary-500 hover:text-primary-500"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Lesson List */}
        <div className="flex flex-col gap-8">
          {filteredLessons.map(lesson => (
            <div key={lesson.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden lg:flex shadow-sm hover:shadow-lg transition-shadow duration-300 group">
              {/* Main Content Info */}
              <div className="p-8 lg:p-10 flex-1">
                <div className="flex justify-between items-start flex-wrap gap-4 mb-4">
                  <div>
                     <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-3">
                        {lesson.level}
                     </span>
                     <h2 className="text-3xl font-bold font-heading text-slate-900">{lesson.title}</h2>
                     <p className="text-primary-600 font-medium">{lesson.tagline}</p>
                  </div>
                  <div className="text-right">
                     <div className="text-4xl font-bold text-slate-900">€ {lesson.price}</div>
                     <div className="text-sm text-slate-500 font-medium">per persoon</div>
                  </div>
                </div>

                <p className="text-slate-600 mb-8 max-w-3xl leading-relaxed">
                  {lesson.description}
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  {/* Wat je leert */}
                  <div className="bg-slate-50 p-6 rounded-2xl">
                    <h4 className="font-bold font-heading mb-4 text-slate-900 flex items-center gap-2">
                       <Check className="w-5 h-5 text-accent-500" />
                       Wat je leert
                    </h4>
                    <ul className="space-y-3">
                      {lesson.learnings.map((l, i) => (
                        <li key={i} className="flex gap-2 text-sm text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 flex-shrink-0" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Details */}
                  <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
                    <div className="flex gap-3 text-sm text-slate-700">
                      <Clock className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      <div>
                        <span className="font-semibold block">Duur</span>
                        {lesson.duration}
                      </div>
                    </div>
                    <div className="flex gap-3 text-sm text-slate-700">
                      <Shield className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      <div>
                        <span className="font-semibold block">Inbegrepen</span>
                        {lesson.included.join(", ")}
                      </div>
                    </div>
                    <div className="flex gap-3 text-sm text-slate-700">
                      <Calendar className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      <div>
                        <span className="font-semibold block">Vereisten</span>
                        {lesson.req}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Booking Sidebar */}
              <div className="bg-slate-50 border-t lg:border-t-0 lg:border-l border-slate-200 p-8 flex flex-col justify-center items-center text-center lg:w-72">
                 <Button size="lg" className="w-full mb-4 group-hover:scale-105 transition-transform duration-300">
                   Boek Direct
                 </Button>
                 <p className="text-xs text-slate-500 flex items-center gap-1 justify-center">
                    <Check className="w-3 h-3" /> Online veilig betalen
                 </p>
                 <div className="mt-8">
                    <p className="text-sm font-medium text-slate-700 mb-2">Of liever overleggen?</p>
                    <Button variant="outline" className="w-full">
                       Vraag advies
                    </Button>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Bar */}
        <div className="mt-20 bg-primary-500 text-white rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold font-heading mb-4">Twijfel je welk niveau je hebt?</h2>
            <p className="text-primary-100 mb-8 max-w-xl mx-auto">
              Onze instructeurs denken graag met je mee. Neem contact op of gebruik onze WhatsApp chat rechtsonder.
            </p>
            <Button variant="secondary" size="lg">
               Neem direct contact op
            </Button>
          </div>
          {/* Decorative lines */}
          <svg className="absolute -top-10 -right-10 w-64 h-64 text-white/10" viewBox="0 0 100 100" fill="currentColor">
            <circle cx="50" cy="50" r="50" />
          </svg>
        </div>

      </div>
    </div>
  );
}
