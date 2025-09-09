import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, BookOpen, Globe, Award, TrendingUp, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAdvancedScrollAnimation } from '@/hooks/useAdvancedScrollAnimation';
import { useEffect } from 'react';
import knowledgePreservation from '@/assets/knowledge-preservation.jpg';
import sustainableDevelopment from '@/assets/sustainable-development.jpg';

const ImpactSection = () => {
  const { addElement } = useAdvancedScrollAnimation({
    threshold: 0.2,
    staggerDelay: 150
  });

  useEffect(() => {
    const elements = document.querySelectorAll('[data-scroll-section="impact"]');
    elements.forEach(element => addElement(element));
  }, [addElement]);

  const impacts = [
    {
      icon: Users,
      title: "Communities Empowered",
      value: "1,000+",
      description: "Local communities actively preserving their knowledge systems",
      color: "text-primary"
    },
    {
      icon: BookOpen,
      title: "Knowledge Systems Documented",
      value: "500+",
      description: "Traditional practices and wisdom captured for future generations",
      color: "text-accent"
    },
    {
      icon: Globe,
      title: "Countries Reached",
      value: "54",
      description: "Comprehensive coverage across the African continent",
      color: "text-primary-glow"
    },
    {
      icon: Award,
      title: "Research Projects",
      value: "300+",
      description: "Active research initiatives bridging traditional and modern knowledge",
      color: "text-purple-400"
    },
    {
      icon: TrendingUp,
      title: "Success Rate",
      value: "95%",
      description: "Projects successfully completed with community participation",
      color: "text-green-400"
    },
    {
      icon: Heart,
      title: "Partnerships Formed",
      value: "150+",
      description: "Collaborations with universities, governments, and organizations",
      color: "text-pink-400"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background via-background/80 to-primary/5">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div 
            className="text-center mb-16"
            data-scroll-section="impact"
            data-scroll-up
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
              <TrendingUp className="w-4 h-4" />
              Our Impact & Achievements
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Transforming Communities</span>
              <br />
              <span className="text-foreground">Through Knowledge</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Discover the measurable impact we've made in preserving African indigenous knowledge 
              systems and empowering communities across the continent.
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div 
              data-scroll-section="impact"
              data-scroll-left
              className="relative group"
            >
              <img 
                src={knowledgePreservation}
                alt="Knowledge preservation in African communities"
                className="rounded-2xl shadow-card w-full h-[300px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-md rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Knowledge Preservation Initiative
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Bridging generations through traditional wisdom sharing programs
                  </p>
                </div>
              </div>
            </div>

            <div 
              data-scroll-section="impact"
              data-scroll-right
              className="relative group"
            >
              <img 
                src={sustainableDevelopment}
                alt="Sustainable development through indigenous knowledge"
                className="rounded-2xl shadow-card w-full h-[300px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-md rounded-xl p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Sustainable Development Goals
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Integrating traditional practices with modern sustainability efforts
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Impact Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {impacts.map((impact, index) => {
              const Icon = impact.icon;
              return (
                <Card 
                  key={index}
                  className="card-hover p-8 text-center card-glass border-primary/20"
                  data-scroll-section="impact"
                  data-scroll-scale
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-center mb-6">
                    <div className="p-4 rounded-full bg-gradient-accent animate-glow-pulse">
                      <Icon className={`w-8 h-8 ${impact.color}`} />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold gradient-text mb-2">{impact.value}</h3>
                  <h4 className="text-lg font-semibold text-primary mb-3">{impact.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{impact.description}</p>
                </Card>
              );
            })}
          </div>

          {/* Call to Action */}
          <div 
            className="bg-gradient-card backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card text-center"
            data-scroll-section="impact"
            data-scroll-up
          >
            <h3 className="text-2xl font-bold text-primary mb-4">
              Join Our Mission
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
              Be part of the movement to preserve, promote, and celebrate African indigenous knowledge 
              systems. Together, we can ensure that traditional wisdom continues to benefit future generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="btn-professional text-lg px-8 py-4 bg-gradient-accent border-0 text-accent-foreground hover:shadow-glow hover:scale-105"
                asChild
              >
                <Link to="/about/initiatives">
                  <span>Explore Our Initiatives</span>
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="btn-professional text-lg px-8 py-4 border-primary/30 hover:bg-primary/10 card-glass"
                asChild
              >
                <Link to="/contact">
                  <span>Get Involved</span>
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;