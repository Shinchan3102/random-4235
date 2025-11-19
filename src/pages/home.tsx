import { ArrowRight, Crown, MapPin, Calendar } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center gap-2">
            <Crown className="h-6 w-6 text-foreground" />
            <h1 className="text-2xl font-bold text-foreground">Magadh Empire</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-16 max-w-6xl">
        <section className="mb-24">
          <div className="mb-8">
            <p className="text-muted-foreground uppercase tracking-wider text-sm mb-4">Ancient India</p>
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              The Magadh Empire
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              One of the most powerful and influential kingdoms in ancient India, the Magadh Empire shaped the course of Indian history through great dynasties, enlightened rulers, and spiritual movements.
            </p>
          </div>

          <div className="mt-12 rounded-lg overflow-hidden border border-border">
            <img 
              src="/images/magadha-kingdom-bPnw8.png" 
              alt="Map of Magadha Kingdom" 
              className="w-full h-auto"
            />
          </div>
        </section>

        <section className="mb-24">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-lg border border-border bg-card">
              <MapPin className="h-8 w-8 text-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">Location</h3>
              <p className="text-muted-foreground">
                Located in present-day Bihar, India. The capital cities included Rajgriha (Rajgir) and later Pataliputra (Patna).
              </p>
            </div>

            <div className="p-8 rounded-lg border border-border bg-card">
              <Calendar className="h-8 w-8 text-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">Timeline</h3>
              <p className="text-muted-foreground">
                Flourished from 6th century BCE to 4th century CE, spanning multiple dynasties including Haryanka, Nanda, and Maurya.
              </p>
            </div>

            <div className="p-8 rounded-lg border border-border bg-card">
              <Crown className="h-8 w-8 text-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">Significance</h3>
              <p className="text-muted-foreground">
                Birthplace of Buddhism and Jainism. Home to great rulers like Bimbisara, Ajatashatru, and the mighty Mauryan dynasty.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-24">
          <h2 className="text-4xl font-bold text-foreground mb-12">Great Rulers</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/images/king-bimbisara-hqXj1.png" 
                alt="King Bimbisara" 
                className="w-full h-auto rounded-lg border border-border"
              />
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">King Bimbisara</h3>
                <p className="text-muted-foreground mb-2">Reign: 544-492 BCE</p>
                <p className="text-foreground leading-relaxed">
                  Founder of the Haryanka dynasty and one of the earliest known rulers of Magadh. He was a contemporary of Buddha and Mahavira, and his patronage helped spread Buddhism and Jainism across the region.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">Ajatashatru</h3>
                <p className="text-muted-foreground mb-2">Reign: 492-460 BCE</p>
                <p className="text-foreground leading-relaxed">
                  Son of Bimbisara who expanded the empire significantly through military conquests. He moved the capital to Pataliputra and strengthened Magadh's position as the dominant power in northern India.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">Chandragupta Maurya</h3>
                <p className="text-muted-foreground mb-2">Reign: 321-297 BCE</p>
                <p className="text-foreground leading-relaxed">
                  Founded the Mauryan Empire, unifying most of the Indian subcontinent. His reign marked the golden age of Magadh, establishing one of the largest empires in ancient history.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-24">
          <h2 className="text-4xl font-bold text-foreground mb-8">Historical Significance</h2>
          
          <div className="space-y-6">
            <div className="p-8 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold text-foreground mb-3">Religious Center</h3>
              <p className="text-foreground leading-relaxed">
                Magadh was the birthplace of two of India's most important religions: Buddhism and Jainism. Buddha attained enlightenment at Bodh Gaya in Magadh, and the region became a major center of Buddhist learning and culture.
              </p>
            </div>

            <div className="p-8 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold text-foreground mb-3">Political Power</h3>
              <p className="text-foreground leading-relaxed">
                The strategic location of Magadh, with its proximity to rich iron ore deposits and fertile agricultural lands, allowed it to become the most powerful state in ancient India. It eventually unified most of the subcontinent under the Mauryan Empire.
              </p>
            </div>

            <div className="p-8 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold text-foreground mb-3">Cultural Legacy</h3>
              <p className="text-foreground leading-relaxed">
                The empire fostered great advancements in art, architecture, literature, and science. The Mauryan period saw the construction of magnificent stupas, pillars, and rock-cut architecture that influenced Indian art for centuries.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 px-8 rounded-lg border border-border bg-card text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Legacy of Magadh</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            The Magadh Empire's influence on Indian culture, religion, and politics cannot be overstated. From the spiritual teachings of Buddha to the administrative genius of Chandragupta Maurya, Magadh shaped the foundations of Indian civilization.
          </p>
          <div className="inline-flex items-center gap-2 text-foreground font-medium">
            <span>Explore more about ancient India</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </section>
      </main>

      <footer className="border-t border-border mt-24">
        <div className="container mx-auto px-6 py-8">
          <p className="text-center text-muted-foreground text-sm">
            © {new Date().getFullYear()} Magadh Empire History. Preserving ancient knowledge.
          </p>
        </div>
      </footer>
    </div>
  );
}
