import Layout from '@/components/layout/Layout';
import { Users, Shield, CheckCircle, FileText } from 'lucide-react';
import boardMember1 from '@/assets/board-member-1.jpg';
import boardMember2 from '@/assets/board-member-2.jpg';
import boardMember3 from '@/assets/board-member-3.jpg';
import boardMember4 from '@/assets/board-member-4.jpg';

const Governance = () => {
  const boardMembers = [
    { name: "Prof. John Makgoba", role: "Chairperson", expertise: "Indigenous Medicine", image: boardMember1 },
    { name: "Dr. Amina Hassan", role: "Vice-Chairperson", expertise: "Cultural Anthropology", image: boardMember2 },
    { name: "Prof. Kwame Asante", role: "Secretary", expertise: "Traditional Agriculture", image: boardMember3 },
    { name: "Dr. Nomsa Dlamini", role: "Treasurer", expertise: "Knowledge Management", image: boardMember4 }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Governance Structure</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Ensuring transparent and effective leadership
            </p>
          </div>

          <div className="space-y-8">
            {/* Board of Directors */}
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-primary">Board of Directors</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {boardMembers.map((member, index) => (
                  <div key={index} className="bg-background/30 rounded-lg p-6 border border-border/30 card-hover">
                    <div className="flex items-start gap-4">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                      />
                      <div>
                        <h4 className="font-semibold text-primary">{member.name}</h4>
                        <p className="text-accent text-sm font-medium">{member.role}</p>
                        <p className="text-muted-foreground text-sm mt-1">{member.expertise}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Governance Principles */}
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-primary">Governance Principles</h2>
              </div>
              
              <div className="grid gap-4">
                {[
                  "Transparency in all operations and decision-making processes",
                  "Accountability to stakeholders and communities served",
                  "Ethical conduct in research and knowledge preservation",
                  "Inclusive participation from diverse African communities",
                  "Respect for indigenous intellectual property rights",
                  "Sustainable development and environmental responsibility"
                ].map((principle, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <p className="text-muted-foreground">{principle}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Governance;