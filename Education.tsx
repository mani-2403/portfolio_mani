import { GraduationCap, Calendar } from 'lucide-react';

export function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full" />
          </div>

          {/* Education card */}
          <div className="glass-card rounded-2xl p-8 md:p-12 relative overflow-hidden group">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl -z-10 group-hover:scale-150 transition-transform duration-500" />
            
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold">Bachelor of Engineering</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm font-medium">Final Year</span>
                  </div>
                </div>
                
                <p className="text-xl text-primary font-semibold mb-3">
                  Electrical and Electronics Engineering
                </p>
                
                <p className="text-base text-muted-foreground mb-4">
                  Specializing in AI-driven systems, smart energy solutions, battery management, and real-time computer vision applications.
                </p>
                
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg text-sm font-medium text-primary">
                    Artificial Intelligence
                  </span>
                  <span className="px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-lg text-sm font-medium text-secondary">
                    Smart Systems
                  </span>
                  <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg text-sm font-medium text-primary">
                    Power Electronics
                  </span>
                  <span className="px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-lg text-sm font-medium text-secondary">
                    IoT & Industry 4.0
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
