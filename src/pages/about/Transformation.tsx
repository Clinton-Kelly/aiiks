import Layout from '@/components/layout/Layout';
import { RefreshCw, Lightbulb, ArrowRight, Zap } from 'lucide-react';

const Transformation = () => {
  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Transformation</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Evolving indigenous knowledge for contemporary challenges
            </p>
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up mb-8">
            <p className="text-muted-foreground leading-relaxed">
              AIIKS is committed to transforming how African Indigenous Knowledge Systems are 
              perceived, preserved, and applied in the modern world. Our transformation agenda 
              focuses on making indigenous knowledge relevant and accessible for contemporary 
              challenges while maintaining its authenticity and cultural integrity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <RefreshCw className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Modernization</h3>
              <p className="text-muted-foreground leading-relaxed">
                Adapting traditional knowledge systems to contemporary contexts while 
                preserving their core principles and cultural significance.
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Innovation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Creating innovative approaches to document, validate, and apply 
                indigenous knowledge in solving modern challenges.
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <ArrowRight className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Integration</h3>
              <p className="text-muted-foreground leading-relaxed">
                Integrating indigenous knowledge with formal education systems, 
                policy frameworks, and development programs.
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Digitalization</h3>
              <p className="text-muted-foreground leading-relaxed">
                Leveraging digital technologies to preserve, share, and enhance 
                access to indigenous knowledge systems.
              </p>
            </div>
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
            <h2 className="text-2xl font-semibold text-primary mb-4">Transformation Pillars</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent text-sm font-bold">1</span>
                </div>
                <p className="text-muted-foreground">
                  <strong className="text-primary">Cultural Preservation:</strong> Maintaining the authenticity 
                  and cultural integrity of indigenous knowledge systems.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent text-sm font-bold">2</span>
                </div>
                <p className="text-muted-foreground">
                  <strong className="text-primary">Scientific Validation:</strong> Applying rigorous research 
                  methods to validate and enhance traditional knowledge.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent text-sm font-bold">3</span>
                </div>
                <p className="text-muted-foreground">
                  <strong className="text-primary">Global Relevance:</strong> Demonstrating the global 
                  applicability of African indigenous knowledge solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Transformation;