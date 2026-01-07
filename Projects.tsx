import { ExternalLink, Code } from 'lucide-react';
import { Button } from '../ui/button';

const projects = [
  {
    title: 'AI-Based Smart Parking System',
    description: 'Developed a real-time smart parking system using computer vision to detect available parking slots and vehicles. The system highlights the optimal parking space and provides guidance to the driver.',
    technologies: ['Python', 'OpenCV', 'Deep Learning', 'Real-time video processing'],
    featured: true,
    image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800&h=500&fit=crop',
  },
  {
    title: 'AI-Driven Battery Management System (AI-BMS)',
    description: 'Developed an AI-assisted battery management approach to estimate SOC and SOH and improve EV battery performance and safety.',
    technologies: ['Machine Learning', 'MATLAB', 'Simulink', 'Time-series analysis'],
    featured: true,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=500&fit=crop',
  },
  {
    title: 'Skin Disease Detection using Deep Learning',
    description: 'Built a CNN-based medical image classification system to detect multiple skin diseases with high accuracy. The model also provides basic prevention guidelines.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'Medical image datasets'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
  },
  {
    title: 'Lung Cancer Detection System',
    description: 'Designed an AI-powered lung cancer detection model using CT scan images to classify cancerous and non-cancerous cases.',
    technologies: ['CNN', 'Deep Learning', 'Google Colab', 'Python'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop',
  },
  {
    title: 'Transistor-Level Logic Gate Simulator',
    description: 'Created GUI-based simulations for transistor-level logic gates including AND, OR, NAND, and NOR using Python.',
    technologies: ['PyQt6', 'Digital Electronics'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop',
  },
];

export function Projects() {
  const featuredProjects = projects.filter(p => p.featured);
  const regularProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full" />
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing AI-driven engineering solutions from smart systems to medical applications
            </p>
          </div>

          {/* Featured projects */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl overflow-hidden group hover:scale-105 transition-transform duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl md:text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-md text-xs font-medium text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Code className="h-4 w-4 mr-2" />
                      View Code
                    </Button>
                    <Button size="sm" className="flex-1 bg-gradient-to-r from-secondary to-primary">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Regular projects grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularProjects.map((project, index) => (
              <div
                key={index}
                className="glass-card rounded-xl overflow-hidden group hover:scale-105 transition-transform duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
                </div>
                
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 2).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-xs font-medium text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 2 && (
                      <span className="px-2 py-1 bg-muted/50 rounded text-xs text-muted-foreground">
                        +{project.technologies.length - 2} more
                      </span>
                    )}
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
