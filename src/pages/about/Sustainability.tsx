import Layout from '@/components/layout/Layout';
import { Leaf, Recycle, TreePine, Globe } from 'lucide-react';

const Sustainability = () => {
  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Sustainability</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Ensuring long-term viability and environmental responsibility
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Environmental Stewardship</h3>
              <p className="text-muted-foreground leading-relaxed">
                Promoting traditional ecological knowledge that has sustained African communities 
                for generations while addressing modern environmental challenges.
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Recycle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Resource Management</h3>
              <p className="text-muted-foreground leading-relaxed">
                Implementing sustainable practices in our operations and promoting 
                indigenous knowledge of resource conservation and management.
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <TreePine className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Biodiversity Protection</h3>
              <p className="text-muted-foreground leading-relaxed">
                Documenting and preserving traditional knowledge about biodiversity 
                conservation and sustainable use of natural resources.
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Global Impact</h3>
              <p className="text-muted-foreground leading-relaxed">
                Contributing to global sustainability goals through African indigenous 
                knowledge systems and sustainable development practices.
              </p>
            </div>
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
            <h2 className="text-2xl font-semibold text-primary mb-4">Our Commitment</h2>
            <p className="text-muted-foreground leading-relaxed">
              AIIKS is committed to sustainability in all aspects of our work. We recognize that 
              indigenous knowledge systems have inherently sustainable principles that can guide 
              modern approaches to environmental protection, resource management, and community 
              development. Our sustainability framework encompasses environmental, social, and 
              economic dimensions to ensure long-term viability and positive impact.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Sustainability;