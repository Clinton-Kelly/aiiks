import Layout from '@/components/layout/Layout';
import { Award, BookOpen, Users, Globe } from 'lucide-react';

const UNESCO = () => {
  const partnerships = [
    {
      title: "UNESCO Associated Centres Programme",
      description: "AIIKS collaborates with UNESCO to promote indigenous knowledge through the Category 2 Centres network.",
      status: "Active Partnership"
    },
    {
      title: "Intangible Cultural Heritage",
      description: "Working together to safeguard African intangible cultural heritage including traditional knowledge systems.",
      status: "Ongoing Initiative"
    },
    {
      title: "Education for Sustainable Development",  
      description: "Integrating indigenous knowledge into formal education systems as part of UNESCO's ESD framework.",
      status: "Implementation Phase"
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">UNESCO Partnership</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Collaborating with UNESCO to preserve and promote African heritage
            </p>
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up mb-8">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mr-6">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-primary">UNESCO Recognition</h2>
                <p className="text-muted-foreground">Official partnership in cultural preservation</p>
              </div>
            </div>
            
            <p className="text-muted-foreground leading-relaxed">
              AIIKS has established a formal partnership with UNESCO to advance the preservation, 
              documentation, and promotion of African Indigenous Knowledge Systems. This collaboration 
              aligns with UNESCO's mission to build peace through international cooperation in education, 
              sciences, culture, and communication.
            </p>
          </div>

          {/* Key Partnerships */}
          <div className="space-y-6 mb-8">
            <h2 className="text-2xl font-semibold text-primary text-center mb-6">Key Collaborative Initiatives</h2>
            {partnerships.map((partnership, index) => (
              <div 
                key={index} 
                className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-primary">{partnership.title}</h3>
                  <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                    {partnership.status}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{partnership.description}</p>
              </div>
            ))}
          </div>

          {/* Impact Areas */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Research & Documentation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Joint research initiatives to document and preserve African indigenous knowledge 
                systems using UNESCO's established methodologies and standards.
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Capacity Building</h3>
              <p className="text-muted-foreground leading-relaxed">
                Training programs for researchers, educators, and community leaders in 
                indigenous knowledge preservation and promotion techniques.
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Global Network</h3>
              <p className="text-muted-foreground leading-relaxed">
                Access to UNESCO's global network of institutions and experts working 
                in cultural preservation and indigenous knowledge systems.
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Recognition & Awards</h3>
              <p className="text-muted-foreground leading-relaxed">
                Recognition of outstanding contributions to indigenous knowledge preservation 
                through UNESCO's various awards and recognition programs.
              </p>
            </div>
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
            <h2 className="text-2xl font-semibold text-primary mb-4">Future Collaboration</h2>
            <p className="text-muted-foreground leading-relaxed">
              The partnership between AIIKS and UNESCO continues to strengthen, with plans for 
              expanded collaboration in areas such as digital preservation technologies, 
              international conferences, and policy development for indigenous knowledge protection. 
              This partnership ensures that African Indigenous Knowledge Systems receive the 
              global recognition and protection they deserve while contributing to UNESCO's 
              broader mission of cultural diversity and sustainable development.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UNESCO;