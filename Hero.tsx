import { ArrowDown, Download, FolderKanban } from 'lucide-react';
import { Button } from '../ui/button';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10" />
      
      {/* Floating gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Profile image */}
          <div className="mb-8 inline-block">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-secondary to-primary p-1 animate-fade-in">
              <img 
                src="https://cdn-ai.onspace.ai/onspace/files/UoiBRmhimehfYcWcnMd5so/profile_pic.jpg" 
                alt="Mani Kandan"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up bg-gradient-to-r from-secondary via-primary to-secondary bg-200 bg-clip-text text-transparent animate-gradient">
            Electrical & Electronics Engineer
          </h1>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-8 animate-slide-up text-foreground/90" style={{ animationDelay: '0.1s' }}>
            AI & Smart Systems Developer
          </h2>

          {/* Sub-headline */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Final Year EEE Student specializing in AI-driven systems, smart energy solutions, and real-time computer vision applications.
          </p>

          {/* Intro paragraph */}
          <p className="text-base md:text-lg text-muted-foreground/90 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.3s' }}>
            I design and develop intelligent engineering solutions by combining Artificial Intelligence, Embedded Systems, and Full-Stack development. My work focuses on real-time systems, automation, and data-driven decision making.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Button
              size="lg"
              className="bg-gradient-to-r from-secondary to-primary hover:opacity-90 transition-opacity text-base font-semibold px-8"
              asChild
            >
              <a href="#projects">
                <FolderKanban className="mr-2 h-5 w-5" />
                View Projects
              </a>
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary/50 hover:bg-primary/10 text-base font-semibold px-8"
              asChild
            >
              <a href="https://github.com/mani-2403/resume_mani/raw/main/Northeastern_University_COS_Faculty_CV_Template%20(3).pdf" target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-5 w-5" />
                Resume
              </a>
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  );
}
