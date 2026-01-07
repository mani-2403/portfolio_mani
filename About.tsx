export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full" />
          </div>

          {/* Main content */}
          <div className="glass-card rounded-2xl p-8 md:p-12 mb-12">
            <div className="space-y-6 text-base md:text-lg leading-relaxed text-foreground/90">
              <p>
                I am a final-year <span className="text-primary font-semibold">Electrical and Electronics Engineering (EEE)</span> student with a strong interdisciplinary focus on <span className="text-secondary font-semibold">Artificial Intelligence</span>, Smart Energy Systems, and Full-Stack Development. My academic foundation in electrical engineering, combined with advanced software and AI expertise, enables me to design intelligent, data-driven, and real-world engineering solutions.
              </p>
              
              <p>
                I possess hands-on experience in building <span className="font-semibold">real-time AI systems</span>, battery management and SOC/SOH estimation models, smart parking systems using computer vision, and medical diagnosis platforms powered by deep learning. My projects uniquely integrate hardware-level understanding with software intelligence, ensuring solutions that are practical, scalable, and aligned with industry requirements.
              </p>
              
              <p>
                My technical approach emphasizes system optimization, predictive analytics, and automation, leveraging modern AI architectures, data pipelines, and full-stack frameworks. I am particularly interested in applying AI to renewable energy integration, intelligent infrastructure, smart mobility, and healthcare systems, where efficiency, reliability, and sustainability are critical.
              </p>
              
              <p>
                I aspire to contribute to advanced engineering challenges in AI-driven energy systems, automation, and intelligent infrastructure, working in environments that encourage innovation, research, and real-world impact. My long-term goal is to develop and deploy next-generation intelligent systems that bridge the gap between electrical engineering and artificial intelligence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
