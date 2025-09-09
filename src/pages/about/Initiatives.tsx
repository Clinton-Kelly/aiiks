import Layout from '@/components/layout/Layout';
import { Rocket, Database, GraduationCap, Network } from 'lucide-react';
import knowledgeTransfer from '@/assets/knowledge-transfer.jpg';

const Initiatives = () => {
  const initiatives = [
    {
      icon: Database,
      title: "African Knowledge Repository",
      description: "A comprehensive digital archive of African indigenous knowledge systems accessible to researchers worldwide.",
      status: "Active",
      impact: "10,000+ documented practices"
    },
    {
      icon: GraduationCap,
      title: "Indigenous Knowledge Scholars Programme",
      description: "Supporting emerging African scholars in indigenous knowledge research through scholarships and mentorship.",
      status: "Ongoing",
      impact: "200+ scholars supported"
    },
    {
      icon: Network,
      title: "Community Knowledge Networks",
      description: "Building networks that connect traditional knowledge holders with researchers and policy makers.",
      status: "Expanding",
      impact: "50+ communities connected"
    },
    {
      icon: Rocket,
      title: "Innovation Labs Initiative",
      description: "Creating spaces where traditional knowledge meets modern technology to develop innovative solutions.",
      status: "Pilot Phase",
      impact: "15 pilot projects launched"
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Strategic Signature</span>
              <br />  
              <span className="gradient-text">Initiatives</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Flagship programs driving our mission forward
            </p>
          </div>

          {/* Hero Image Section */}
          <div className="mb-12 animate-fade-in-up">
            <img 
              src={knowledgeTransfer} 
              alt="Knowledge transfer and collaboration initiatives"
              className="rounded-2xl shadow-card w-full h-[300px] object-cover"
            />
            <div className="mt-6 bg-card/30 backdrop-blur-sm rounded-xl p-6 border border-border/50 text-center">
              <h3 className="text-lg font-semibold text-primary mb-2">
                Bridging Traditional and Modern Knowledge
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our initiatives create pathways for knowledge transfer between generations and communities
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {initiatives.map((initiative, index) => (
              <div 
                key={index} 
                className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="grid lg:grid-cols-3 gap-6 items-center">
                  <div className="lg:col-span-2">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mr-6">
                        <initiative.icon className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-primary">{initiative.title}</h3>
                        <div className="flex items-center space-x-3 mt-1">
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            initiative.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                            initiative.status === 'Ongoing' ? 'bg-blue-500/20 text-blue-400' :
                            initiative.status === 'Expanding' ? 'bg-purple-500/20 text-purple-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {initiative.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {initiative.description}
                    </p>
                  </div>
                  
                  <div className="text-center lg:border-l lg:border-border/30 lg:pl-6">
                    <div className="bg-background/30 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-accent mb-2">Impact</h4>
                      <p className="text-2xl font-bold text-primary">{initiative.impact}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
            <h2 className="text-2xl font-semibold text-primary mb-4 text-center">
              Strategic Impact
            </h2>
            <p className="text-muted-foreground leading-relaxed text-center mb-8">
              Our signature initiatives are designed to create lasting impact on the preservation, 
              promotion, and application of African Indigenous Knowledge Systems. Each initiative 
              addresses specific challenges while contributing to our broader mission.
            </p>
            
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">4</div>
                <p className="text-muted-foreground text-sm">Major Initiatives</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
                <p className="text-muted-foreground text-sm">Documented Practices</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">265+</div>
                <p className="text-muted-foreground text-sm">Direct Beneficiaries</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <p className="text-muted-foreground text-sm">Partner Communities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Initiatives;