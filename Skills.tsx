import { Code, Brain, Wrench, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming & Development',
    icon: Code,
    skills: [
      'Python (AI/ML, Data Analysis, Automation)',
      'JavaScript (Frontend logic, Firebase integration)',
      'HTML5, CSS3 (Responsive UI design)',
      'SQL (Relational databases)',
    ],
  },
  {
    title: 'AI & Machine Learning',
    icon: Brain,
    skills: [
      'Deep Learning (CNN, RNN, GRU, Transformers)',
      'Computer Vision (OpenCV, YOLO, Gaze Detection)',
      'Medical Image Classification',
      'Time Series Forecasting',
      'Anomaly Detection Systems',
    ],
  },
  {
    title: 'Tools & Frameworks',
    icon: Wrench,
    skills: [
      'TensorFlow, Keras, PyTorch',
      'OpenCV',
      'Firebase (Hosting, Firestore, Authentication)',
      'Google Colab',
      'Git & GitHub',
    ],
  },
  {
    title: 'Electrical & Core Knowledge',
    icon: Cpu,
    skills: [
      'Battery Management Systems (SOC, SOH estimation)',
      'Smart Grid & Renewable Energy Integration',
      'EV Battery Technologies',
      'Power Electronics & Control Systems',
      'IoT & Industrial IoT (Industry 4.0)',
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-muted/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              Technical Skills
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full" />
          </div>

          {/* Skills grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-4 py-2 bg-background/50 border border-border/50 rounded-lg text-sm font-medium text-foreground/90 hover:bg-primary/10 hover:border-primary/50 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
