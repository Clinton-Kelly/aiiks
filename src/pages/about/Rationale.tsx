import Layout from '@/components/layout/Layout';
import { Brain, Globe, Shield, Lightbulb } from 'lucide-react';
import knowledgePreservation from '@/assets/knowledge-preservation.jpg';
import innovationCatalyst from '@/assets/innovation-catalyst.jpg';
import culturalProtection from '@/assets/cultural-protection.jpg';

const Rationale = () => {
  const reasons = [
    {
      icon: Brain,
      title: "Knowledge Preservation",
      description: "Indigenous knowledge systems contain valuable insights that have been developed over millennia but are at risk of being lost.",
      image: knowledgePreservation
    },
    {
      icon: Globe,
      title: "Global Contribution",
      description: "African indigenous knowledge has significant potential to contribute to solving global challenges in health, agriculture, and environmental sustainability."
    },
    {
      icon: Shield,
      title: "Cultural Protection",
      description: "Protecting and promoting indigenous knowledge systems is essential for maintaining cultural identity and diversity.",
      image: culturalProtection
    },
    {
      icon: Lightbulb,
      title: "Innovation Catalyst",
      description: "Traditional knowledge can serve as a foundation for modern innovations and technological developments.",
      image: innovationCatalyst
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Rationale Of The AIIKS</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Why AIIKS exists and the critical need it addresses
            </p>
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up mb-8">
            <div className="prose prose-lg max-w-none prose-invert">
              <p className="text-muted-foreground leading-relaxed mb-6">
                The establishment of the African Institute for Indigenous Knowledge Systems (AIIKS) is based on 
                the recognition that African indigenous knowledge systems represent a vast repository of wisdom 
                that has been developed, tested, and refined over centuries.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-6">
                These knowledge systems encompass multiple domains including traditional medicine, sustainable 
                agriculture, environmental conservation, governance systems, educational practices, and spiritual 
                frameworks. However, with the rapid pace of modernization and globalization, there is an urgent 
                need to systematically document, preserve, and promote these knowledge systems.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {reasons.map((reason, index) => (
              <div 
                key={index} 
                className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {reason.image && (
                  <div className="mb-6">
                    <img 
                      src={reason.image}
                      alt={reason.title}
                      className="rounded-lg w-full h-48 object-cover"
                    />
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <reason.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-3">{reason.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up mt-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">The Imperative</h2>
            <p className="text-muted-foreground leading-relaxed">
              AIIKS addresses the critical gap between traditional knowledge systems and modern academic 
              institutions. By creating a bridge between these worlds, AIIKS ensures that indigenous 
              knowledge is not only preserved but also validated, enhanced, and integrated into contemporary 
              solutions for global challenges. This approach recognizes that indigenous knowledge systems 
              are not relics of the past but living, dynamic systems that continue to evolve and contribute 
              to human understanding and progress.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Rationale;