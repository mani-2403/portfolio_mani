import { Mail, Github, Linkedin, Check, Copy } from 'lucide-react';
import { Button } from '../ui/button';
import { useState } from 'react';
import { useToast } from '../../hooks/use-toast';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'mani880740255@gmail.com',
    link: 'mailto:mani880740255@gmail.com',
    copyable: true,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/mani-2403',
    link: 'https://github.com/mani-2403',
    copyable: false,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/manikandan-a-0223702a0',
    link: 'https://www.linkedin.com/in/manikandan-a-0223702a0/',
    copyable: false,
  },
];

export function Contact() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const { toast } = useToast();

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast({
      title: 'Copied to clipboard!',
      description: `${text} has been copied.`,
    });
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section id="contact" className="py-24 relative bg-muted/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full" />
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              I am open to internships, research opportunities, and full-time roles in AI, smart systems, and engineering domains.
            </p>
          </div>

          {/* Contact cards */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="glass-card rounded-xl p-6 flex items-center justify-between gap-4 hover:scale-105 transition-transform duration-300 group"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <info.icon className="h-6 w-6 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-muted-foreground mb-1">{info.label}</p>
                    <p className="text-base font-medium text-foreground truncate">{info.value}</p>
                  </div>
                </div>

                <div className="flex gap-2 flex-shrink-0">
                  {info.copyable && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopy(info.value, index)}
                      className="gap-2"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="h-4 w-4" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy
                        </>
                      )}
                    </Button>
                  )}
                  
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-secondary to-primary hover:opacity-90"
                    asChild
                  >
                    <a href={info.link} target="_blank" rel="noopener noreferrer">
                      Visit
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* CTA section */}
          <div className="mt-12 text-center glass-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to collaborate?</h3>
            <p className="text-muted-foreground mb-6">
              Let's build innovative solutions together. Reach out to discuss opportunities in AI, smart systems, or any exciting engineering challenge.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-secondary to-primary hover:opacity-90 font-semibold px-8"
              asChild
            >
              <a href="mailto:mani880740255@gmail.com">Send a Message</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
