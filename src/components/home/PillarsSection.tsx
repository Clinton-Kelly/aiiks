import { Search, Users, MessageSquare, DollarSign, Lightbulb } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useHomeScrollEffect } from '@/hooks/useHomeScrollEffect';
import researchTeam from '@/assets/research-team.jpg';

const PillarsSection = () => {
  useHomeScrollEffect();

  const pillars = [
    {
      icon: Search,
      title: "Research, Innovation and Knowledge Creation",
      description: "Advancing indigenous knowledge through rigorous research methodologies and innovative approaches."
    },
    {
      icon: Users,
      title: "Human Capital Development",
      description: "Building capacity and nurturing expertise in indigenous knowledge systems across Africa."
    },
    {
      icon: MessageSquare,
      title: "Community Engagement",
      description: "Fostering meaningful partnerships with indigenous communities and knowledge holders."
    },
    {
      icon: DollarSign,
      title: "Communication and Marketing",
      description: "Promoting awareness and understanding of indigenous knowledge systems globally."
    },
    {
      icon: Lightbulb,
      title: "Sustainability",
      description: "Ensuring long-term preservation and relevance of indigenous knowledge for future generations."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden" data-scroll-section="pillars">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={researchTeam} 
          alt="AIIKS Research Team" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/90 to-background/80" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl scroll-reveal mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            The AIIKS Framework
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Systematizing African Indigenous Science, Technology and Innovation through five key pillars of our Theory of Change.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 scroll-reveal">
          {pillars.map((pillar, index) => (
            <Card key={index} className="card-hover p-6 card-glass border-accent/20 group">
              <div className="mb-4">
                <div className="p-3 rounded-full bg-gradient-purple w-fit group-hover:animate-glow-pulse">
                  <pillar.icon className="w-6 h-6 text-foreground" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-accent">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {pillar.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PillarsSection;