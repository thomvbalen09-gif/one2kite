import { Link } from "react-router-dom";
import { Play, Wind, ShieldCheck, Award, Clock, Star, Users, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "../components/Button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const LESSONS = [
  {
    title: "Proefles",
    price: "€ 95",
    duration: "3 uur",
    level: "Beginner",
    description: "De perfecte manier om te ontdekken of kitesurfen iets voor jou is.",
    path: "/lessen",
  },
  {
    title: "Beginnerscursus",
    price: "€ 349",
    duration: "3x 3.5 uur",
    level: "Beginner",
    description: "Van absolute beginner tot je eerste meters varen op het bord.",
    path: "/lessen",
  },
  {
    title: "Privéles",
    price: "€ 140",
    duration: "2 uur",
    level: "Alle Niveaus",
    description: "1-op-1 coaching voor maximale progressie in minimale tijd.",
    path: "/prive-les",
  },
  {
    title: "Advanced Coaching",
    price: "€ 160",
    duration: "2 uur",
    level: "Gevorderd",
    description: "Leer springen, rotations of surf directional board.",
    path: "/lessen",
  }
];

const REVIEWS = [
  { name: "Sander V.", score: 5, text: "Beste kiteschool van Nederland! Na de 3-daagse cursus kon ik veilig zelfstandig het water op." },
  { name: "Lisa de B.", score: 5, text: "Top instructeurs met veel geduld. Super modern materiaal (nieuwe Duotone kites!)." },
  { name: "Tom H.", score: 5, text: "Privéles genomen om backrolls te leren gisteren. Vandaag geland. Bedankt mannen!" },
];

const FAQS = [
  { q: "Is kitesurfen moeilijk om te leren?", a: "Met de juiste begeleiding is het sneller te leren dan veel mensen denken. Binnen 3 lessen maken de meesten hun eerste meters op het board! Kracht is minder belangrijk dan techniek." },
  { q: "Wat moet ik meenemen naar de les?", a: "Zwemkleding (voor onder de wetsuit), een handdoek, zonnebrand en een flesje water. Wij zorgen voor warme wetsuits en alle benodigde kite materialen." },
  { q: "Gaat de les altijd door?", a: "Kitesurfen is afhankelijk van de wind. Als er te weinig (of te veel) wind staat, nemen we minimaal 12 uur van tevoren contact met je op om de les kosteloos te verplaatsen." },
];

export function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Placeholder for Video Background */}
        <div className="absolute inset-0 bg-slate-900">
           <img 
             src="https://images.unsplash.com/photo-1533256059957-61b6cabd32c4?q=80&w=2670&auto=format&fit=crop" 
             alt="Kitesurfer jumping"
             className="w-full h-full object-cover opacity-60 mix-blend-overlay"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-900/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
            <span className="text-sm font-medium">IKO Gecertificeerd Centrum</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 max-w-4xl mx-auto leading-tight">
            Leer veilig en snel kitesurfen met experts
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-light">
            Voor beginners, gevorderden en privécoaching op de beste spots van Nederland.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="w-full sm:w-auto text-lg px-8">
              Boek je les
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 border-white/30 text-white hover:bg-white/10 hover:text-white hover:border-white">
              <Play className="w-5 h-5 mr-no-spacing mr-2" />
              Bekijk locaties
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-secondary-600 py-12 relative -mt-8 mx-4 sm:mx-8 md:mx-auto max-w-6xl rounded-2xl shadow-xl border border-secondary-500/50 z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8">
          <div className="text-center">
            <Award className="w-8 h-8 text-accent-500 mx-auto mb-3" />
            <div className="font-bold text-2xl text-white">IKO</div>
            <div className="text-sm text-slate-300">Gecertificeerd</div>
          </div>
          <div className="text-center">
            <Clock className="w-8 h-8 text-accent-500 mx-auto mb-3" />
            <div className="font-bold text-2xl text-white">5.000+</div>
            <div className="text-sm text-slate-300">Lesuren gegeven</div>
          </div>
          <div className="text-center">
            <Star className="w-8 h-8 text-accent-500 mx-auto mb-3" />
            <div className="font-bold text-2xl text-white">4.9/5</div>
            <div className="text-sm text-slate-300">Google Reviews</div>
          </div>
          <div className="text-center">
            <ShieldCheck className="w-8 h-8 text-accent-500 mx-auto mb-3" />
            <div className="font-bold text-2xl text-white">100%</div>
            <div className="text-sm text-slate-300">Veiligheidsfocus</div>
          </div>
        </div>
      </section>

      {/* Lessons Offerings */}
      <section className="py-24 bg-neutral-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-text-main">
              Kies jouw avontuur
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Welk niveau je ook hebt, wij hebben de perfecte les voor jou. Start vandaag nog met de ultieme watersport.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LESSONS.map((lesson) => (
              <div key={lesson.title} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group flex flex-col">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-4">
                    {lesson.level}
                  </span>
                  <h3 className="text-2xl font-bold font-heading mb-2">{lesson.title}</h3>
                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-3xl font-bold text-primary-500">{lesson.price}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-sm mb-6">
                    <Clock className="w-4 h-4" />
                    {lesson.duration}
                  </div>
                  <p className="text-slate-600 text-sm mb-8 flex-grow">{lesson.description}</p>
                </div>
                <Link to={lesson.path} className="mt-auto">
                  <Button variant="outline" className="w-full group-hover:bg-primary-500 group-hover:text-white group-hover:border-primary-500 transition-all">
                    Bekijk aanbod
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-white px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1502680608674-6014ba36ac9e?q=80&w=2574&auto=format&fit=crop" 
                  alt="Kitegear"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge Overlay */}
              <div className="absolute -bottom-8 -right-8 bg-secondary-500 text-white p-8 rounded-3xl shadow-xl hidden md:block max-w-xs">
                <h4 className="text-xl font-bold font-heading mb-2">Modernste Gear</h4>
                <p className="text-sm text-slate-200">Wij werken uitsluitend met de nieuwste Duotone kites voor optimale veiligheid en prestaties.</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-text-main">
                Waarom leren bij One2Kite?
              </h2>
              <p className="text-lg text-slate-600 mb-10">
                Onze aanpak is uniek. We staan niet alleen langs de kant, maar zorgen ervoor dat je met zelfvertrouwen het water op gaat en daar blijft.
              </p>

              <div className="space-y-8">
                {[
                  { icon: Users, title: "Kleine Lesgroepen", desc: "Maximaal 2 studenten per instructeur voor persoonlijke aandacht." },
                  { icon: ShieldCheck, title: "Veiligheid Voorop", desc: "Bb-talks (helpradio's) zodat je altijd in contact staat met je leraar op het water." },
                  { icon: ArrowRight, title: "Snelle Progressie", desc: "Onze methodiek is bewezen effectief om sneller je board starts te landen." },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary-500 shadow-sm border border-slate-100">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold font-heading text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <Button>Over Ons</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Preview (Glassmorphism inspired) */}
      <section className="py-24 bg-slate-900 text-white relative px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[50%] -left-[10%] w-[70%] h-[150%] bg-primary-500/10 blur-[120px] rounded-full translate-z-0" />
          <div className="absolute -bottom-[50%] -right-[10%] w-[70%] h-[150%] bg-secondary-500/30 blur-[120px] rounded-full translate-z-0" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
             <div>
               <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Wat onze cursisten zeggen</h2>
               <p className="text-slate-300 text-lg max-w-lg">Sluit je aan bij honderden enthousiaste kitesurfers.</p>
             </div>
             <Link to="/reviews">
                <Button variant="outline" className="border-slate-700 text-white hover:bg-white/10 hover:border-white">
                  Alle reviews bekijken
                </Button>
             </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.score)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-accent-500 text-accent-500" />
                  ))}
                </div>
                <p className="text-lg font-medium text-white mb-6 leading-relaxed">"{review.text}"</p>
                <div className="text-slate-400 font-medium">— {review.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-neutral-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Veelgestelde vragen</h2>
            <p className="text-slate-600 text-lg">Alles wat je moet weten voor je eerste les.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div key={index} className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200">
                <button 
                  className="w-full px-6 py-5 text-left flex justify-between items-center bg-white hover:bg-slate-50 focus:outline-none"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-bold text-lg text-slate-900 font-heading">{faq.q}</span>
                  <ChevronDown className={cn("w-5 h-5 text-slate-500 transition-transform duration-300", openFaq === index && "rotate-180")} />
                </button>
                <div className={cn(
                  "overflow-hidden transition-all duration-300",
                  openFaq === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}>
                  <div className="px-6 pb-5 text-slate-600">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-600 mb-4">Heb je een andere vraag?</p>
            <Button variant="outline">Neem contact op</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
