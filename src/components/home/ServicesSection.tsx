import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Network, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAdvancedScrollAnimation } from '@/hooks/useAdvancedScrollAnimation';
import { useEffect } from 'react';
import knowledgeTransfer from '@/assets/knowledge-transfer.jpg';
import campusLife from '@/assets/campus-life.jpg';

const ServicesSection = () => {
  const { addElement } = useAdvancedScrollAnimation({
    threshold: 0.1,
    staggerDelay: 100
  });

  useEffect(() => {
    const elements = document.querySelectorAll('[data-scroll-section="services"]');
    elements.forEach(element => addElement(element));
  }, [addElement]);

  const services = [
    {
      icon: BookOpen,
      title: 'Knowledge Documentation',
      description: 'Systematic documentation and preservation of indigenous knowledge systems',
      link: '/services/coverage'
    },
    {
      icon: Network,
      title: 'Research Networks',
      description: 'Building collaborative networks between traditional and modern knowledge systems',
      link: '/services/governance'
    },
    {
      icon: Award,
      title: 'Excellence Programs',
      description: 'Recognition and promotion of outstanding indigenous knowledge contributions',
      link: '/services/organogram'
    }
  ];

  return (
    <section className="py-20 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div 
            className="text-center mb-16 scroll-reveal"
            data-scroll-section="services-header"
          >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent mb-6">
                <Network className="w-4 h-4" />
                Our Services
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-foreground">Bridging</span>{' '}
                <span className="gradient-text">Traditional</span>{' '}
                <span className="text-foreground">and</span>{' '}
                <span className="gradient-text">Modern</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We provide comprehensive services that connect indigenous knowledge systems 
                with contemporary research and development initiatives.
              </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <Card 
                key={service.title}
                className="p-8 card-hover"
                data-scroll-section="services"
                data-scroll-up
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-accent rounded-2xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Button 
                  variant="link" 
                  className="text-primary hover:text-primary-glow p-0" 
                  asChild
                >
                  <Link to={service.link}>
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </Card>
            ))}
          </div>

          {/* Featured Images */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div 
              data-scroll-section="services"
              data-scroll-left
            >
                <div className="relative group">
                  <img 
                    src={knowledgeTransfer} 
                    alt="Traditional knowledge sharing between generations"
                    className="rounded-2xl shadow-card w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-white font-semibold text-xl mb-2">
                      Knowledge Transfer
                    </h4>
                    <p className="text-white/90 text-sm">
                      Bridging generational gaps in traditional knowledge sharing
                    </p>
                  </div>
                </div>
            </div>
            
            <div 
              data-scroll-section="services"
              data-scroll-right
            >
                <div className="relative group">
                  <img 
                    src={campusLife} 
                    alt="Modern university campus representing education excellence"
                    className="rounded-2xl shadow-card w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-white font-semibold text-xl mb-2">
                      Research Excellence
                    </h4>
                    <p className="text-white/90 text-sm">
                      State-of-the-art facilities for indigenous knowledge research
                    </p>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;