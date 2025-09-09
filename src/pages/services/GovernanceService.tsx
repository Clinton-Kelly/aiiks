import Layout from '@/components/layout/Layout';
import { Shield, Users, FileText, Scale, CheckCircle, Award } from 'lucide-react';
import researchTeam from '@/assets/research-team.jpg';
import institutionalGovernance from '@/assets/institutional-governance.jpg';

const GovernanceService = () => {
  const services = [
    {
      icon: Shield,
      title: "Policy Development",
      description: "Developing comprehensive policies for indigenous knowledge protection and promotion at institutional and national levels."
    },
    {
      icon: Scale,
      title: "Legal Framework Advisory",
      description: "Providing expert advice on legal frameworks for indigenous knowledge rights and intellectual property protection."
    },
    {
      icon: Users,
      title: "Stakeholder Engagement",
      description: "Facilitating dialogue between government agencies, communities, and research institutions."
    },
    {
      icon: FileText,
      title: "Compliance Monitoring",
      description: "Ensuring adherence to ethical standards and community protocols in indigenous knowledge research."
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Governance Of The Institution</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Professional governance services and institutional oversight
            </p>
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up mb-12">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mr-6">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-primary">Institutional Governance Services</h2>
                <p className="text-muted-foreground">Excellence in governance and institutional management</p>
              </div>
            </div>
            
            <p className="text-muted-foreground leading-relaxed">
              AIIKS provides comprehensive governance services to institutions, government agencies, 
              and organizations working with African Indigenous Knowledge Systems. Our governance 
              framework ensures ethical, transparent, and effective management of indigenous knowledge 
              initiatives while respecting community rights and cultural protocols.
            </p>
          </div>

          {/* Image Section */}
          <div className="mb-12 animate-fade-in-up">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <img 
                  src={researchTeam} 
                  alt="Professional governance team and institutional leadership"
                  className="rounded-2xl shadow-card w-full h-[300px] object-cover"
                />
                <div className="mt-4 bg-card/30 backdrop-blur-sm rounded-xl p-4 border border-border/50 text-center">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    Research Excellence
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Our governance services ensure ethical, transparent research practices
                  </p>
                </div>
              </div>
              <div>
                <img 
                  src={institutionalGovernance} 
                  alt="Strategic institutional governance and management"
                  className="rounded-2xl shadow-card w-full h-[300px] object-cover"
                />
                <div className="mt-4 bg-card/30 backdrop-blur-sm rounded-xl p-4 border border-border/50 text-center">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    Strategic Leadership
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Professional institutional management and strategic oversight
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary text-center mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          {/* Governance Principles */}
          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-6 text-center">
              Core Governance Principles
            </h2>
            
            <div className="grid gap-4">
              {[
                "Transparency in all institutional operations and decision-making processes",
                "Accountability to stakeholders, communities, and funding organizations",
                "Ethical conduct in research, documentation, and knowledge preservation",
                "Inclusive participation ensuring diverse representation in governance",
                "Respect for indigenous intellectual property rights and cultural protocols",
                "Sustainable practices promoting long-term institutional viability",
                "Quality assurance in all research and educational activities",
                "Community-centered approach prioritizing local needs and perspectives"
              ].map((principle, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground leading-relaxed">{principle}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Service Areas */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card text-center animate-fade-in-up">
              <h3 className="text-lg font-semibold text-primary mb-3">Strategic Planning</h3>
              <p className="text-muted-foreground text-sm">
                Development of long-term strategic plans aligned with institutional mission and community needs
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card text-center animate-fade-in-up">
              <h3 className="text-lg font-semibold text-primary mb-3">Risk Management</h3>
              <p className="text-muted-foreground text-sm">
                Identification and mitigation of risks related to indigenous knowledge research and preservation
              </p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card text-center animate-fade-in-up">
              <h3 className="text-lg font-semibold text-primary mb-3">Performance Monitoring</h3>
              <p className="text-muted-foreground text-sm">
                Regular assessment of institutional performance and impact on indigenous knowledge preservation
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default GovernanceService;