import Layout from '@/components/layout/Layout';
import { Brain, Leaf, Stethoscope, BookOpen, Scale, Zap } from 'lucide-react';

const FocusAreas = () => {
  const focusAreas = [
    {
      icon: Stethoscope,
      title: "Traditional Medicine",
      description: "Documenting and validating traditional healing practices, medicinal plants, and therapeutic approaches that have been used for generations.",
      disciplines: ["Ethnobotany", "Pharmacology", "Medical Anthropology"]
    },
    {
      icon: Leaf,
      title: "Sustainable Agriculture",
      description: "Preserving indigenous farming techniques, crop varieties, and agricultural practices that promote sustainability and food security.",
      disciplines: ["Agronomy", "Ecology", "Environmental Science"]
    },
    {
      icon: Brain,
      title: "Indigenous Psychology",
      description: "Understanding traditional approaches to mental health, community well-being, and psychological healing practices.",
      disciplines: ["Psychology", "Sociology", "Cultural Studies"]
    },
    {
      icon: Scale,
      title: "Traditional Governance",
      description: "Studying indigenous governance systems, conflict resolution mechanisms, and community leadership structures.",
      disciplines: ["Political Science", "Law", "Public Administration"]
    },
    {
      icon: BookOpen,
      title: "Educational Systems",
      description: "Documenting traditional teaching methods, knowledge transmission practices, and indigenous pedagogies.",
      disciplines: ["Education", "Linguistics", "Cultural Anthropology"]
    },
    {
      icon: Zap,
      title: "Traditional Technology",
      description: "Preserving indigenous innovations in areas such as architecture, engineering, and craft production.",
      disciplines: ["Engineering", "Architecture", "Materials Science"]
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Multi- and Transdisciplinary</span>
              <br />
              <span className="gradient-text">Focus Areas</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive approach to indigenous knowledge research
            </p>
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up mb-12">
            <p className="text-muted-foreground leading-relaxed text-center">
              AIIKS employs a multi- and transdisciplinary approach that brings together diverse 
              academic disciplines, traditional knowledge holders, and community practitioners 
              to create comprehensive understanding of African Indigenous Knowledge Systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {focusAreas.map((area, index) => (
              <div 
                key={index} 
                className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <area.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold text-primary text-center mb-3">
                  {area.title}
                </h3>
                
                <p className="text-muted-foreground text-center leading-relaxed mb-4">
                  {area.description}
                </p>
                
                <div className="border-t border-border/30 pt-4">
                  <h4 className="text-sm font-semibold text-accent mb-2 text-center">
                    Key Disciplines
                  </h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {area.disciplines.map((discipline, idx) => (
                      <span 
                        key={idx} 
                        className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs border border-primary/20"
                      >
                        {discipline}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
            <h2 className="text-2xl font-semibold text-primary mb-4 text-center">
              Transdisciplinary Approach
            </h2>
            <p className="text-muted-foreground leading-relaxed text-center mb-6">
              Our transdisciplinary methodology goes beyond traditional academic boundaries 
              to create innovative solutions that honor both indigenous wisdom and contemporary 
              scientific understanding.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <h4 className="font-semibold text-accent mb-2">Community Integration</h4>
                <p className="text-muted-foreground text-sm">
                  Direct involvement of traditional knowledge holders in research processes
                </p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-accent mb-2">Academic Collaboration</h4>
                <p className="text-muted-foreground text-sm">
                  Partnerships between multiple universities and research institutions
                </p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-accent mb-2">Practical Application</h4>
                <p className="text-muted-foreground text-sm">
                  Translation of research findings into practical solutions for communities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FocusAreas;