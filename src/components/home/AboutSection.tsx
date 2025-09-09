import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Target, Globe, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAdvancedScrollAnimation } from '@/hooks/useAdvancedScrollAnimation';
import { useEffect } from 'react';
import researchTeam from '@/assets/research-team.jpg';

const AboutSection = () => {
  const { addElement } = useAdvancedScrollAnimation({
    threshold: 0.15,
    staggerDelay: 120
  });

  useEffect(() => {
    const elements = document.querySelectorAll('[data-scroll-section="about"]');
    elements.forEach(element => addElement(element));
  }, [addElement]);

  return (
    <section className="py-20 bg-gradient-purple relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div 
              className="space-y-8"
              data-scroll-section="about"
              data-scroll-right
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
                <Target className="w-4 h-4" />
                About AIIKS
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="gradient-text">Preserving</span>{' '}
                <span className="text-foreground">African</span>{' '}
                <span className="gradient-text">Heritage</span>
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                AIIKS stands at the forefront of preserving, developing, and promoting African Indigenous 
                Knowledge Systems. We bridge traditional wisdom with modern research methodologies to 
                create sustainable solutions for contemporary challenges.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Card 
                  className="p-6 card-glass border-primary/20 hover:shadow-card transition-all duration-300"
                  data-scroll-section="about"
                  data-scroll-scale
                >
                  <Globe className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Global Impact</h3>
                  <p className="text-muted-foreground text-sm">
                    Connecting African knowledge systems with global research networks
                  </p>
                </Card>
                
                <Card 
                  className="p-6 card-glass border-accent/20 hover:shadow-card transition-all duration-300"
                  data-scroll-section="about"
                  data-scroll-scale
                >
                  <Users className="w-8 h-8 text-accent mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Community Focus</h3>
                  <p className="text-muted-foreground text-sm">
                    Working directly with communities to preserve traditional knowledge
                  </p>
                </Card>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-gradient-accent text-accent-foreground hover:shadow-glow" 
                  asChild
                >
                  <Link to="/about/background">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="border-primary/30 hover:bg-primary/10" asChild>
                  <Link to="/about/vision-mission">
                    Our Mission <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Image */}
            <div 
              data-scroll-section="about"
              data-scroll-left
            >
              <div className="relative">
                <img 
                  src={researchTeam} 
                  alt="African researchers and scientists working together"
                  className="rounded-2xl shadow-card w-full h-[600px] object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
                <div className="absolute bottom-6 left-6 right-6">
                  <Card className="p-6 card-glass border-0 bg-white/90 backdrop-blur-md">
                    <h4 className="font-semibold text-lg text-foreground mb-2">
                      Research Excellence
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Our interdisciplinary team combines traditional knowledge with cutting-edge research
                    </p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;