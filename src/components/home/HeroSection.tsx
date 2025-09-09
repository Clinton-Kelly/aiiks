import { ArrowRight, TrendingUp, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import backgroundWoman from '@/assets/background-woman.png';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background with GitLab-inspired Gradients */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>
      
      {/* Professional Woman Image */}
      <div className="absolute right-0 top-0 h-full w-1/2 hidden lg:block">
        <img 
          src={backgroundWoman} 
          alt="Professional African woman representing AIIKS" 
          className="h-full w-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/20 to-background/80" />
      </div>

      {/* GitLab-inspired Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float card-glass" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-primary-glow/10 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Main Content with GitLab-inspired Layout */}
      <div className="relative z-10 container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in-up lg:pr-8">
          {/* GitLab-style Main Heading */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary-glow text-sm font-medium">
              <Award className="w-4 h-4" />
              Functions of AIIKS
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none">
              <span className="gradient-text">
                African Indigenous
              </span>
              <br />
              <span className="text-foreground">
                Knowledge
              </span>
              <br />
              <span className="gradient-text">
                Systems
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              The main objective of AIIKS is to ensure continued IKS relevance and impact by developing, 
              preserving, protecting and promoting IKS.
            </p>
          </div>

          {/* GitLab-style Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="btn-professional text-lg px-8 py-4 bg-gradient-accent border-0 text-accent-foreground hover:shadow-glow hover:scale-105"
              asChild
            >
              <Link to="/about/vision-mission">
                <span>Discover Our Vision</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="btn-professional text-lg px-8 py-4 border-primary/30 hover:bg-primary/10 card-glass"
              asChild
            >
              <Link to="/services/coverage">
                <span>Explore Services</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
        
        {/* Vision & Mission Cards - GitLab Style */}
        <div className="space-y-6 animate-slide-in-right lg:pl-8">
          <Card className="card-hover p-8 card-glass border-primary/20">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gradient-accent">
                <TrendingUp className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-primary-glow">Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  An African Indigenous Knowledge hub for the Advancement of African 
                  Scholarship and Restoration of African Dignity.
                </p>
                <Button variant="link" className="text-primary hover:text-primary-glow p-0 mt-3" asChild>
                  <Link to="/about/vision-mission">
                    View More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
          
          <Card className="card-hover p-8 card-glass border-accent/20">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-gradient-purple">
                <Users className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-accent">Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To promote and support the contribution of African Indigenous 
                  Knowledge Systems to the global pool of knowledge.
                </p>
                <Button variant="link" className="text-accent hover:text-accent/80 p-0 mt-3" asChild>
                  <Link to="/about/vision-mission">
                    View More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* GitLab-inspired Statistics Section */}
      <div className="absolute bottom-[-45px] left-0 right-0 p-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="card-hover p-6 text-center card-glass border-primary/20">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 rounded-full bg-gradient-accent animate-glow-pulse">
                  <TrendingUp className="w-8 h-8 text-accent-foreground" />
                </div>
              </div>
              <h3 className="text-2xl font-bold gradient-text mb-2">500+</h3>
              <p className="text-muted-foreground">Research Projects</p>
            </Card>
            
            <Card className="card-hover p-6 text-center card-glass border-accent/20">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 rounded-full bg-gradient-purple">
                  <Users className="w-8 h-8 text-foreground" />
                </div>
              </div>
              <h3 className="text-2xl font-bold gradient-text mb-2">200+</h3>
              <p className="text-muted-foreground">Communities</p>
            </Card>
            
            <Card className="card-hover p-6 text-center card-glass border-primary/20">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 rounded-full bg-gradient-accent">
                  <Award className="w-8 h-8 text-accent-foreground" />
                </div>
              </div>
              <h3 className="text-2xl font-bold gradient-text mb-2">50+</h3>
              <p className="text-muted-foreground">Years Excellence</p>
            </Card>
          </div>
        </div>
      </div>

      {/* GitLab-style Scroll Indicator */}
      <div className="absolute bottom-20 left-8 text-center hidden lg:block">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <span className="text-sm font-medium">Scroll Down</span>
          <div className="w-8 h-12 border-2 border-primary/40 rounded-full flex justify-center bg-primary/5">
            <div className="w-1.5 h-4 bg-gradient-accent rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
