import { Award, CheckCircle } from 'lucide-react';

const certifications = [
  { provider: 'IBM', title: 'Python Programming' },
  { provider: 'IBM', title: 'Data Science' },
  { provider: 'IBM', title: 'Data Analytics' },
  { provider: 'IBM', title: 'SQL & Relational Databases' },
  { provider: 'HackerRank', title: 'Problem Solving (Basic, Intermediate, Advanced)' },
  { provider: 'NPTEL', title: 'Internet of Things' },
  { provider: 'NPTEL', title: 'Industrial Internet of Things (Industry 4.0)' },
  { provider: 'Tamil Nadu Govt', title: 'Typewriting – Junior Grade (Passed)' },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative bg-muted/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full" />
          </div>

          {/* Certifications grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="glass-card rounded-xl p-6 flex items-start gap-4 hover:scale-105 transition-transform duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Award className="h-5 w-5 text-white" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-primary mb-1">{cert.provider}</p>
                      <h3 className="text-base font-semibold text-foreground">{cert.title}</h3>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
