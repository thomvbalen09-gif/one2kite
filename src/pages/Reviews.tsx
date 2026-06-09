import { useState } from "react";
import { Star, UserCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const FILTERS = ["Alle", "Beginners", "Gevorderden", "Privélessen"];

const REVIEWS_DATA = [
  { id: 1, name: "Sander V.", cat: "Beginners", score: 5, date: "2 maanden geleden", text: "Beste kiteschool van Nederland! Na de 3-daagse cursus kon ik veilig zelfstandig het water op. De instructeurs letten extreem goed op veiligheid." },
  { id: 2, name: "Lisa de B.", cat: "Beginners", score: 5, date: "3 weken geleden", text: "Top instructeurs met veel geduld. Super modern materiaal (nieuwe Duotone kites!). Ik vond de radiocoaching echt een gamechanger, je hoort ze constant in je helm." },
  { id: 3, name: "Tom H.", cat: "Gevorderden", score: 5, date: "1 week geleden", text: "Privéles genomen om backrolls te leren gisteren. Vandaag geland. Bedankt mannen!" },
  { id: 4, name: "Emma R.", cat: "Privélessen", score: 5, date: "4 maanden geleden", text: "Ik was best zenuwachtig, maar door de 1-op-1 begeleiding viel dat snel weg. Het was het geld meer dan waard, ik heb in 2 uur meer geleerd dan in 3 dagen groepsles hiervoor." },
  { id: 5, name: "Mark K.", cat: "Beginners", score: 4, date: "Zomer 2023", text: "Goeie sfeer, vakkundige jongens. Helaas viel de wind 1 dag weg, maar dat werd keurig kosteloos de volgende week ingehaald." },
  { id: 6, name: "Sterre L.", cat: "Privélessen", score: 5, date: "Gisteren", text: "Geweldig! Perfecte uitleg en direct feedback." }
];

export function Reviews() {
  const [activeFilter, setActiveFilter] = useState("Alle");

  const filteredReviews = REVIEWS_DATA.filter(r => 
    activeFilter === "Alle" ? true : r.cat === activeFilter
  );

  return (
    <div className="pt-24 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-slate-900">
            Dit vinden onze cursisten
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
             We streven naar 100% tevredenheid. En met een gemiddelde score van 4.9/5 op Google lukt dat aardig!
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTERS.map(f => (
            <button 
              key={f}
              onClick={() => setActiveFilter(f)}
              className={cn(
                "px-6 py-2 rounded-full font-medium transition-all text-sm",
                activeFilter === f 
                  ? "bg-secondary-600 text-white" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map(review => (
            <div key={review.id} className="bg-slate-50 border border-slate-200 p-8 rounded-3xl h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-200">
                      <UserCircle2 className="w-6 h-6 text-slate-400" />
                   </div>
                   <div>
                      <div className="font-bold text-slate-900 text-sm">{review.name}</div>
                      <div className="text-xs text-slate-500">{review.date}</div>
                   </div>
                </div>
                <div className="bg-white px-2 py-1 flex rounded-md border border-slate-100">
                  <Star className="w-4 h-4 fill-accent-500 text-accent-500" />
                  <span className="text-xs font-bold ml-1 text-slate-700">{review.score}</span>
                </div>
              </div>
              
              <div className="text-xs font-semibold text-primary-600 mb-2 uppercase tracking-wide">
                Les: {review.cat}
              </div>
              
              <p className="text-slate-700 leading-relaxed text-sm flex-1">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
