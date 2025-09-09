import { Target, Globe, GraduationCap, Banknote } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useHomeScrollEffect } from '@/hooks/useHomeScrollEffect';

const ObjectivesSection = () => {
  useHomeScrollEffect();

  const objectives = [
    {
      icon: Target,
      title: "Continental Institute",
      description: "To establish a continental Institute on Indigenous Knowledge Systems in Africa, building on existing national, regional and continental IKS instruments."
    },
    {
      icon: Globe,
      title: "UNESCO Recognition", 
      description: "To work towards the Institute being recognized as a UNESCO Category II Centre for global collaboration."
    },
    {
      icon: GraduationCap,
      title: "Knowledge Products",
      description: "To generate AIKS-based knowledge products, services and impacts for uptake by governments and international organizations."
    },
    {
      icon: Banknote,
      title: "Financial Sustainability",
      description: "To build a self-reliant and financially sustainable Institute by strengthening and diversifying income streams."
    }
  ];

  return (
    <section className="py-24 bg-gradient-subtle relative" data-scroll-section="objectives">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="container mx-auto px-6">
        <div className="max-w-3xl scroll-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-8">
            <Target className="w-4 h-4" />
            Why Us
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Specific Objectives
          </h2>
          <p className="text-xl text-muted-foreground mb-16 leading-relaxed">
            Systematizing African Indigenous Science, Technology and Innovation in the global knowledge economy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 scroll-reveal">
          {objectives.map((objective, index) => (
            <Card key={index} className="card-hover p-8 card-glass border-primary/20">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-gradient-accent flex-shrink-0">
                  <objective.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-primary-glow">
                    {objective.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {objective.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ObjectivesSection;